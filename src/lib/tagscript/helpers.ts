import type { SandboxComponent, SandboxEmbed } from './types';

export const TagSymbols = Object.freeze({
  BRACKET_LEFT: '{',
  BRACKET_RIGHT: '}',
  IGNORE: '\\',
  SPLITTER_ARGUMENT: '|',
  SPLITTER_FUNCTION: ':',
});

export const PRIVATE_VARIABLE_PREFIX = '__';
export const NEWLINE_SENTINEL = '\uFDD0';
export const REGEX_NEWLINE_SENTINEL = /\uFDD0/g;

export const REGEX_ARGUMENT_SPLITTER = new RegExp(`(?<!\\\\)[${TagSymbols.SPLITTER_ARGUMENT}]`, 'g');
export const REGEX_ARGUMENT_SPLITTER_ESCAPE_REPLACEMENT = new RegExp(`\\\\\\${TagSymbols.SPLITTER_ARGUMENT}`, 'g');
export const REGEX_BRACKET_OR_SPLITTER_ESCAPE_REPLACEMENT = /\\([{}|])/g;

export const PrivateVariables = Object.freeze({
  AI_EXECUTIONS: '__aiExecutions',
  ARGS: '__args',
  ARGS_STRING: '__argsString',
  COMPONENT_VALUES: '__componentValues',
  DEADLINE: '__deadline',
  FILE_SIZE: '__fileSize',
  FILES: '__files',
  FUNCTION_CALLS: '__functionCalls',
  IS_FROM_AI: '__isFromAI',
  IS_FROM_CHILD_PARSING: '__isFromChildParsing',
  IS_FROM_COMPONENT: '__isFromComponent',
  ITERATIONS_REMAINING: '__iterationsRemaining',
  NETWORK_REQUESTS: '__networkRequests',
  PARENT_TAG_ID: '__parentTagId',
  RESULTS: '__results',
  SETTINGS: '__settings',
  SYNC_TIME: '__syncTime',
  TAG_EXECUTIONS: '__tagExecutions',
  VALUES: '__values',
  ERROR: 'error',
  ID_X: 'idx',
  VALUE_X: 'valuex',
});

export class TagError extends Error {
  readonly isTagError = true;
}

export class TagExitError extends TagError {
  isSilent = false;

  constructor(message: string, isSilent: boolean = false) {
    super(message);
    this.name = 'TagExitError';
    this.isSilent = isSilent;
  }
}

export class TagTimeoutError extends TagError {
  constructor(message: string) {
    super(message);
    this.name = 'TagTimeoutError';
  }
}

export const MessageComponentTypes = Object.freeze({
  ACTION_ROW: 1,
  BUTTON: 2,
  SELECT_MENU: 3,
  INPUT_TEXT: 4,
  USER_SELECT: 5,
  ROLE_SELECT: 6,
  MENTIONABLE_SELECT: 7,
  CHANNEL_SELECT: 8,
  SECTION: 9,
  TEXT_DISPLAY: 10,
  THUMBNAIL: 11,
  MEDIA_GALLERY: 12,
  FILE: 13,
  SEPARATOR: 14,
  CONTAINER: 17,
} as const);

export const MessageComponentButtonStyles = Object.freeze({
  PRIMARY: 1,
  SECONDARY: 2,
  SUCCESS: 3,
  DANGER: 4,
  LINK: 5,
  PREMIUM: 6,
} as const);

export const MarkupTimestampStyles = Object.freeze({
  BOTH_LONG: 'F',
  BOTH_SHORT: 'f',
  DATE_LONG: 'D',
  DATE_SHORT: 'd',
  DATE_SHORT_TIME_LONG: 'S',
  DATE_SHORT_TIME_SHORT: 's',
  RELATIVE: 'R',
  TIME_LONG: 'T',
  TIME_SHORT: 't',
} as const);

export type MarkupTimestampStyle = (typeof MarkupTimestampStyles)[keyof typeof MarkupTimestampStyles];

export function parseMarkupTimestampStyle(value: string): MarkupTimestampStyle | undefined {
  const trimmed = value.trim();
  if ((Object.values(MarkupTimestampStyles) as Array<string>).includes(trimmed)) {
    return trimmed as MarkupTimestampStyle;
  }
  const upper = trimmed.toUpperCase();
  if (upper in MarkupTimestampStyles) {
    return MarkupTimestampStyles[upper as keyof typeof MarkupTimestampStyles];
  }
  return undefined;
}

export function formatDiscordTimestamp(unixSeconds: number, style: string = 'f'): string {
  const date = new Date(unixSeconds * 1000);
  if (Number.isNaN(date.getTime())) {
    return `<t:${unixSeconds}:${style}>`;
  }
  try {
    switch (style) {
      case 't':
        return date.toLocaleTimeString(undefined, {hour: 'numeric', minute: '2-digit'});
      case 'T':
        return date.toLocaleTimeString(undefined, {hour: 'numeric', minute: '2-digit', second: '2-digit'});
      case 'd':
        return date.toLocaleDateString(undefined, {year: 'numeric', month: '2-digit', day: '2-digit'});
      case 'D':
        return date.toLocaleDateString(undefined, {year: 'numeric', month: 'long', day: 'numeric'});
      case 'F':
        return date.toLocaleString(undefined, {weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit'});
      case 's':
        return date.toLocaleString(undefined, {year: 'numeric', month: '2-digit', day: '2-digit', hour: 'numeric', minute: '2-digit'});
      case 'S':
        return date.toLocaleString(undefined, {year: 'numeric', month: '2-digit', day: '2-digit', hour: 'numeric', minute: '2-digit', second: '2-digit'});
      case 'R': {
        const diffSec = Math.round(unixSeconds - Date.now() / 1000);
        const abs = Math.abs(diffSec);
        const rtf = new Intl.RelativeTimeFormat(undefined, {numeric: 'auto'});
        if (abs < 60) {
          return rtf.format(diffSec, 'second');
        }
        if (abs < 3600) {
          return rtf.format(Math.round(diffSec / 60), 'minute');
        }
        if (abs < 86400) {
          return rtf.format(Math.round(diffSec / 3600), 'hour');
        }
        if (abs < 2592000) {
          return rtf.format(Math.round(diffSec / 86400), 'day');
        }
        if (abs < 31536000) {
          return rtf.format(Math.round(diffSec / 2592000), 'month');
        }
        return rtf.format(Math.round(diffSec / 31536000), 'year');
      }
      case 'f':
      default:
        return date.toLocaleString(undefined, {year: 'numeric', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit'});
    }
  } catch {
    return date.toISOString();
  }
}

const QuotesAll: Record<string, string> = {
  '"': '"',
  '\'': '\'',
  '’': '’',
  '‚': '‛',
  '“': '”',
  '„': '‟',
  '「': '」',
  '『': '』',
  '〝': '〞',
  '﹁': '﹂',
  '﹃': '﹄',
  '＂': '＂',
  '｢': '｣',
  '«': '»',
  '《': '》',
  '〈': '〉',
};

export function stringArguments(value: string, anyWhitespace: boolean = false): Array<string> {
  const results: Array<string> = [];
  let remaining = value;
  while (remaining.length) {
    let result = remaining.slice(0, 1);
    remaining = remaining.slice(1);

    if (result in QuotesAll) {
      const endIndex = remaining.indexOf(QuotesAll[result], 1);
      if (endIndex !== -1) {
        result = remaining.slice(0, endIndex);
        remaining = remaining.slice(endIndex + 1).trim();
        results.push(result);
        continue;
      }
    }
    const index = (anyWhitespace) ? remaining.search(/\s/) : remaining.indexOf(' ');
    if (index === -1) {
      result += remaining;
      remaining = '';
    } else {
      result += remaining.slice(0, index);
      remaining = remaining.slice(index).trim();
    }
    results.push(result);
  }
  return results;
}

export function split(value: string, amount: number = 0): Array<string> {
  if (!value.includes(TagSymbols.SPLITTER_ARGUMENT)) {
    return [value];
  }

  let depth = 0;
  let position = 0;
  let text = '';
  let endsWithEmpty = false;

  const args: Array<string> = [];
  while (position < value.length) {
    if (amount && args.length === amount - 1 && !text) {
      args.push(value.slice(position));
      endsWithEmpty = false;
      position = value.length;
      break;
    }
    if (amount && amount <= args.length) {
      if (args.length) {
        args[args.length - 1] += value.slice(position - 1);
      }
      break;
    }

    if (depth === 0 && !text) {
      const nextLeftBracket = value.indexOf(TagSymbols.BRACKET_LEFT, position);
      if (nextLeftBracket === -1) {
        const remaining = value.slice(position);
        const parts = remaining.split(REGEX_ARGUMENT_SPLITTER);
        if (amount && parts.length > amount - args.length) {
          const headCount = amount - args.length - 1;
          let consumed = 0;
          for (let i = 0; i < headCount; i++) {
            args.push(parts[i].replace(REGEX_ARGUMENT_SPLITTER_ESCAPE_REPLACEMENT, TagSymbols.SPLITTER_ARGUMENT));
            consumed += parts[i].length + TagSymbols.SPLITTER_ARGUMENT.length;
          }
          args.push(remaining.slice(consumed));
        } else {
          for (let i = 0; i < parts.length; i++) {
            if (amount && args.length === amount - 1) {
              args.push(parts.slice(i).join(TagSymbols.SPLITTER_ARGUMENT));
              break;
            }
            args.push(parts[i].replace(REGEX_ARGUMENT_SPLITTER_ESCAPE_REPLACEMENT, TagSymbols.SPLITTER_ARGUMENT));
          }
        }
        endsWithEmpty = false;
        position = value.length;
        continue;
      }
    }

    const result = value.slice(position, ++position);
    text += result;
    endsWithEmpty = false;
    switch (result) {
      case TagSymbols.SPLITTER_ARGUMENT: {
        if (depth <= 0) {
          args.push(text.slice(0, -1));
          text = '';
          endsWithEmpty = true;
        }
        break;
      }
      case TagSymbols.IGNORE: {
        const nextValue = value.slice(position, position + 1);
        if (nextValue === TagSymbols.BRACKET_LEFT) {
          depth--;
        } else if (nextValue === TagSymbols.BRACKET_RIGHT) {
          depth++;
        } else if (nextValue === TagSymbols.SPLITTER_ARGUMENT) {
          if (depth <= 0) {
            text = text.slice(0, -1) + TagSymbols.SPLITTER_ARGUMENT;
          } else {
            text += TagSymbols.SPLITTER_ARGUMENT;
          }
          position++;
        }
        break;
      }
      case TagSymbols.BRACKET_LEFT: {
        depth++;
        break;
      }
      case TagSymbols.BRACKET_RIGHT: {
        if (0 < depth) {
          depth--;
        }
        break;
      }
    }
  }

  if (text) {
    args.push(text);
  } else if (endsWithEmpty && (!amount || args.length < amount)) {
    args.push('');
  }
  return args;
}

export function traverseJSONParsePath(path: string): Array<string> {
  const segments: Array<string> = [];
  let current = '';
  let i = 0;

  while (i < path.length) {
    const character = path[i];
    if (character === '.') {
      if (current) {
        segments.push(current);
        current = '';
      }
      i++;
    } else if (character === '[') {
      if (current) {
        segments.push(current);
        current = '';
      }
      i++;

      let bracketContent = '';
      if (path[i] === '"' || path[i] === '\'') {
        const quoteCharacter = path[i];
        i++;
        while (i < path.length && path[i] !== quoteCharacter) {
          if (path[i] === '\\' && i + 1 < path.length) {
            i++;
          }
          bracketContent += path[i++];
        }
        i++;
      } else {
        while (i < path.length && path[i] !== ']') {
          bracketContent += path[i++];
        }
      }

      segments.push(bracketContent);
      i++;
    } else {
      current += character;
      i++;
    }
  }
  if (current) {
    segments.push(current);
  }
  return segments;
}

export function traverseJSON(data: any, path: string): any {
  if (!path || typeof path !== 'string') {
    return data;
  }
  const segments = traverseJSONParsePath(path);
  let current = data;
  try {
    for (const segment of segments) {
      if (segment === '__proto__' || segment === 'constructor' || segment === 'prototype') {
        return undefined;
      }
      current = current[segment];
    }
  } catch {
    return undefined;
  }
  return current;
}

export function bigIntGenerateBetween(value1: bigint, value2: bigint): bigint {
  const lowBigInt = (value1 < value2) ? value1 : value2;
  const highBigInt = (value1 > value2) ? value1 : value2;
  const difference = highBigInt - lowBigInt + 1n;
  const differenceLength = difference.toString().length;
  let multiplier = '';
  while (multiplier.length < differenceLength) {
    multiplier += String(Math.floor(Math.random() * 10));
  }
  multiplier = multiplier.slice(0, differenceLength);
  const divisor = '1' + '0'.repeat(differenceLength);
  const randomDifference = (difference * BigInt(multiplier)) / BigInt(divisor);
  return lowBigInt + randomDifference;
}

export function randomUUIDv7(): string {
  const bytes = new Uint8Array(16);
  if (typeof globalThis.crypto?.getRandomValues === 'function') {
    globalThis.crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < 16; i++) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  let timestamp = Date.now();
  for (let i = 5; 0 <= i; i--) {
    bytes[i] = timestamp % 256;
    timestamp = Math.floor(timestamp / 256);
  }
  bytes[6] = (bytes[6] & 0x0f) | 0x70;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
    .replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, '$1-$2-$3-$4-$5');
}

const DISCORD_EPOCH = 1420070400000n;
export const NOTSOBOT_EPOCH = 1564790400000n;

export function snowflakeTimestamp(snowflake: string): number {
  const id = BigInt(snowflake);
  if (id < 0n) {
    throw new Error('Invalid snowflake');
  }
  return Number((id >> 22n) + DISCORD_EPOCH);
}

export function notsoSnowflakeTimestamp(snowflake: string): number {
  const id = BigInt(snowflake);
  if (id < 0n) {
    throw new Error('Invalid snowflake');
  }
  return Number((id >> 22n) + NOTSOBOT_EPOCH);
}

export function escapeMarkdown(text: string): string {
  return text.replace(/([\\*_~`|>[\]])/g, '\\$1');
}

export function formatCodeblock(text: string): string {
  const escaped = text.replace(/```/g, '`\u200b`\u200b`');
  return `\`\`\`\n${escaped}\n\`\`\``;
}

export function formatCodestring(text: string): string {
  if (text.includes('`')) {
    return `\`\` ${text} \`\``;
  }
  return `\`${text}\``;
}

export function fuzzyOneOf(value: string, choices: Array<string>): string | null {
  const insensitive = value.toLowerCase();
  for (const choice of choices) {
    if (choice.toLowerCase().includes(insensitive)) {
      return choice;
    }
  }
  // lightweight prefix/edit-distance fallback matching MiniSearch behavior
  let best: {choice: string, score: number} | null = null;
  for (const choice of choices.slice(0, 500)) {
    const lower = choice.toLowerCase();
    if (lower.startsWith(insensitive)) {
      return choice;
    }
    const dist = levenshtein(insensitive, lower);
    const maxLen = Math.max(insensitive.length, lower.length);
    const score = 1 - dist / Math.max(1, maxLen);
    if (0.45 <= score && (!best || best.score < score)) {
      best = {choice, score};
    }
  }
  return best?.choice ?? null;
}

function levenshtein(a: string, b: string): number {
  if (a === b) {
    return 0;
  }
  if (!a.length) {
    return b.length;
  }
  if (!b.length) {
    return a.length;
  }
  const prev = Array.from({length: b.length + 1}, (_, i) => i);
  for (let i = 0; i < a.length; i++) {
    let curr = [i + 1];
    for (let j = 0; j < b.length; j++) {
      const cost = (a[i] === b[j]) ? 0 : 1;
      curr.push(Math.min(curr[j] + 1, prev[j + 1] + 1, prev[j] + cost));
    }
    prev.splice(0, prev.length, ...curr);
  }
  return prev[b.length];
}

export function parseEmbedFromData(raw: any): SandboxEmbed | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return null;
  }
  const embed: SandboxEmbed = {};
  if (typeof raw.title === 'string' && raw.title) {
    embed.title = raw.title.slice(0, 256);
  }
  if (typeof raw.description === 'string' && raw.description) {
    embed.description = raw.description.slice(0, 4096);
  }
  if (typeof raw.url === 'string' && raw.url) {
    embed.url = raw.url;
  }
  if (typeof raw.color === 'number' && Number.isFinite(raw.color)) {
    embed.color = Math.max(0, Math.min(0xFFFFFF, Math.floor(raw.color)));
  } else if (typeof raw.color === 'string') {
    const parsed = parseInt(raw.color.replace(/^#/, ''), 16);
    if (!Number.isNaN(parsed)) {
      embed.color = Math.max(0, Math.min(0xFFFFFF, parsed));
    }
  }
  if (typeof raw.timestamp === 'string' && raw.timestamp) {
    embed.timestamp = raw.timestamp;
  }
  if (raw.author && typeof raw.author === 'object' && typeof raw.author.name === 'string' && raw.author.name) {
    embed.author = {
      name: raw.author.name.slice(0, 256),
      url: (typeof raw.author.url === 'string') ? raw.author.url : undefined,
      icon_url: (typeof raw.author.icon_url === 'string') ? raw.author.icon_url : undefined,
    };
  }
  if (raw.footer && typeof raw.footer === 'object' && typeof raw.footer.text === 'string' && raw.footer.text) {
    embed.footer = {
      text: raw.footer.text.slice(0, 2048),
      icon_url: (typeof raw.footer.icon_url === 'string') ? raw.footer.icon_url : undefined,
    };
  }
  if (raw.thumbnail && typeof raw.thumbnail === 'object' && typeof raw.thumbnail.url === 'string' && raw.thumbnail.url) {
    embed.thumbnail = {url: raw.thumbnail.url};
  }
  if (raw.image && typeof raw.image === 'object' && typeof raw.image.url === 'string' && raw.image.url) {
    embed.image = {url: raw.image.url};
  }
  if (Array.isArray(raw.fields)) {
    const fields = raw.fields
      .filter((f: any) => f && typeof f === 'object' && typeof f.name === 'string' && typeof f.value === 'string')
      .slice(0, 25)
      .map((f: any) => ({
        name: f.name.slice(0, 256),
        value: f.value.slice(0, 1024),
        inline: Boolean(f.inline),
      }));
    if (fields.length) {
      embed.fields = fields;
    }
  }
  const hasContent = Boolean(
    embed.title ||
    embed.description ||
    embed.author ||
    embed.footer ||
    embed.fields?.length ||
    embed.image?.url ||
    embed.thumbnail?.url,
  );
  return (hasContent) ? embed : null;
}

function parseComponentEmoji(value: any): Record<string, any> | undefined {
  if (typeof value === 'string') {
    value = {name: value};
  }
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return undefined;
  }
  if (value.id !== undefined && value.id !== null) {
    const id = String(value.id);
    if (!/^\d{15,21}$/.test(id)) {
      throw new TagError('A custom emoji needs its id, like {"id": "123456789012345678", "name": "cat"}');
    }
    return {
      animated: Boolean(value.animated),
      id,
      name: (typeof value.name === 'string' && value.name) ? value.name.replace(/[^\w]/g, '').slice(0, 32) || 'emoji' : 'emoji',
    };
  }
  const name = (typeof value.name === 'string') ? value.name.trim() : '';
  if (!name) {
    return undefined;
  }
  return {name};
}

export function parseComponentFromData(
  data: Record<string, any>,
  isChildFrom?: number,
  isChildFromParameter?: 'accessory' | 'components',
): SandboxComponent {
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw new TagError('Components must be objects');
  }
  switch (data.type) {
    case MessageComponentTypes.ACTION_ROW: {
      if (isChildFrom !== undefined && isChildFrom !== MessageComponentTypes.CONTAINER) {
        throw new TagError('Action rows must be a parent component or inside a container');
      }
      if (!Array.isArray(data.components) || !data.components.length) {
        throw new TagError('Action rows must contain at least 1 component');
      }
      if (5 < data.components.length) {
        throw new TagError('Action rows must contain at most 5 components');
      }
      return {
        type: MessageComponentTypes.ACTION_ROW,
        components: data.components.map((x: any) => parseComponentFromData(x, MessageComponentTypes.ACTION_ROW)),
      };
    }
    case MessageComponentTypes.BUTTON: {
      if (
        isChildFrom !== undefined &&
        isChildFrom !== MessageComponentTypes.ACTION_ROW &&
        !(isChildFrom === MessageComponentTypes.SECTION && isChildFromParameter === 'accessory')
      ) {
        throw new TagError('Buttons must only be in action rows or section accessories');
      }
      const button: SandboxComponent = {
        type: MessageComponentTypes.BUTTON,
        style: MessageComponentButtonStyles.PRIMARY,
      };
      if (typeof data.style === 'number' && data.style >= 1 && data.style <= 5) {
        button.style = data.style;
      }
      if ('disabled' in data) {
        button.disabled = Boolean(data.disabled);
      }
      if (typeof data.url === 'string' && data.url) {
        button.url = data.url.slice(0, 512);
        button.style = MessageComponentButtonStyles.LINK;
      } else if (typeof data.label === 'string') {
        button.label = data.label.slice(0, 80);
        if (button.style === MessageComponentButtonStyles.LINK) {
          button.style = MessageComponentButtonStyles.PRIMARY;
        }
      }
      if ('emoji' in data) {
        const emoji = parseComponentEmoji(data.emoji);
        if (emoji) {
          button.emoji = emoji;
        }
      }
      if (typeof data.run === 'string') {
        button.run = data.run;
      }
      if (!button.url && !button.label && !button.emoji) {
        throw new TagError('Buttons must contain a url, label, or emoji');
      }
      return button;
    }
    case MessageComponentTypes.CONTAINER: {
      if (isChildFrom !== undefined) {
        throw new TagError('Containers must be a parent component, not inside another component');
      }
      if (!Array.isArray(data.components) || !data.components.length) {
        throw new TagError('Containers must contain at least 1 component');
      }
      if (40 < data.components.length) {
        throw new TagError('Containers must contain at most 40 components');
      }
      const container: SandboxComponent = {
        type: MessageComponentTypes.CONTAINER,
        components: data.components.map((x: any) => parseComponentFromData(x, MessageComponentTypes.CONTAINER)),
      };
      if ('accent_color' in data) {
        if (typeof data.accent_color === 'string') {
          container.accent_color = Math.min(0xFFFFFF, Math.max(0, parseInt(data.accent_color.replace(/#/, ''), 16) || 0));
        } else if (typeof data.accent_color === 'number') {
          container.accent_color = Math.max(0, Math.min(0xFFFFFF, Math.floor(data.accent_color)));
        } else if (Array.isArray(data.accent_color) && data.accent_color.length === 3) {
          const [r, g, b] = data.accent_color.map((x: any) => Math.max(0, Math.min(255, parseInt(x, 10) || 0)));
          container.accent_color = (r << 16) | (g << 8) | b;
        }
      }
      if ('spoiler' in data) {
        container.spoiler = Boolean(data.spoiler);
      }
      return container;
    }
    case MessageComponentTypes.FILE: {
      if (isChildFrom !== undefined && isChildFrom !== MessageComponentTypes.CONTAINER) {
        throw new TagError('Files must be a parent component or inside a container');
      }
      if (!data.file || typeof data.file !== 'object' || typeof data.file.url !== 'string' || !data.file.url) {
        throw new TagError('File component must contain a media object with url');
      }
      return {
        type: MessageComponentTypes.FILE,
        file: {url: data.file.url},
        ...(data.spoiler !== undefined ? {spoiler: Boolean(data.spoiler)} : {}),
      };
    }
    case MessageComponentTypes.MEDIA_GALLERY: {
      if (isChildFrom !== undefined && isChildFrom !== MessageComponentTypes.CONTAINER) {
        throw new TagError('Media gallery must be a parent component or inside a container');
      }
      if (!Array.isArray(data.items) || !data.items.length) {
        throw new TagError('Media galleries must contain at least 1 item');
      }
      if (10 < data.items.length) {
        throw new TagError('Media galleries must contain at most 10 items');
      }
      return {
        type: MessageComponentTypes.MEDIA_GALLERY,
        items: data.items.map((x: any) => {
          if (!x || typeof x !== 'object' || !x.media || typeof x.media !== 'object' || typeof x.media.url !== 'string' || !x.media.url) {
            throw new TagError('Media gallery items must contain a media object with url');
          }
          return {
            media: {url: x.media.url},
            ...(x.description !== undefined ? {description: String(x.description).slice(0, 1024)} : {}),
            ...(x.spoiler !== undefined ? {spoiler: Boolean(x.spoiler)} : {}),
          };
        }),
      };
    }
    case MessageComponentTypes.SECTION: {
      if (isChildFrom !== undefined && isChildFrom !== MessageComponentTypes.CONTAINER) {
        throw new TagError('Sections must be a parent component or inside a container');
      }
      if (!Array.isArray(data.components) || !data.components.length) {
        throw new TagError('Sections must contain at least 1 component');
      }
      if (3 < data.components.length) {
        throw new TagError('Sections must contain at most 3 components');
      }
      if (!data.accessory || typeof data.accessory !== 'object') {
        throw new TagError('Sections must contain a valid accessory component');
      }
      return {
        type: MessageComponentTypes.SECTION,
        components: data.components.map((x: any) => parseComponentFromData(x, MessageComponentTypes.SECTION, 'components')),
        accessory: parseComponentFromData(data.accessory, MessageComponentTypes.SECTION, 'accessory'),
      };
    }
    case MessageComponentTypes.SELECT_MENU: {
      if (isChildFrom !== undefined && isChildFrom !== MessageComponentTypes.ACTION_ROW) {
        throw new TagError('Select menus must only be in action rows');
      }
      if (!Array.isArray(data.options) || !data.options.length) {
        throw new TagError('Select menu options must contain at least 1 option');
      }
      if (25 < data.options.length) {
        throw new TagError('Select menu options must contain at most 25 options');
      }
      const selectMenu: SandboxComponent = {
        type: MessageComponentTypes.SELECT_MENU,
        options: data.options.map((x: any) => {
          if (!x || typeof x !== 'object' || typeof x.label !== 'string' || !x.label || typeof x.value !== 'string' || !x.value) {
            throw new TagError('Select menu options must contain both a label and a value');
          }
          const option: Record<string, any> = {
            label: x.label.slice(0, 100),
            value: x.value.slice(0, 100),
          };
          if (typeof x.description === 'string' && x.description) {
            option.description = x.description.slice(0, 100);
          }
          if ('emoji' in x) {
            const emoji = parseComponentEmoji(x.emoji);
            if (emoji) {
              option.emoji = emoji;
            }
          }
          if ('default' in x) {
            option.default = Boolean(x.default);
          }
          return option;
        }),
      };
      if (typeof data.placeholder === 'string') {
        selectMenu.placeholder = data.placeholder.slice(0, 150);
      }
      if (typeof data.max_values === 'number') {
        selectMenu.max_values = Math.max(1, Math.min(25, Math.floor(data.max_values)));
      }
      if (typeof data.min_values === 'number') {
        selectMenu.min_values = Math.max(1, Math.min(25, Math.floor(data.min_values)));
        if (selectMenu.max_values !== undefined && selectMenu.max_values < selectMenu.min_values) {
          selectMenu.min_values = selectMenu.max_values;
        }
      }
      if (typeof data.run === 'string') {
        selectMenu.run = data.run;
      }
      return selectMenu;
    }
    case MessageComponentTypes.SEPARATOR: {
      if (isChildFrom !== undefined && isChildFrom !== MessageComponentTypes.CONTAINER) {
        throw new TagError('Separators must be a parent component or inside a container');
      }
      const separator: SandboxComponent = {type: MessageComponentTypes.SEPARATOR};
      if ('divider' in data) {
        separator.divider = Boolean(data.divider);
      }
      if (data.spacing === 1 || data.spacing === 2) {
        separator.spacing = data.spacing;
      }
      return separator;
    }
    case MessageComponentTypes.TEXT_DISPLAY: {
      if (
        isChildFrom !== undefined &&
        isChildFrom !== MessageComponentTypes.CONTAINER &&
        !(isChildFrom === MessageComponentTypes.SECTION && isChildFromParameter === 'components')
      ) {
        throw new TagError('Text displays must be a parent component or inside a container or section');
      }
      return {
        type: MessageComponentTypes.TEXT_DISPLAY,
        content: String(data.content ?? '').slice(0, 4000),
      };
    }
    case MessageComponentTypes.THUMBNAIL: {
      if (isChildFrom !== MessageComponentTypes.SECTION || isChildFromParameter !== 'accessory') {
        throw new TagError('Thumbnails must only be in section accessories');
      }
      if (!data.media || typeof data.media !== 'object' || typeof data.media.url !== 'string' || !data.media.url) {
        throw new TagError('Thumbnails must contain a media object with url');
      }
      return {
        type: MessageComponentTypes.THUMBNAIL,
        media: {url: data.media.url},
        ...(data.description !== undefined ? {description: String(data.description).slice(0, 1024)} : {}),
        ...(data.spoiler !== undefined ? {spoiler: Boolean(data.spoiler)} : {}),
      };
    }
    default:
      throw new TagError('TagScript does not support this kind of component');
  }
}

export function countNestedComponents(components: Array<SandboxComponent>): number {
  let count = 0;
  for (const component of components) {
    count++;
    if (Array.isArray(component.components)) {
      count += countNestedComponents(component.components);
    }
    if (component.accessory) {
      count += countNestedComponents([component.accessory]);
    }
  }
  return count;
}
