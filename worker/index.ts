// Serves notsobot.com's built site (dist/client/, from the vite build) through Workers Static Assets, on its hosts
// (src/sites.ts). notsogames.com is notsogames.com-web's, with its own worker: this repo only signs it in through the
// handoff. /assets/* and other files never reach this code (see run_worker_first in wrangler.jsonc). Everything else
// is a page, so it gets the site's html with that page's metatags filled in for Discord/Twitter/search embeds.

import { ApiRedirect, DomainRouter, FetchRouter, HttpMethods } from 'cf-worker-router';

import {
  CommandCategories,
  CommandTypes,
  TagDirectoryCategories,
  TagDirectoryVerificationStates,
  type Command,
  type CommandMetadata,
  type CommandType,
  type TagDirectoryCategory,
  type TagDirectoryItem,
  type TagDirectoryPage,
} from '../src/lib/api/types';
import { ANALYTICS_BEFORE_SEND, encodeSource, SOURCE_CODE_PARAM } from '../src/lib/analyticsUrl';
import { enabledCommandVariants } from '../src/lib/commandAvailability';
import { commandTypeFromPath, compareCommandTypes } from '../src/lib/commandPaths';
import { renderApp, type RenderedPage } from '../src/entry-server';
import { LOCAL_SITE_HOSTS, REDIRECT_HOSTS, SITE_HOSTS, SiteIds } from '../src/sites';
import { DEFAULT_LANGUAGE, LANGUAGE_PREFIXES, languagePath, Languages, splitLanguagePath, type Language } from '../src/i18n/languages';
import { Layout as EnglishLayout } from '../src/i18n/locales/en/layout';
import { Layout as SpanishLayout } from '../src/i18n/locales/es/layout';
import { Layout as PortugueseLayout } from '../src/i18n/locales/pt/layout';
import { Tags as SpanishTags } from '../src/i18n/locales/es/tags';
import { Tags as PortugueseTags } from '../src/i18n/locales/pt/tags';
import type { HubTemplate } from '../src/editor/hub/types';
import type { EditorCatalogue, EditorTemplate } from '../src/editor/types';
import { Routes, TAG_ADD_PARAM, TAG_ADD_VALUE } from '../src/routes';
import { PAGES, pageTitle, SITE_NAME, type PageKey, type PageMeta } from '../src/seo';
import { localizedPage } from '../src/seoTranslations';

import { fetchApi } from './api';
import { findPage, looksLikeFile, PAGE_LIST, serveFile, SITEMAP_PATHS, type Page } from './pages';


interface Env {
  ASSETS: Fetcher,
  // hostname used for canonical urls, og:url and the sitemap, e.g. "notsobot.com"
  SITE_DOMAIN: string,
  // "true" lets search engines index the site. anything else (beta) marks every page noindex
  ALLOW_INDEXING: string,
  // from Umami's website settings. a secret from .dev.vars (.dev.vars.beta for beta), uploaded by
  // `npm run deploy`. empty or unset leaves analytics off
  UMAMI_WEBSITE_ID?: string,
  // the deployed version, when wrangler.jsonc has a `version_metadata` binding under this name. part of every page's
  // etag (htmlEtag) so a deploy that only changes the worker still replaces cached html
  CF_VERSION_METADATA?: {id: string},
}


// TRACKER_SCRIPT_NAME on notsobot.api's analytics-umami container. it sends events back to the same host
const UMAMI_SCRIPT_URL = 'https://oasis.notsocompany.com/drink.js';


// pages the worker renders with react (src/entry-server.tsx) for the browser to hydrate, plus the not-found page.
// every other page gets renderStaticBody until the browser renders it. most left out show data from the api, which
// the worker doesn't load for them yet, so they would only render their loading state. CHANGELOG and TAG_DOCS(_MEDIASCRIPT)
// show everything at once (~1 MB of html, 8-11 ms of cpu on an M-series mac), which needs the paid plan's cpu limit
const SERVER_RENDERED_PAGES: ReadonlySet<string> = new Set<PageKey>([
  'HOME',
  'FAQ',
  'PREMIUM',
  'CHANGELOG',
  'TAG_DOCS',
  'TAG_DOCS_MEDIASCRIPT',
  'LEGAL_PRIVACY',
  'LEGAL_TERMS_OF_SERVICE',
  // static text from src/content/guides, a few kB each
  'GUIDES',
  'GUIDE_MEDIA_EDITOR',
]);

interface Embed {
  meta: PageMeta,
  siteName: string,
  // a small thumbnail beside the text
  image: string | null,
  // discord's component embed (https://docs.discord.com/developers/link-previews/component-embeds), which it shows
  // instead of the og tags. those stay as the fallback for everything else
  components: DiscordContainer | null,
}


// the logo's gray (public/favicon.svg). every page's `theme-color` (the stripe on a plain discord embed) is set from
// it too, so plain and component embeds always match
const EMBED_ACCENT_COLOR = 0x848484;
const THEME_COLOR = `#${EMBED_ACCENT_COLOR.toString(16).padStart(6, '0')}`;

// the subset of discord's message components a component embed may use
type DiscordTextDisplay = {type: 10, content: string};
type DiscordThumbnail = {type: 11, media: {url: string}};
type DiscordLinkButton = {type: 2, style: 5, label: string, url: string};
// the accessory always sits to the right of the text
type DiscordSection = {type: 9, components: Array<DiscordTextDisplay>, accessory: DiscordThumbnail | DiscordLinkButton};
type DiscordContainer = {type: 17, accent_color: number, components: Array<DiscordTextDisplay | DiscordSection>};

// the bot's ids for `tag get` and `tag show` (Formatter.Commands.TagGet/TagShow.COMMAND_ID in notsobot.ts). their slash
// variants' `external_id` makes the clickable mention, which puts the command in the message box. it can't fill in
// the option, so the embed shows the id to paste into it (`/tag show` also suggests tags linked in the channel)
const TAG_GET_COMMAND_ID = 'tag.add';
const TAG_SHOW_COMMAND_ID = 'tag.show';
// the bot's `/editor` (notsobot.ts src/commands/interactions/slash/editor.ts), its `template` option takes the code
const EDITOR_COMMAND_ID = 'editor';
// a template link's code (notsobot.ts src/utils/editoractivity.ts TEMPLATE_CODE)
const EDITOR_TEMPLATE_CODE = /^[A-Za-z]{1,12}$/;

// discord drops the whole component embed past this, the og tags are used instead
const COMPONENT_EMBED_MAX_BYTES = 3000;


// user-written text goes into discord markdown as-is otherwise. `<` too, or `<@id>`, `<#id>`, `<t:...>` and
// `<:emoji:id>` render as mentions, timestamps and emojis. A bare link too: Discord's client links anything matching
// `(https?|steam)://...` in a text component (its own rule, read from the client), so a template or tag named
// "free nitro https://..." was a clickable link inside our embed. The slashes escaped, it's only text
function escapeMarkdown(value: string): string {
  return value
    .replace(/[\\*_~`|[\]<]/g, '\\$&')
    .replace(/:\/\//g, ':\\/\\/')
    .replace(/^(\s*)([#>-])/gm, '$1\\$2')
    // `1. item` is a numbered list
    .replace(/^(\s*\d+)\./gm, '$1\\.');
}

// inside a <script>, `</script>` or `<!--` in user text would end it early
function scriptJson(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}


// The embeds' own words in each language. The tag labels match src/pages/tags/tagDirectory.tsx, which can't be
// imported here (react), so English is repeated and the other languages come from the site's dictionaries.
interface EmbedText {
  tagCategories: Record<TagDirectoryCategory, string>,
  verified: string,
  pending: string,
  unverified: string,
  uses: (count: number) => string,
  servers: (count: number) => string,
  by: (username: string) => string,
  // `tagShow` and `tagGet` are mentions or code
  tagHowTo: (tagShow: string, tagGet: string, id: string) => string,
  addToServer: string,
  tagSiteName: string,
  commandTypes: Record<CommandType, string>,
  // the label before each way to run a command, then the context menu path to it
  usage: {prefix: string, mention: string, slash: string, userApp: string, messageApp: string, userMenu: string, messageMenu: string},
  commandFallback: (type: string) => string,
  commandSiteName: string,
  // `editor` is a mention or code
  templateHowTo: (editor: string, code: string) => string,
  effects: (count: number) => string,
  openEditor: string,
  templateSiteName: string,
}

function countOf(language: Language, count: number, one: string, other: string): string {
  return `${count.toLocaleString((language === Languages.ENGLISH) ? 'en-US' : language)} ${(count === 1) ? one : other}`;
}

// a translated language's tag labels, straight from its dictionary
function tagLabels(tags: Readonly<Record<keyof typeof SpanishTags, string>>): Pick<EmbedText, 'tagCategories' | 'verified' | 'pending' | 'unverified'> {
  return {
    tagCategories: {
      [TagDirectoryCategories.OTHER]: tags['tag_category.other'],
      [TagDirectoryCategories.AI]: tags['tag_category.ai'],
      [TagDirectoryCategories.CLIPS]: tags['tag_category.clips'],
      [TagDirectoryCategories.FILTERS]: tags['tag_category.filters'],
      [TagDirectoryCategories.GAMES]: tags['tag_category.games'],
      [TagDirectoryCategories.MEMES]: tags['tag_category.memes'],
      [TagDirectoryCategories.UTILITY]: tags['tag_category.utility'],
      [TagDirectoryCategories.LOGO_EDITING]: tags['tag_category.logo-editing'],
    },
    verified: tags['tags.verified'],
    pending: tags['tags.pending'],
    unverified: tags['tags.unverified'],
  };
}

const EMBED_TEXT: Readonly<Record<Language, EmbedText>> = {
  [Languages.ENGLISH]: {
    tagCategories: {
      [TagDirectoryCategories.OTHER]: 'Other',
      [TagDirectoryCategories.AI]: 'AI',
      [TagDirectoryCategories.CLIPS]: 'Clips',
      [TagDirectoryCategories.FILTERS]: 'Filters',
      [TagDirectoryCategories.GAMES]: 'Games',
      [TagDirectoryCategories.MEMES]: 'Memes',
      [TagDirectoryCategories.UTILITY]: 'Utility',
      [TagDirectoryCategories.LOGO_EDITING]: 'Logo Editing',
    },
    verified: 'Verified',
    pending: 'Pending Verification',
    unverified: 'Unverified',
    uses: (count) => countOf(Languages.ENGLISH, count, 'use', 'uses'),
    servers: (count) => countOf(Languages.ENGLISH, count, 'server', 'servers'),
    by: (username) => `by ${username}`,
    tagHowTo: (tagShow, tagGet, id) => `-# Run ${tagShow} to try it or ${tagGet} to add it with \`${id}\`, or`,
    addToServer: 'Add to Server',
    tagSiteName: `${SITE_NAME} Tag Directory`,
    commandTypes: {
      [CommandTypes.PREFIXED]: 'Prefix command',
      [CommandTypes.APPLICATION_SLASH]: 'Slash command',
      [CommandTypes.APPLICATION_MENU_USER]: 'User context menu',
      [CommandTypes.APPLICATION_MENU_MESSAGE]: 'Message context menu',
      [CommandTypes.MENTION]: 'Mention command',
    },
    usage: {
      prefix: 'Prefix',
      mention: 'Mention',
      slash: 'Slash',
      userApp: 'User app',
      messageApp: 'Message app',
      userMenu: 'right-click a user → Apps →',
      messageMenu: 'right-click a message → Apps →',
    },
    commandFallback: (type) => `A NotSoBot ${type.toLowerCase()}.`,
    commandSiteName: `${SITE_NAME} Commands`,
    templateHowTo: (editor, code) => `-# Run ${editor} with \`${code}\` as the template, or`,
    effects: (count) => countOf(Languages.ENGLISH, count, 'effect', 'effects'),
    openEditor: 'Open in Studio Editor',
    templateSiteName: 'NotSoStudio · Studio Editor',
  },
  [Languages.SPANISH]: {
    ...tagLabels(SpanishTags),
    uses: (count) => countOf(Languages.SPANISH, count, 'uso', 'usos'),
    servers: (count) => countOf(Languages.SPANISH, count, 'servidor', 'servidores'),
    by: (username) => `de ${username}`,
    tagHowTo: (tagShow, tagGet, id) => `-# Usa ${tagShow} para probarlo o ${tagGet} para añadirlo con \`${id}\`, o`,
    addToServer: 'Añadir al servidor',
    tagSiteName: `Directorio de tags de ${SITE_NAME}`,
    commandTypes: {
      [CommandTypes.PREFIXED]: 'Comando con prefijo',
      [CommandTypes.APPLICATION_SLASH]: 'Comando de barra',
      [CommandTypes.APPLICATION_MENU_USER]: 'Menú contextual de usuario',
      [CommandTypes.APPLICATION_MENU_MESSAGE]: 'Menú contextual de mensaje',
      [CommandTypes.MENTION]: 'Comando con mención',
    },
    usage: {
      prefix: 'Prefijo',
      mention: 'Mención',
      slash: 'Barra',
      userApp: 'App de usuario',
      messageApp: 'App de mensaje',
      userMenu: 'clic derecho en un usuario → Aplicaciones →',
      messageMenu: 'clic derecho en un mensaje → Aplicaciones →',
    },
    commandFallback: (type) => `Un ${type.charAt(0).toLowerCase()}${type.slice(1)} de ${SITE_NAME}.`,
    commandSiteName: `Comandos de ${SITE_NAME}`,
    templateHowTo: (editor, code) => `-# Usa ${editor} con \`${code}\` como plantilla, o`,
    effects: (count) => countOf(Languages.SPANISH, count, 'efecto', 'efectos'),
    openEditor: 'Abrir en Studio Editor',
    templateSiteName: 'NotSoStudio · Studio Editor',
  },
  [Languages.PORTUGUESE]: {
    ...tagLabels(PortugueseTags),
    uses: (count) => countOf(Languages.PORTUGUESE, count, 'uso', 'usos'),
    servers: (count) => countOf(Languages.PORTUGUESE, count, 'servidor', 'servidores'),
    by: (username) => `por ${username}`,
    tagHowTo: (tagShow, tagGet, id) => `-# Use ${tagShow} para testar ou ${tagGet} para adicionar com \`${id}\`, ou`,
    addToServer: 'Adicionar ao servidor',
    tagSiteName: `Diretório de tags do ${SITE_NAME}`,
    commandTypes: {
      [CommandTypes.PREFIXED]: 'Comando com prefixo',
      [CommandTypes.APPLICATION_SLASH]: 'Comando de barra',
      [CommandTypes.APPLICATION_MENU_USER]: 'Menu de contexto de usuário',
      [CommandTypes.APPLICATION_MENU_MESSAGE]: 'Menu de contexto de mensagem',
      [CommandTypes.MENTION]: 'Comando com menção',
    },
    usage: {
      prefix: 'Prefixo',
      mention: 'Menção',
      slash: 'Barra',
      userApp: 'App de usuário',
      messageApp: 'App de mensagem',
      userMenu: 'botão direito num usuário → Apps →',
      messageMenu: 'botão direito numa mensagem → Apps →',
    },
    commandFallback: (type) => `Um ${type.charAt(0).toLowerCase()}${type.slice(1)} do ${SITE_NAME}.`,
    commandSiteName: `Comandos do ${SITE_NAME}`,
    templateHowTo: (editor, code) => `-# Use ${editor} com \`${code}\` como modelo, ou`,
    effects: (count) => countOf(Languages.PORTUGUESE, count, 'efeito', 'efeitos'),
    openEditor: 'Abrir no Studio Editor',
    templateSiteName: 'NotSoStudio · Studio Editor',
  },
};

// discord cuts embed descriptions off around here anyway, this keeps the stats line after it visible
const EMBED_DESCRIPTION_MAX_LENGTH = 280;


function truncate(value: string, length: number): string {
  return (value.length <= length) ? value : `${value.slice(0, length - 1).trimEnd()}…`;
}


// same lookup as the client's api.fetchTagDirectoryItem: there's no single-item endpoint, so ask for the first listing
// before `id + 1`. null when it isn't listed
async function fetchTagDirectoryItem(env: Env, tagId: string): Promise<TagDirectoryItem | null> {
  if (!/^\d{1,21}$/.test(tagId)) {
    return null;
  }
  const page = await fetchApi<TagDirectoryPage>(env, '/tags/directory', {before: (BigInt(tagId) + 1n).toString(), limit: '1'}, 60);
  const item = page?.items[0];
  return (item && item.id === tagId) ? item : null;
}


// a mention is null while the bot hasn't uploaded that command's id, it's plain text then
function tagEmbed(
  env: Env,
  language: Language,
  item: TagDirectoryItem,
  mentions: {tagGet: string | null, tagShow: string | null},
): Embed {
  const { tag } = item;
  const words = EMBED_TEXT[language];
  const verification: Record<number, string> = {
    [TagDirectoryVerificationStates.VERIFIED]: words.verified,
    [TagDirectoryVerificationStates.PENDING_VERIFICATION]: words.pending,
  };
  const stats = [
    verification[item.verified] ?? words.unverified,
    words.tagCategories[item.category] ?? words.tagCategories[TagDirectoryCategories.OTHER],
    words.uses(tag.uses),
    words.servers(item.server_count),
    words.by(tag.user.username),
  ];
  if (tag.nsfw) {
    stats.unshift('NSFW');
  }
  const description = item.description.trim();

  const title = item.title.trim();

  // the directory card's thumbnail, or the cover when it's a picture. nothing for nsfw tags, discord would show it
  // to everyone in the channel
  let image: string | null = null;
  if (!tag.nsfw) {
    const cover = item.assets[0];
    image = item.thumbnail?.urls.cdn ?? ((cover?.metadata.mimetype.startsWith('image/')) ? cover.urls.cdn : null);
  }

  const text: Array<DiscordTextDisplay> = [
    {type: 10, content: `## ${escapeMarkdown(tag.name)}${(title) ? `\n${escapeMarkdown(title)}` : ''}`},
  ];
  if (description) {
    text.push({type: 10, content: escapeMarkdown(truncate(description, EMBED_DESCRIPTION_MAX_LENGTH))});
  }
  text.push({type: 10, content: `-# ${escapeMarkdown(stats.join(' • '))}`});

  const addUrl = new URL(languagePath(language, Routes.TAG_DIRECTORY_ITEM.replace(':tagId', item.id)), `https://${env.SITE_DOMAIN}`);
  addUrl.searchParams.set(TAG_ADD_PARAM, TAG_ADD_VALUE);
  // where the click came from, for analytics. scrambled: discord shows the whole link before opening it
  // (src/lib/analyticsUrl.ts)
  addUrl.searchParams.set(SOURCE_CODE_PARAM, encodeSource('embed-tag'));

  const components: DiscordContainer = {
    type: 17,
    accent_color: EMBED_ACCENT_COLOR,
    components: [
      // a section needs an accessory, without a thumbnail the text goes in the container directly
      ...((image) ? [{type: 9, components: text, accessory: {type: 11, media: {url: image}}} as const] : text),
      // the button on the same line as the command, discord has no way to put it on the left
      {
        type: 9,
        components: [{
          type: 10,
          content: words.tagHowTo(mentions.tagShow ?? '`/tag show`', mentions.tagGet ?? '`/tag get`', item.id),
        }],
        accessory: {type: 2, style: 5, label: words.addToServer, url: addUrl.toString()},
      },
    ],
  };
  return {
    meta: {
      title: (title) ? `${tag.name} — ${title}` : tag.name,
      description: [ (description) ? truncate(description, EMBED_DESCRIPTION_MAX_LENGTH) : null, stats.join(' • ') ].filter(Boolean).join('\n\n'),
    },
    siteName: words.tagSiteName,
    image,
    components,
  };
}


// a shared template, null for a bad or unknown code (or while the api only answers logged in)
async function fetchEditorTemplate(env: Env, code: string): Promise<EditorTemplate | null> {
  if (!EDITOR_TEMPLATE_CODE.test(code)) {
    return null;
  }
  return fetchApi<EditorTemplate>(env, `/editor/templates/${code}`, {}, 60);
}


async function fetchHubTemplate(env: Env, code: string): Promise<HubTemplate | null> {
  if (!EDITOR_TEMPLATE_CODE.test(code)) {
    return null;
  }
  return fetchApi<HubTemplate>(env, `/editor/hub/${code}`, {}, 60);
}


const EDITOR_CATALOGUE_CACHE_TTL = 5 * 60;
const EDITOR_CATALOGUE_REFRESH_HOLD = 10;
let cachedCatalogue: {catalogue: EditorCatalogue, expires: number} | null = null;

async function loadEditorCatalogue(env: Env): Promise<EditorCatalogue | null> {
  const catalogue = await fetchApi<EditorCatalogue>(env, '/editor/effects', {}, EDITOR_CATALOGUE_CACHE_TTL);
  if (!catalogue || !Array.isArray(catalogue.effects)) {
    return null;
  }
  cachedCatalogue = {catalogue, expires: Date.now() + EDITOR_CATALOGUE_CACHE_TTL * 1000};
  return catalogue;
}

async function fetchEditorCatalogue(env: Env, context: ExecutionContext | null): Promise<EditorCatalogue | null> {
  if (cachedCatalogue && Date.now() < cachedCatalogue.expires) {
    return cachedCatalogue.catalogue;
  }
  if (!cachedCatalogue || !context) {
    return loadEditorCatalogue(env);
  }
  cachedCatalogue.expires = Date.now() + EDITOR_CATALOGUE_REFRESH_HOLD * 1000;
  context.waitUntil(loadEditorCatalogue(env));
  return cachedCatalogue.catalogue;
}


// a template's effects in order, by their names in the catalogue (english, it has no translations). its id when the
// catalogue didn't load or no longer has it
function templateEffectNames(template: EditorTemplate, catalogue: EditorCatalogue | null): Array<string> {
  const names = new Map((catalogue?.effects ?? []).map((effect) => [ effect.id, effect.name ]));
  return template.steps.filter((step) => !step.hidden).map((step) => names.get(step.effect) ?? step.effect);
}


// like a directory tag's: name, effects, stats, then how to use it in discord beside a button that opens it on the site.
// the thumbnail is the first effect's preview from the commands page, the template itself has no media
function templateEmbed(
  env: Env,
  language: Language,
  template: EditorTemplate,
  catalogue: EditorCatalogue | null,
  editorMention: string | null,
): Embed {
  const words = EMBED_TEXT[language];
  const name = template.name.trim();
  const effects = templateEffectNames(template, catalogue);
  const stats = [
    ...(template.locked && template.steps.length === 0 ? [] : [words.effects(effects.length)]),
    words.uses(template.uses),
    words.by(template.user.username),
  ];
  const effectList = truncate(effects.join(' → '), EMBED_DESCRIPTION_MAX_LENGTH);

  const firstVisible = template.steps.find((step) => !step.hidden);
  const thumbnail = catalogue?.effects.find((effect) => effect.id === firstVisible?.effect)?.thumbnail;
  const image = (thumbnail?.mimetype.startsWith('image/')) ? thumbnail.url : null;

  const text: Array<DiscordTextDisplay> = [{type: 10, content: `## ${escapeMarkdown(name)}`}];
  if (effectList) {
    text.push({type: 10, content: escapeMarkdown(effectList)});
  }
  text.push({type: 10, content: `-# ${escapeMarkdown(stats.join(' • '))}`});

  const openUrl = new URL(languagePath(language, Routes.EDITOR_TEMPLATE.replace(':templateCode', template.code)), `https://${env.SITE_DOMAIN}`);
  openUrl.searchParams.set(SOURCE_CODE_PARAM, encodeSource('embed-template'));

  return {
    meta: {
      title: name,
      description: [ effectList || null, stats.join(' • ') ].filter(Boolean).join('\n\n'),
    },
    siteName: words.templateSiteName,
    image,
    components: {
      type: 17,
      accent_color: EMBED_ACCENT_COLOR,
      components: [
        ...((image) ? [{type: 9, components: text, accessory: {type: 11, media: {url: image}}} as const] : text),
        {
          type: 9,
          components: [{type: 10, content: words.templateHowTo(editorMention ?? '`/editor`', template.code)}],
          accessory: {type: 2, style: 5, label: words.openEditor, url: openUrl.toString()},
        },
      ],
    },
  };
}


function hubTemplateEmbed(
  env: Env,
  language: Language,
  item: HubTemplate,
  catalogue: EditorCatalogue | null,
  editorMention: string | null,
): Embed {
  const words = EMBED_TEXT[language];
  const name = item.name.trim();
  const names = new Map((catalogue?.effects ?? []).map((effect) => [ effect.id, effect.name ]));
  const effectList = truncate(item.effects.map((id) => names.get(id) ?? id).join(' → '), EMBED_DESCRIPTION_MAX_LENGTH);
  const summary = item.description?.trim() ? truncate(item.description.trim(), EMBED_DESCRIPTION_MAX_LENGTH) : effectList;
  const stats = [ words.effects(item.step_count), words.uses(item.uses), words.by(item.user.username) ];
  const image = (item.preview?.mimetype.startsWith('image/')) ? item.preview.url : null;

  const text: Array<DiscordTextDisplay> = [{type: 10, content: `## ${escapeMarkdown(name)}`}];
  if (summary) {
    text.push({type: 10, content: escapeMarkdown(summary)});
  }
  text.push({type: 10, content: `-# ${escapeMarkdown(stats.join(' • '))}`});

  const openUrl = new URL(languagePath(language, Routes.EDITOR_HUB_ITEM.replace(':templateCode', item.code)), `https://${env.SITE_DOMAIN}`);
  openUrl.searchParams.set(SOURCE_CODE_PARAM, encodeSource('embed-template'));

  return {
    meta: {
      title: name,
      description: [ summary || null, stats.join(' • ') ].filter(Boolean).join('\n\n'),
    },
    siteName: words.templateSiteName,
    image,
    components: {
      type: 17,
      accent_color: EMBED_ACCENT_COLOR,
      components: [
        ...((image) ? [{type: 9, components: text, accessory: {type: 11, media: {url: image}}} as const] : text),
        {
          type: 9,
          components: [{type: 10, content: words.templateHowTo(editorMention ?? '`/editor`', item.code)}],
          accessory: {type: 2, style: 5, label: words.openEditor, url: openUrl.toString()},
        },
      ],
    },
  };
}


// how a variant is written on the site (src/pages/commands/commandMeta.ts PREFIXES, which can't be imported here)
const COMMAND_NAME_PREFIXES: Record<CommandType, string> = {
  [CommandTypes.PREFIXED]: '.',
  [CommandTypes.APPLICATION_SLASH]: '/',
  [CommandTypes.APPLICATION_MENU_USER]: '',
  [CommandTypes.APPLICATION_MENU_MESSAGE]: '',
  // stats only, never a variant of its own: the prefixed command run as `@NotSoBot cmd`
  [CommandTypes.MENTION]: '@NotSoBot ',
};


// the list only changes when the bot uploads its commands
const COMMANDS_CACHE_TTL = 5 * 60;

// the edge cache (cacheTtl) saves the trip to the api, this saves downloading and parsing the whole list again on
// every request this isolate handles. the parsed value rather than the promise: workers don't like one request
// waiting on another's. one list per language, since the descriptions are translated
const cachedCommands = new Map<Language, {commands: Array<Command>, expires: number}>();

// how long an expired list keeps being served before another refresh is started: longer than fetchApi's timeout, so
// requests arriving during a refresh (or right after a failed one) don't each download the list too
const COMMANDS_REFRESH_HOLD = 10;

// the whole list, there's no single-command endpoint
async function loadCommands(env: Env, language: Language): Promise<Array<Command> | null> {
  const query: Record<string, string> = (language === DEFAULT_LANGUAGE) ? {} : {language};
  const commands = await fetchApi<Array<Command>>(env, '/commands', query, COMMANDS_CACHE_TTL);
  // a failure isn't kept, the next request tries again
  if (!Array.isArray(commands)) {
    return null;
  }
  cachedCommands.set(language, {commands, expires: Date.now() + COMMANDS_CACHE_TTL * 1000});
  return commands;
}

// an expired list is served as it is and refreshed after the response, so only an isolate's first request for a
// language waits on the api (1.7 MB, up to fetchApi's timeout)
async function fetchCommands(env: Env, context: ExecutionContext | null, language: Language): Promise<Array<Command> | null> {
  const cached = cachedCommands.get(language);
  if (cached && Date.now() < cached.expires) {
    return cached.commands;
  }
  // nothing to serve in the meantime, or no way to keep working after the response
  if (!cached || !context) {
    return loadCommands(env, language);
  }
  // a flag would stay set if the refresh never settled, a time can't
  cached.expires = Date.now() + COMMANDS_REFRESH_HOLD * 1000;
  // a failed refresh keeps the old list (loadCommands only stores a good one), fetchApi never rejects
  context.waitUntil(loadCommands(env, language));
  return cached.commands;
}


// a slash variant as a clickable `</name:id>`, null until the bot has uploaded its `external_id`. discord needs the english
// name in it (it shows the reader's own translation by itself), `name` is translated on other languages' pages
function mentionFor(slash: CommandMetadata | undefined): string | null {
  return (slash?.external_id) ? `</${slash.default_name ?? slash.name}:${slash.external_id}>` : null;
}

function slashCommandMention(command: Command | undefined): string | null {
  return mentionFor((command) ? enabledCommandVariants(command).find((item) => item.type === CommandTypes.APPLICATION_SLASH) : undefined);
}


// how to run one variant, labelled so it's clear they're all the same command under different names. null for a type
// this build doesn't know (it comes off the wire), which is left out of the list instead of printing `undefined`
function commandUsage(language: Language, metadata: CommandMetadata): string | null {
  const name = escapeMarkdown(metadata.name);
  const { usage } = EMBED_TEXT[language];
  switch (metadata.type) {
    // with its arguments, like `.caption ?<emoji,user:id|mention,url> <...text>`. usage never has a backtick in it
    case CommandTypes.PREFIXED: return `**${usage.prefix}** \`${[ `.${metadata.name}`, metadata.usage.trim() ].filter(Boolean).join(' ')}\``;
    case CommandTypes.MENTION: return `**${usage.mention}** \`${[ `@NotSoBot ${metadata.name}`, metadata.usage.trim() ].filter(Boolean).join(' ')}\``;
    case CommandTypes.APPLICATION_SLASH: return `**${usage.slash}** ${mentionFor(metadata) ?? `\`/${metadata.name}\``}`;
    case CommandTypes.APPLICATION_MENU_USER: return `**${usage.userApp}** ${usage.userMenu} ${name}`;
    case CommandTypes.APPLICATION_MENU_MESSAGE: return `**${usage.messageApp}** ${usage.messageMenu} ${name}`;
    default: {
      const unknown: never = metadata.type;
      void unknown;
      return null;
    }
  }
}


// the variant /commands/:commandId(/:commandType) shows, null for an unknown, hidden (owner) or disabled command
async function fetchCommandMetadata(
  env: Env,
  context: ExecutionContext | null,
  language: Language,
  commandId: string,
  slug: string | undefined,
): Promise<[Command, CommandMetadata] | null> {
  const commands = await fetchCommands(env, context, language);
  const command = commands?.find((item) => item.id === commandId);
  if (!command) {
    return null;
  }
  const variants = enabledCommandVariants(command);
  const type = commandTypeFromPath(slug, variants.map((metadata) => metadata.type));
  const metadata = variants.find((item) => item.type === type);
  return (metadata && metadata.category !== CommandCategories.OWNER) ? [command, metadata] : null;
}


// the description comes from the api, translated when the bot has the page's language (English otherwise)
function commandEmbed(language: Language, command: Command, metadata: CommandMetadata): Embed {
  const words = EMBED_TEXT[language];
  const name = `${COMMAND_NAME_PREFIXES[metadata.type]}${metadata.name}`;
  const description = metadata.description?.trim() || '';

  const text: Array<DiscordTextDisplay> = [{type: 10, content: `## ${escapeMarkdown(name)}`}];
  if (description) {
    text.push({type: 10, content: truncate(description, EMBED_DESCRIPTION_MAX_LENGTH)});
  }
  // every way to run it, whichever variant the link is for: slash, then prefix, then the context menus
  const variants = enabledCommandVariants(command).sort((x, y) => compareCommandTypes(x.type, y.type));
  const usages = variants.map((variant) => commandUsage(language, variant)).filter((usage) => usage !== null);
  if (usages.length) {
    text.push({type: 10, content: usages.map((usage) => `-# ${usage}`).join('\n')});
  }

  return {
    meta: {title: name, description: description || words.commandFallback(words.commandTypes[metadata.type])},
    siteName: words.commandSiteName,
    image: null,
    components: {type: 17, accent_color: EMBED_ACCENT_COLOR, components: text},
  };
}


function renderRobots(env: Env, site: Site): string {
  if (env.ALLOW_INDEXING !== 'true') {
    return 'User-agent: *\nDisallow: /\n';
  }
  return `User-agent: *\nAllow: /\n\nSitemap: https://${site.domain(env)}/sitemap.xml\n`;
}


const LANGUAGES = Object.keys(LANGUAGE_PREFIXES) as Array<Language>;

// every language's copy of a page, plus x-default (English, the site's root) for visitors whose language isn't one
function alternateUrls(domain: string, path: string): Array<[string, string]> {
  return [
    ...LANGUAGES.map((language): [string, string] => [language, `https://${domain}${languagePath(language, path)}`]),
    ['x-default', `https://${domain}${path}`],
  ];
}

// each page once per language, each entry listing the others so search engines know they're translations
function renderSitemap(env: Env, site: Site): string {
  const domain = site.domain(env);
  const urls = site.sitemapPaths.flatMap((path) => {
    const alternates = alternateUrls(domain, path).map(([ hreflang, href ]) => {
      return `<xhtml:link rel="alternate" hreflang="${hreflang}" href="${escapeHtml(href)}"/>`;
    }).join('');
    return LANGUAGES.map((language) => {
      return `<url><loc>${escapeHtml(`https://${domain}${languagePath(language, path)}`)}</loc>${alternates}</url>`;
    });
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join('')}</urlset>\n`;
}


// enforced: nothing may frame the site (the admin pages have one-click actions). frame-ancestors only works when
// enforced, so it lives here rather than in the report-only policy below
const FRAME_POLICY = 'frame-ancestors \'none\'; object-src \'none\'; base-uri \'self\'';
// report-only for now: command previews come from the API and can point at any image host, so this can't be
// enforced until it's been watched in production for a while. once the browser console stays quiet, move it
// into Content-Security-Policy (and add a report endpoint to hear about breakage)
// cloudflare turnstile (the captcha on the report forms when logged out) loads its script and renders in an iframe
const TURNSTILE_ORIGIN = 'https://challenges.cloudflare.com';
const CONTENT_POLICY = [
  'default-src \'self\'',
  `script-src 'self' ${new URL(UMAMI_SCRIPT_URL).origin} ${TURNSTILE_ORIGIN}`,
  'style-src \'self\'',
  'font-src \'self\'',
  'img-src \'self\' data: blob: https://cdn.discordapp.com https://media.discordapp.net https://cdn.nsb.gg',
  'media-src \'self\' blob: https://cdn.nsb.gg https://cdn.discordapp.com https://cdn.opus.rip',
  `connect-src 'self' https://cdn.nsb.gg https://cdn.discordapp.com ${new URL(UMAMI_SCRIPT_URL).origin}`,
  `frame-src ${TURNSTILE_ORIGIN}`,
  'form-action \'self\'',
].join('; ');


// a year of https only, also set on static files in public/_headers. no includeSubDomains or preload, those would
// also lock every other notsobot.com subdomain to https
const STRICT_TRANSPORT_SECURITY = 'max-age=31536000';
// nothing on the site uses these, so pages (and anything embedded in them, like the captcha) can't ask for them
const PERMISSIONS_POLICY = 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), serial=(), hid=(), bluetooth=(), browsing-topics=()';


function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}


// the navbar's and footer's links (src/components/layout/navLinks.ts, Footer.tsx), as plain links
const STATIC_NAV = [
  [Routes.COMMANDS, 'nav.commands'],
  [Routes.TAG_DIRECTORY, 'nav.tags'],
  [Routes.TAG_DOCS, 'nav.docs'],
  [Routes.STATUS, 'nav.status'],
  [Routes.CHANGELOG, 'nav.changelog'],
  [Routes.FAQ, 'nav.faq'],
] as const;
const STATIC_FOOTER = [
  [Routes.LEGAL_PRIVACY, 'footer.privacy'],
  [Routes.LEGAL_TERMS_OF_SERVICE, 'footer.terms'],
] as const;
const LAYOUT_WORDS: Record<Language, Record<keyof typeof EnglishLayout, string>> = {
  [Languages.ENGLISH]: EnglishLayout,
  [Languages.SPANISH]: SpanishLayout,
  [Languages.PORTUGUESE]: PortugueseLayout,
};

// What goes in #root before the app runs: the page's landmarks, its title and description, and the site's links, so
// crawlers that don't run javascript (AI crawlers, link previews, page checkers) see a real page instead of an empty
// div. react's createRoot replaces it all on its first render, so visitors only see it until the app loads
function renderStaticBody(language: Language, meta: PageMeta): string {
  const words = LAYOUT_WORDS[language];
  const link = (path: string, label: string) => `<a href="${escapeHtml(languagePath(language, path))}">${escapeHtml(label)}</a>`;
  return [
    `<header><a href="${escapeHtml(languagePath(language, Routes.HOME))}">${SITE_NAME}</a>`,
    `<nav aria-label="${escapeHtml(words['nav.main'])}">${STATIC_NAV.map(([ path, key ]) => link(path, words[key])).join(' ')}</nav></header>`,
    `<main><h1>${escapeHtml(meta.title ?? SITE_NAME)}</h1><p>${escapeHtml(meta.description)}</p></main>`,
    `<footer><nav aria-label="${escapeHtml(words['footer.label'])}">${STATIC_FOOTER.map(([ path, key ]) => link(path, words[key])).join(' ')}</nav></footer>`,
  ].join('');
}


// What renderPage needs to know about the site: its pages and metadata, domain, analytics, html shell and render
interface Site {
  name: string,
  domain: (env: Env) => string,
  umamiId: (env: Env) => string | undefined,
  // the site's html as static assets serves it
  shell: (env: Env, url: URL) => Promise<Response>,
  pages: ReadonlyArray<Page>,
  sitemapPaths: ReadonlyArray<string>,
  serverRendered: ReadonlySet<string>,
  // a page's (or the not-found page's) title and description in a language
  localized: (key: string, language: Language) => PageMeta,
  title: (meta: PageMeta) => string,
  render: (request: Request, language: Language, prefix: string) => Promise<RenderedPage | null>,
  staticBody: (language: Language, meta: PageMeta) => string,
  contentPolicy: string,
}

const NOTSOBOT_SITE: Site = {
  name: SITE_NAME,
  domain: (env) => env.SITE_DOMAIN,
  umamiId: (env) => env.UMAMI_WEBSITE_ID,
  // "/" rather than "/index.html": static assets redirects the latter to the former
  shell: (env, url) => env.ASSETS.fetch(new Request(new URL('/', url))),
  pages: PAGE_LIST,
  sitemapPaths: SITEMAP_PATHS,
  serverRendered: SERVER_RENDERED_PAGES,
  localized: (key, language) => localizedPage(key as PageKey | 'NOT_FOUND', language),
  title: pageTitle,
  render: renderApp,
  staticBody: renderStaticBody,
  contentPolicy: CONTENT_POLICY,
};


// A page's validator, so a revisit is a 304 instead of the whole html again (and no render). It has to change whenever
// the html would, so `parts` is everything the html is made from (see renderPage). weak: cloudflare compresses the
// html on the way out, and would weaken a strong one anyway
async function htmlEtag(parts: Array<string>): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(JSON.stringify(parts)));
  const hash = Array.from(new Uint8Array(digest).subarray(0, 16), (byte) => byte.toString(16).padStart(2, '0')).join('');
  return `W/"${hash}"`;
}

// If-None-Match may list several, and compares without the `W/` (RFC 9110's weak comparison)
function etagMatches(header: string | null, etag: string): boolean {
  const opaque = etag.replace(/^W\//, '');
  return (header ?? '').split(',').some((item) => item.trim().replace(/^W\//, '') === opaque);
}

// what every page's response carries, a 304 included (browsers update the stored page's headers from it)
function setPageHeaders(headers: Headers, etag: string | null, contentPolicy: string): Headers {
  headers.set('cache-control', 'no-cache');
  // the html depends on the path, the shell's etag doesn't describe it
  headers.delete('etag');
  if (etag) {
    headers.set('etag', etag);
  }
  headers.set('content-security-policy', FRAME_POLICY);
  headers.set('content-security-policy-report-only', contentPolicy);
  headers.set('x-frame-options', 'DENY');
  headers.set('x-content-type-options', 'nosniff');
  headers.set('referrer-policy', 'strict-origin-when-cross-origin');
  headers.set('strict-transport-security', STRICT_TRANSPORT_SECURITY);
  headers.set('permissions-policy', PERMISSIONS_POLICY);
  return headers;
}


// The Discord Activity's page (activity.html, src/activity.tsx). Its url mapping in the developer portal is `/` →
// `<site>/activity`, so everything it loads through Discord's proxy arrives under /activity: the page itself, and its
// bundles as /activity/assets/*, which are the site's own /assets/*. Discord frames it, so unlike every other page it
// may be framed, by Discord only
const ACTIVITY_FRAME_POLICY = 'frame-ancestors https://discord.com https://*.discord.com https://*.discordsays.com; object-src \'none\'; base-uri \'self\'';

// a local dev host (localhost, *.localhost) may also frame its own Activity page, for nested tests in the mock
// Activity. Production's is the Discord-only one above, where a nested page's ancestors are discord.com and the same
// *.discordsays.com page
function activityFramePolicy(hostname: string): string {
  return (hostname === 'localhost' || hostname.endsWith('.localhost'))
    ? ACTIVITY_FRAME_POLICY.replace('frame-ancestors ', 'frame-ancestors \'self\' ')
    : ACTIVITY_FRAME_POLICY;
}

async function serveActivity(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  const rest = url.pathname.replace(/^\/activity/, '');
  if (rest.startsWith('/assets/') || rest === '/favicon.svg') {
    return env.ASSETS.fetch(new Request(new URL(rest + url.search, url), request));
  }
  // static assets serves it as /activity; vite's dev server has it as /activity.html on 404
  let page = await env.ASSETS.fetch(new Request(new URL('/activity', url)));
  if (page.status === 404) {
    await page.body?.cancel();
    page = await env.ASSETS.fetch(new Request(new URL('/activity.html', url)));
  }
  if (!page.ok) {
    return page;
  }
  const headers = new Headers(page.headers);
  headers.set('cache-control', 'no-cache');
  headers.set('content-security-policy', activityFramePolicy(url.hostname));
  headers.delete('x-frame-options');
  headers.set('x-content-type-options', 'nosniff');
  headers.set('referrer-policy', 'strict-origin-when-cross-origin');
  headers.set('permissions-policy', PERMISSIONS_POLICY);
  headers.set('strict-transport-security', STRICT_TRANSPORT_SECURITY);
  return new Response((request.method === 'HEAD') ? null : page.body, {headers, status: 200});
}


// the html for one of a site's pages (or the not-found page) with its metatags filled in, or a file from static assets
async function renderPage(request: Request, env: Env, context: ExecutionContext | null, site: Site): Promise<Response> {
  const url = new URL(request.url);

  // `/es/premium` is the Spanish copy of `/premium`, everything below works on the path without the prefix
  const split = splitLanguagePath(url.pathname);
  const language = split.language ?? DEFAULT_LANGUAGE;
  const path = split.path;

  // anything else that looks like a file is served as-is when static assets has it, unless it's a page: command ids
  // have dots in them (/commands/media.iv.manipulation.caption). One it doesn't have (`/x.php`, `/.env`) falls through
  // to the not-found page and its 404 below, like any path that's no page (`/wp-admin`)
  const page = findPage(site.pages, path);
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return env.ASSETS.fetch(request);
  }
  if (!page && looksLikeFile(url.pathname)) {
    const file = await serveFile(request, env.ASSETS);
    if (file) {
      return file;
    }
  }

  const shell = await site.shell(env, url);
  if (!shell.ok) {
    return shell;
  }

  const fallback: Embed = {meta: site.localized(page?.key ?? 'NOT_FOUND', language), siteName: site.name, image: null, components: null};
  let embed = fallback;
  // the path's segments after the page's own, like the tag id in /tags/directory/:tagId
  const segments = path.replace(/\/+$/, '').split('/');
  // api responses aren't validated, so one in an unexpected shape throws here. the page still renders, with the
  // generic embed
  try {
    if (page?.meta === PAGES.TAG_DIRECTORY_ITEM) {
      const [ item, commands ] = await Promise.all([ fetchTagDirectoryItem(env, segments[3] ?? ''), fetchCommands(env, context, language) ]);
      if (item) {
        embed = tagEmbed(env, language, item, {
          tagGet: slashCommandMention(commands?.find((command) => command.id === TAG_GET_COMMAND_ID)),
          tagShow: slashCommandMention(commands?.find((command) => command.id === TAG_SHOW_COMMAND_ID)),
        });
      }
    } else if (page?.meta === PAGES.EDITOR_TEMPLATE) {
      const [ template, catalogue, commands ] = await Promise.all([
        fetchEditorTemplate(env, segments[3] ?? ''),
        fetchEditorCatalogue(env, context),
        fetchCommands(env, context, language),
      ]);
      if (template) {
        embed = templateEmbed(env, language, template, catalogue, slashCommandMention(commands?.find((command) => command.id === EDITOR_COMMAND_ID)));
      }
    } else if (page?.meta === PAGES.EDITOR_HUB_ITEM) {
      const [ hubItem, catalogue, commands ] = await Promise.all([
        fetchHubTemplate(env, segments[3] ?? ''),
        fetchEditorCatalogue(env, context),
        fetchCommands(env, context, language),
      ]);
      if (hubItem) {
        embed = hubTemplateEmbed(env, language, hubItem, catalogue, slashCommandMention(commands?.find((command) => command.id === EDITOR_COMMAND_ID)));
      }
    } else if (page?.meta === PAGES.COMMAND || page?.meta === PAGES.COMMAND_TYPE) {
      let commandId = segments[2] ?? '';
      try {
        commandId = decodeURIComponent(commandId);
      } catch {
        // left as-is, it won't match a command
      }
      const found = await fetchCommandMetadata(env, context, language, commandId, segments[3]);
      if (found) {
        embed = commandEmbed(language, ...found);
      }
    }
  } catch (error) {
    console.error('embed failed', url.pathname, error);
    embed = fallback;
  }
  const { meta, image } = embed;
  const indexable = (env.ALLOW_INDEXING === 'true') && Boolean(page?.meta.index);
  // always the main domain (not www.) and the real path (not a redirect like /privacy), so duplicates don't split
  // search ranking. each language is its own page, so its canonical keeps the prefix. the not-found page gets none
  const canonicalPath = (page) ? (page.canonical ?? (path.replace(/\/+$/, '') || '/')) : null;
  const domain = site.domain(env);
  const canonical = (canonicalPath) ? `https://${domain}${languagePath(language, canonicalPath)}` : null;

  // `name` for regular and twitter tags, `property` for open graph ones (facebook/linkedin ignore `name="og:*"`)
  const metatags: Array<['name' | 'property', string, string]> = [
    ['name', 'description', meta.description],
    ['property', 'og:type', 'website'],
    ['property', 'og:site_name', embed.siteName],
    ['property', 'og:title', meta.title ?? site.name],
    ['property', 'og:description', meta.description],
    ['name', 'twitter:card', 'summary'],
  ];
  if (image) {
    metatags.push(['property', 'og:image', image]);
  }
  if (canonical) {
    metatags.push(['property', 'og:url', canonical]);
  }
  if (!indexable) {
    metatags.push(['name', 'robots', 'noindex']);
  }

  let head = metatags.map(([ attribute, key, content ]) => {
    return `<meta ${attribute}="${escapeHtml(key)}" content="${escapeHtml(content)}"/>`;
  }).join('');
  if (canonical && canonicalPath) {
    head += `<link rel="canonical" href="${escapeHtml(canonical)}"/>`;
    for (const [ hreflang, href ] of alternateUrls(domain, canonicalPath)) {
      head += `<link rel="alternate" hreflang="${hreflang}" href="${escapeHtml(href)}"/>`;
    }
  }
  // discord would drop an oversized one anyway, the og tags are used instead
  const componentEmbed = (embed.components) ? scriptJson({component: embed.components}) : null;
  if (componentEmbed && new TextEncoder().encode(componentEmbed).length <= COMPONENT_EMBED_MAX_BYTES) {
    head += `<script id="discord:component-embed" type="application/json">${componentEmbed}</script>`;
  }
  const umamiId = site.umamiId(env);
  if (umamiId) {
    // the only place the script is added, src/lib/analytics.ts waits for it (data-website-id) to send its events
    // `data-before-send` names the function every payload goes through first (src/lib/analyticsUrl.ts)
    head += `<script defer data-website-id="${escapeHtml(umamiId)}" data-before-send="${ANALYTICS_BEFORE_SEND}" src="${UMAMI_SCRIPT_URL}"></script>`;
  }

  const title = site.title(meta);
  const staticBody = site.staticBody(language, meta);
  const serverRendered = !page || site.serverRendered.has(page.key);

  // Everything the html below is made from, so a browser that already has it gets a 304 before anything is rendered:
  // - the build: the shell's own etag (its content names the app's hashed entry script and stylesheet, which change
  //   with any of the app's code), plus the worker's version when it's bound
  // - the request: path and query as sent, language and url prefix, and Accept-Language (the render's Intl locale)
  // - what the worker adds: title, head (metatags, canonical, the tag/command embed built from the api's data,
  //   analytics) and the static body
  // - the utc day: rendered pages show the year (footer) and switch text on a date (PrefixSunsetNotice)
  // Nothing in it depends on who is logged in, the worker never sees that. Left off the not-found page (a 404), in
  // `vite dev` (the shell stays the same while the code changes) and when the shell has no etag to tell builds apart
  const shellEtag = shell.headers.get('etag');
  const etag = (page && shellEtag && !import.meta.env.DEV) ? await htmlEtag([
    shellEtag,
    env.CF_VERSION_METADATA?.id ?? '',
    url.pathname,
    url.search,
    language,
    split.prefix,
    (serverRendered) ? (request.headers.get('accept-language') ?? '') : '',
    title,
    head,
    staticBody,
    new Date().toISOString().slice(0, 10),
  ]) : null;
  if (etag && etagMatches(request.headers.get('if-none-match'), etag)) {
    // the shell isn't sent, so it's let go unread
    await shell.body?.cancel().catch(() => undefined);
    return new Response(null, {status: 304, headers: setPageHeaders(new Headers(), etag, site.contentPolicy)});
  }

  // a page that fails to render still gets the static body, the browser renders it like any other
  let rendered: RenderedPage | null = null;
  if (serverRendered) {
    try {
      rendered = await site.render(request, language, split.prefix);
    } catch (error) {
      console.error('render failed', url.pathname, error);
    }
  }

  const response = new HTMLRewriter()
    .on('html', {element: (element) => { element.setAttribute('lang', language); }})
    .on('meta[name="description"]', {element: (element) => { element.remove(); }})
    .on('meta[name="theme-color"]', {element: (element) => { element.setAttribute('content', THEME_COLOR); }})
    // setInnerContent escapes text by default
    .on('title', {element: (element) => { element.setInnerContent(title); }})
    .on('head', {element: (element) => { element.append(head, {html: true}); }})
    .on('div#root', {element: (element) => {
      element.setInnerContent(rendered?.html ?? staticBody, {html: true});
      if (rendered) {
        element.after(rendered.hydrationScript, {html: true});
      }
    }})
    .transform(shell);

  // the etag describes the rendered page: one whose render failed this time goes without, so the browser asks again
  // in full instead of keeping the fallback
  const headers = setPageHeaders(new Headers(response.headers), (rendered || !serverRendered) ? etag : null, site.contentPolicy);
  // unknown paths still get the app, so its not-found page renders, but as a real 404
  return new Response(response.body, {headers, status: (page === null) ? 404 : 200});
}


const router = new FetchRouter();

// notsobot.com's hosts (src/sites.ts). production's routes catch every subdomain of notsobot.com (wrangler.jsonc),
// anything not here or in the redirects below matches no route and gets cf-worker-router's 404, like nsb.gg. The beta.
// host is the beta script's (`CLOUDFLARE_ENV=beta` build), and `wrangler dev` sends requests in as notsobot.com.
// `vite dev` and `vite preview` keep the request's own host (`localhost`), the routes never send those to the worker
// in production. notsogames.com and notso.games are notsogames.com-web's worker's
for (const host of [...SITE_HOSTS[SiteIds.NOTSOBOT], ...LOCAL_SITE_HOSTS[SiteIds.NOTSOBOT]]) {
  const domain = new DomainRouter(host);
  const local = LOCAL_SITE_HOSTS[SiteIds.NOTSOBOT].includes(host);

  // normally the zone's notsobot.com/api/* route skips workers entirely, this is just in case. locally it would fetch
  // the worker itself (`vite dev` sends `/api` to its proxy before the worker, vite.config.ts)
  if (!local) {
    domain.route(['/api', '/api/:path...'], '*', (event) => fetch(event.request), {priority: 1});
  }

  domain.route('/robots.txt', [HttpMethods.GET, HttpMethods.HEAD], (event) => {
    return new Response(renderRobots(getEnv(event), NOTSOBOT_SITE), {headers: {'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=3600'}});
  }, {priority: 1});

  domain.route('/sitemap.xml', [HttpMethods.GET, HttpMethods.HEAD], (event) => {
    return new Response(renderSitemap(getEnv(event), NOTSOBOT_SITE), {headers: {'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=3600'}});
  }, {priority: 1});

  // the Discord Activity's shell page (its url mapping in the developer portal). Its games are notsogames.com's, in
  // an iframe at /games/ (the url mapping `/games` → notsogames.com/activity)
  domain.route(['/activity', '/activity/:path...'], [HttpMethods.GET, HttpMethods.HEAD], (event) => {
    return serveActivity(event.request, getEnv(event));
  }, {priority: 1});

  // every other path, the routes above win by priority (a catch-all listing every method would otherwise sort first)
  domain.route('/:path...', '*', (event) => renderPage(event.request, getEnv(event), event.context, NOTSOBOT_SITE));
  router.addRouter(domain);
}

// notso.bot is a short name for notsobot.com, with the path and query kept (notso.bot/invite). REDIRECT_HOSTS also
// lists notso.games, which notsogames.com-web's worker serves
for (const [ host, target ] of Object.entries(REDIRECT_HOSTS)) {
  if (target !== SiteIds.NOTSOBOT) {
    continue;
  }
  const redirect = new DomainRouter(host);
  redirect.route('/:path...', '*', (event) => {
    return new ApiRedirect(`https://${NOTSOBOT_SITE.domain(getEnv(event))}${event.url.pathname}${event.url.search}`, {status: 301});
  });
  router.addRouter(redirect);
}


function getEnv(event: {environment: Record<string, any>}): Env {
  return event.environment as Env;
}


export default {
  async fetch(request, env, context): Promise<Response> {
    return router.onFetch(request, env, context);
  },
} satisfies ExportedHandler<Env>;
