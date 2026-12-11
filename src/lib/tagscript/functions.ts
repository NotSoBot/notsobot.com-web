import { SHORT_SITE_URLS, SiteIds } from '../../sites';
import {
  bigIntGenerateBetween,
  countNestedComponents,
  escapeMarkdown,
  formatCodeblock,
  formatCodestring,
  fuzzyOneOf,
  NEWLINE_SENTINEL,
  parseComponentFromData,
  parseEmbedFromData,
  parseMarkupTimestampStyle,
  PRIVATE_VARIABLE_PREFIX,
  PrivateVariables,
  randomUUIDv7,
  REGEX_NEWLINE_SENTINEL,
  snowflakeTimestamp,
  split,
  TagError,
  TagExitError,
  TagSymbols,
  TagTimeoutError,
  traverseJSON,
} from './helpers';
import { compareDecimals, evaluateMath, toPlainDecimal } from './math';
import type {
  SandboxComponent,
  SandboxContext,
  SandboxEmbed,
  SandboxFile,
  SandboxLimits,
  SandboxMocks,
  SandboxNotice,
  SandboxPage,
  SandboxResultComponents,
  SandboxStorage,
  StorageScope,
  TraceStatus,
} from './types';

export interface SandboxRuntimeState {
  text: string,
  embeds: Array<SandboxEmbed>,
  components: SandboxResultComponents | null,
  pages: Array<SandboxPage>,
  files: Array<SandboxFile>,
  variables: Record<string, any>,
  storage: SandboxStorage,
  context: SandboxContext,
  mocks: SandboxMocks,
  limits: SandboxLimits,
  deadline: number,
  rawScript: string,
  unescapesText: boolean,
  isFirstParse: boolean,
  networkRequests: number,
  notices: Array<SandboxNotice>,
  seenNotices: Set<string>,
}

export interface ParseDelegate {
  parseSub: (value: string, state: SandboxRuntimeState) => Promise<string>,
  parseUntrusted: (value: string, state: SandboxRuntimeState) => Promise<string>,
}

export interface FunctionOutcome {
  handled: boolean,
  status?: TraceStatus,
  note?: string,
}

export const RAW_ARGUMENT_NAMES = new Set<string>([
  'ignore',
  'note',
  'componentjson',
  'componentsontimeout',
  'evalsilent',
  'and',
  'foreach',
  'get',
  'getchannel',
  'getglobal',
  'getserver',
  'getuser',
  'if',
  'iferror',
  'includes',
  'or',
  'set',
  'setchannel',
  'setfilename',
  'setglobal',
  'setserver',
  'setuser',
  'choose',
  'indexof',
  'substring',
]);

const CODE_LANGUAGES = new Set<string>([
  'py', 'python', 'python3',
  'js', 'javascript', 'node', 'nodejs',
  'bun',
  'lua',
  'ts', 'typescript',
  'sh', 'bash',
]);

const BOT_ONLY_DEFAULT_SIMULATED: Record<string, (arg: string, state: SandboxRuntimeState) => string> = {
  request: () => JSON.stringify({status: 200, ok: true, body: {sandbox: true, message: 'Mocked HTTP response'}}),
  download: () => '[sandbox: fetched text content]',
  text: () => '[sandbox: fetched text content]',
  downloadfromhtml: () => '[sandbox: extracted HTML text]',
  textfromhtml: () => '[sandbox: extracted HTML text]',
  ai: (arg) => `[sandbox AI reply to "${arg.slice(0, 48)}"]`,
  imagine: () => 'https://cdn.discordapp.com/embed/avatars/0.png',
  imagineurl: () => 'https://cdn.discordapp.com/embed/avatars/0.png',
  edit: () => 'https://cdn.discordapp.com/embed/avatars/0.png',
  editurl: () => 'https://cdn.discordapp.com/embed/avatars/0.png',
  mediascript: () => '',
  mscript: () => '',
  imagescript: () => '',
  iscript: () => '',
  mediascripturl: (_arg, state) => state.context.mediaUrl,
  mscripturl: (_arg, state) => state.context.mediaUrl,
  imagescripturl: (_arg, state) => state.context.mediaUrl,
  iscripturl: (_arg, state) => state.context.mediaUrl,
  mediascriptmaybeurl: (_arg, state) => state.context.mediaUrl,
  mscriptmaybeurl: (_arg, state) => state.context.mediaUrl,
  imagescriptmaybeurl: (_arg, state) => state.context.mediaUrl,
  iscriptmaybeurl: (_arg, state) => state.context.mediaUrl,
  ocr: () => '[sandbox: detected text from image]',
  identify: () => 'a stylized digital avatar icon',
  interrogate: () => 'a stylized digital avatar icon',
  transcribe: () => '[sandbox: transcribed audio text]',
  translate: (arg) => arg.split('|')[0]?.trim() ?? '',
  'search.web': (arg) => `https://notsobot.com/?q=${encodeURIComponent(arg.trim())}`,
  's.web': (arg) => `https://notsobot.com/?q=${encodeURIComponent(arg.trim())}`,
  'search.images': (_arg, state) => state.context.mediaUrl,
  's.images': (_arg, state) => state.context.mediaUrl,
  'search.google.images': (_arg, state) => state.context.mediaUrl,
  'search.g.images': (_arg, state) => state.context.mediaUrl,
  's.google.images': (_arg, state) => state.context.mediaUrl,
  's.g.images': (_arg, state) => state.context.mediaUrl,
  'search.duckduckgo.images': (_arg, state) => state.context.mediaUrl,
  'search.ddg.images': (_arg, state) => state.context.mediaUrl,
  's.duckduckgo.images': (_arg, state) => state.context.mediaUrl,
  's.ddg.images': (_arg, state) => state.context.mediaUrl,
  'search.youtube': () => 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  'search.yt': () => 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  's.youtube': () => 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  's.yt': () => 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
};

function recordNotice(state: SandboxRuntimeState, fn: string, reason: 'bot-only' | 'mocked', message: string): void {
  const key = `${reason}:${fn}`;
  if (state.seenNotices.has(key)) {
    return;
  }
  state.seenNotices.add(key);
  state.notices.push({fn, reason, message});
}

function withRealNewlines(value: string): string {
  return value.replace(REGEX_NEWLINE_SENTINEL, '\n');
}

function appendText(state: SandboxRuntimeState, chunk: string): void {
  if (state.limits.maxTextLength < state.text.length + chunk.length) {
    throw new TagError(`Tag output exceeded max length of ${state.limits.maxTextLength.toLocaleString()} characters`);
  }
  state.text += chunk;
}

function checkTotalComponents(state: SandboxRuntimeState, extra: Array<SandboxComponent> = []): void {
  const list = [...(state.components?.components ?? []), ...extra];
  if (40 < countNestedComponents(list)) {
    throw new TagError('Components surpassed max total component count of 40');
  }
}

function runRegexSafe(regexSource: string, flags: string, fn: (re: RegExp) => any): any {
  if (512 < regexSource.length) {
    throw new TagError('Regex pattern is too long');
  }
  const re = new RegExp(regexSource, flags);
  return fn(re);
}

const REGEX_SPECIAL_CHARACTERS = /[\\^$.*+?()[\]{}|]/;

function isLiteralReplace(regex: string, replaceWith: string): boolean {
  return (
    Boolean(regex) &&
    !REGEX_SPECIAL_CHARACTERS.test(regex) &&
    regex.toLowerCase() === regex.toUpperCase() &&
    !replaceWith.includes('$')
  );
}

function getStorageBucket(state: SandboxRuntimeState, scope: StorageScope): Record<string, string> {
  return state.storage[scope];
}

function readStorage(state: SandboxRuntimeState, scope: StorageScope, key: string): string | undefined {
  if (state.limits.maxStorageKeyLength < key.length) {
    throw new TagError(`Storage variable name cannot be more than ${state.limits.maxStorageKeyLength} characters`);
  }
  state.networkRequests++;
  const bucket = getStorageBucket(state, scope);
  return (Object.prototype.hasOwnProperty.call(bucket, key)) ? bucket[key] : undefined;
}

function writeStorage(state: SandboxRuntimeState, scope: StorageScope, key: string, value: string): void {
  if (state.limits.maxStorageKeyLength < key.length) {
    throw new TagError(`Storage variable name cannot be more than ${state.limits.maxStorageKeyLength} characters`);
  }
  if (state.limits.maxStorageValueLength < value.length) {
    throw new TagError(`Storage variable value cannot be more than ${state.limits.maxStorageValueLength} characters`);
  }
  state.networkRequests++;
  const bucket = getStorageBucket(state, scope);
  const realValue = withRealNewlines(value);
  if (!realValue) {
    delete bucket[key];
    return;
  }
  if (!(Object.prototype.hasOwnProperty.call(bucket, key)) && state.limits.maxStorageKeys <= Object.keys(bucket).length) {
    throw new TagError(`Storage scope "${scope}" reached max of ${state.limits.maxStorageKeys} variables`);
  }
  bucket[key] = realValue;
}

function deleteStorage(state: SandboxRuntimeState, scope: StorageScope, key: string): void {
  if (state.limits.maxStorageKeyLength < key.length) {
    throw new TagError(`Storage variable name cannot be more than ${state.limits.maxStorageKeyLength} characters`);
  }
  state.networkRequests++;
  delete getStorageBucket(state, scope)[key];
}

function insertRepeated(state: SandboxRuntimeState, arg: string, char: string): boolean {
  if (!arg) {
    appendText(state, char);
    return true;
  }
  const amount = parseInt(arg, 10);
  if (Number.isNaN(amount)) {
    return false;
  }
  if (amount <= 0 || state.limits.maxVariableLength < amount) {
    throw new TagError(`Cannot repeat character less than 1 or more than ${state.limits.maxVariableLength} times`);
  }
  appendText(state, char.repeat(amount));
  return true;
}

function userJsonObject(ctx: SandboxContext) {
  return {
    id: ctx.user.id,
    username: ctx.user.username,
    discriminator: ctx.user.discriminator,
    avatar: null,
    avatar_url: ctx.user.avatarUrl,
    bot: ctx.user.bot,
  };
}

function memberJsonObject(ctx: SandboxContext) {
  return {
    user: userJsonObject(ctx),
    nick: (ctx.user.nick !== ctx.user.username) ? ctx.user.nick : null,
    roles: [ctx.roleId],
    joined_at: new Date(Date.now() - 86400_000 * 30).toISOString(),
  };
}

function channelJsonObject(ctx: SandboxContext) {
  return {
    id: ctx.channel.id,
    name: ctx.channel.name,
    type: (ctx.server.isDm) ? 1 : 0,
    guild_id: (ctx.server.isDm) ? null : ctx.server.id,
    nsfw: ctx.channel.nsfw,
  };
}

function guildJsonObject(ctx: SandboxContext) {
  if (ctx.server.isDm) {
    return null;
  }
  return {
    id: ctx.server.id,
    name: ctx.server.name,
    member_count: ctx.server.memberCount,
  };
}

function messageJsonObject(ctx: SandboxContext) {
  return {
    id: ctx.message.id,
    channel_id: ctx.channel.id,
    guild_id: (ctx.server.isDm) ? null : ctx.server.id,
    content: ctx.message.content,
    author: userJsonObject(ctx),
  };
}

function replyMessageJsonObject(ctx: SandboxContext) {
  if (!ctx.message.replyContent) {
    return null;
  }
  return {
    id: '1299999999999999999',
    channel_id: ctx.channel.id,
    content: ctx.message.replyContent,
    author: {
      id: ctx.message.replyUserId,
      username: 'reply-user',
      discriminator: '0',
    },
  };
}

function checkMockOrSimulated(
  name: string,
  arg: string,
  state: SandboxRuntimeState,
): FunctionOutcome | null {
  // Exact match in user mocks (also check stripped prefix for code blocks or aliases)
  if (Object.prototype.hasOwnProperty.call(state.mocks, name)) {
    const val = state.mocks[name];
    appendText(state, val);
    recordNotice(state, name, 'mocked', `Using custom mock output for {${name}}.`);
    return {handled: true, status: 'mocked', note: 'Custom mock'};
  }

  const isBotOnly = (
    name in BOT_ONLY_DEFAULT_SIMULATED ||
    CODE_LANGUAGES.has(name) ||
    name.startsWith('api.') ||
    name.startsWith('music.') ||
    name.startsWith('ai.') ||
    name.startsWith('settings.set.') ||
    name === 'tag' ||
    name === 'tag.create' ||
    name === 'tag.edit' ||
    name === 'tag.delete'
  );

  if (!isBotOnly) {
    return null;
  }

  let simulated: string;
  if (name in BOT_ONLY_DEFAULT_SIMULATED) {
    simulated = BOT_ONLY_DEFAULT_SIMULATED[name](arg, state);
  } else if (CODE_LANGUAGES.has(name)) {
    simulated = `[sandbox: ${name} code execution runs on NotSoBot]`;
  } else if (name.startsWith('api.')) {
    simulated = JSON.stringify({sandbox: true, fn: name, ok: true});
  } else if (name.startsWith('settings.set.')) {
    simulated = 'false';
  } else {
    simulated = `[sandbox: {${name}} runs on NotSoBot]`;
  }

  appendText(state, simulated);
  recordNotice(
    state,
    name,
    'bot-only',
    `{${name}} only executes on the live bot — returning a simulated value (customize in Mocks).`,
  );
  return {handled: true, status: 'simulated', note: 'Simulated in browser'};
}

export async function executeTagFunction(
  name: string,
  arg: string,
  state: SandboxRuntimeState,
  delegate: ParseDelegate,
): Promise<FunctionOutcome> {
  // User-defined mock overrides take precedence for bot-only or explicitly mocked functions
  if (Object.prototype.hasOwnProperty.call(state.mocks, name)) {
    const val = state.mocks[name];
    appendText(state, val);
    recordNotice(state, name, 'mocked', `Using custom mock output for {${name}}.`);
    return {handled: true, status: 'mocked', note: 'Custom mock'};
  }

  switch (name) {
    // ---- Escaping & comments ----
    case 'ignore': {
      appendText(state, arg);
      return {handled: true};
    }
    case 'note': {
      return {handled: true};
    }
    case 'bracketleft':
      return {handled: insertRepeated(state, arg, TagSymbols.BRACKET_LEFT)};
    case 'bracketright':
      return {handled: insertRepeated(state, arg, TagSymbols.BRACKET_RIGHT)};
    case 'newline':
      return {handled: insertRepeated(state, arg, NEWLINE_SENTINEL)};
    case 'splitterargument':
      return {handled: insertRepeated(state, arg, TagSymbols.SPLITTER_ARGUMENT)};
    case 'splitterfunction':
      return {handled: insertRepeated(state, arg, TagSymbols.SPLITTER_FUNCTION)};

    // ---- Arguments ----
    case 'arg':
    case 'argsafe': {
      let index = parseInt(arg || '0', 10);
      if (Number.isNaN(index)) {
        return {handled: false};
      }
      const args: Array<string> = state.variables[PrivateVariables.ARGS] ?? [];
      if (index < 0) {
        index = args.length + index;
      }
      if (index in args) {
        const val = (name === 'argsafe') ? args[index].replace(/(?<!\\)\|/g, '\\|') : args[index];
        appendText(state, val);
      }
      return {handled: true};
    }
    case 'args':
    case 'argssafe': {
      const safe = name === 'argssafe';
      if (arg) {
        const args: Array<string> = state.variables[PrivateVariables.ARGS] ?? [];
        const [ startStr, stopStr ] = split(arg, 2);
        let index = parseInt(startStr || '0', 10);
        if (Number.isNaN(index)) {
          return {handled: false};
        }
        if (index < 0) {
          index = args.length + index;
        }
        let stop = parseInt(stopStr || String(args.length), 10);
        if (Number.isNaN(stop)) {
          return {handled: false};
        }
        if (stop < 0) {
          stop = args.length + stop;
        }
        const joined = args.slice(index, stop).join(' ');
        appendText(state, safe ? joined.replace(/(?<!\\)\|/g, '\\|') : joined);
      } else {
        const raw = String(state.variables[PrivateVariables.ARGS_STRING] ?? '');
        appendText(state, safe ? raw.replace(/(?<!\\)\|/g, '\\|') : raw);
      }
      return {handled: true};
    }
    case 'argslen': {
      const args: Array<string> = state.variables[PrivateVariables.ARGS] ?? [];
      appendText(state, String(args.length));
      return {handled: true};
    }

    // ---- Runtime variables ----
    case 'set': {
      if (!arg.includes(TagSymbols.SPLITTER_ARGUMENT)) {
        return {handled: false};
      }
      const [ rawKey, rawValue ] = split(arg, 2);
      const key = (await delegate.parseSub(rawKey, state)).trim();
      if (key.startsWith(PRIVATE_VARIABLE_PREFIX)) {
        throw new TagError(`Cannot set private variable starting with "${PRIVATE_VARIABLE_PREFIX}"`);
      }
      if (state.limits.maxVariableKeyLength < key.length) {
        throw new TagError(`Variable name cannot be more than ${state.limits.maxVariableKeyLength} characters`);
      }
      if (!(key in state.variables)) {
        const userVarCount = Object.keys(state.variables).filter((k) => !k.startsWith(PRIVATE_VARIABLE_PREFIX)).length;
        if (state.limits.maxVariables <= userVarCount) {
          throw new TagError(`Reached max variable amount (${state.limits.maxVariables})`);
        }
      }
      const value = await delegate.parseSub(rawValue, state);
      state.variables[key] = value.slice(0, state.limits.maxVariableLength).trim();
      return {handled: true};
    }
    case 'get': {
      const [ rawKey, defaultValue ] = split(arg, 2);
      if (rawKey === undefined) {
        return {handled: false};
      }
      const key = (await delegate.parseSub(rawKey, state)).trim();
      if (state.limits.maxVariableKeyLength < key.length) {
        throw new TagError(`Variable name cannot be more than ${state.limits.maxVariableKeyLength} characters`);
      }
      if (key === PrivateVariables.FILES) {
        appendText(state, JSON.stringify(state.files.map((f) => ({description: f.description, filename: f.filename}))));
      } else if (key.includes('[') && key.endsWith(']')) {
        // support `{get:__componentValues[0]}` or `{get:__args[0]}` convenience in sandbox
        const bracketIdx = key.indexOf('[');
        const base = key.slice(0, bracketIdx);
        const prop = key.slice(bracketIdx + 1, -1);
        if (base in state.variables) {
          const val = state.variables[base]?.[prop];
          if (val !== undefined) {
            appendText(state, (typeof val === 'object') ? JSON.stringify(val) : String(val));
          } else if (defaultValue !== undefined) {
            appendText(state, await delegate.parseSub(defaultValue, state));
          }
        } else if (defaultValue !== undefined) {
          appendText(state, await delegate.parseSub(defaultValue, state));
        }
      } else if (key in state.variables) {
        const val = state.variables[key];
        appendText(state, (typeof val === 'object') ? JSON.stringify(val) : String(val));
      } else if (defaultValue) {
        appendText(state, await delegate.parseSub(defaultValue, state));
      }
      return {handled: true};
    }
    case 'delete': {
      const key = arg.trim();
      if (key.startsWith(PRIVATE_VARIABLE_PREFIX)) {
        throw new TagError(`Cannot delete private variable starting with "${PRIVATE_VARIABLE_PREFIX}"`);
      }
      if (state.limits.maxVariableKeyLength < key.length) {
        throw new TagError(`Variable name cannot be more than ${state.limits.maxVariableKeyLength} characters`);
      }
      delete state.variables[key];
      return {handled: true};
    }
    case 'variables': {
      appendText(state, JSON.stringify(state.variables));
      return {handled: true};
    }

    // ---- Persistent storage (4 scopes) ----
    case 'setuser':
    case 'setchannel':
    case 'setserver':
    case 'setglobal': {
      if (!arg.includes(TagSymbols.SPLITTER_ARGUMENT)) {
        return {handled: false};
      }
      const scope: StorageScope = (
        name === 'setuser' ? 'user' :
        name === 'setchannel' ? 'channel' :
        name === 'setserver' ? 'server' : 'global'
      );
      const [ rawKey, rawValue ] = split(arg, 2);
      const key = (await delegate.parseSub(rawKey, state)).trim();
      const val = await delegate.parseSub(rawValue, state);
      writeStorage(state, scope, key, val);
      return {handled: true};
    }
    case 'getuser':
    case 'getchannel':
    case 'getserver':
    case 'getglobal': {
      const [ rawKey, defaultValue ] = split(arg, 2);
      if (rawKey === undefined) {
        return {handled: false};
      }
      const scope: StorageScope = (
        name === 'getuser' ? 'user' :
        name === 'getchannel' ? 'channel' :
        name === 'getserver' ? 'server' : 'global'
      );
      const key = (await delegate.parseSub(rawKey, state)).trim();
      const found = readStorage(state, scope, key);
      if (found !== undefined) {
        appendText(state, found);
      } else if (defaultValue) {
        appendText(state, await delegate.parseSub(defaultValue, state));
      }
      return {handled: true};
    }
    case 'deleteuser':
    case 'deletechannel':
    case 'deleteserver': {
      const scope: StorageScope = (name === 'deleteuser') ? 'user' : (name === 'deletechannel') ? 'channel' : 'server';
      deleteStorage(state, scope, arg.trim());
      return {handled: true};
    }
    case 'variablesuser':
      appendText(state, JSON.stringify(state.storage.user));
      return {handled: true};
    case 'variableschannel':
      appendText(state, JSON.stringify(state.storage.channel));
      return {handled: true};
    case 'variablesserver':
      appendText(state, JSON.stringify(state.storage.server));
      return {handled: true};
    case 'variablesglobal':
      appendText(state, JSON.stringify(state.storage.global));
      return {handled: true};

    // ---- File names ----
    case 'getfilename': {
      const trimmed = arg.trim();
      if (!trimmed) {
        return {handled: false};
      }
      const fileId = parseInt(trimmed, 10) - 1;
      if (Number.isNaN(fileId)) {
        return {handled: false};
      }
      if (!(fileId in state.files)) {
        throw new TagError(`File #${fileId + 1} does not exist`);
      }
      appendText(state, state.files[fileId].filename);
      return {handled: true};
    }
    case 'setfilename': {
      if (!arg.includes(TagSymbols.SPLITTER_ARGUMENT)) {
        return {handled: false};
      }
      const [ rawKey, rawValue, rawExtension ] = split(arg, 3);
      const key = await delegate.parseSub(rawKey, state);
      const fileId = parseInt(key, 10) - 1;
      if (Number.isNaN(fileId) || rawValue === undefined) {
        return {handled: false};
      }
      if (!(fileId in state.files)) {
        throw new TagError(`File #${fileId + 1} does not exist`);
      }
      const file = state.files[fileId];
      const parts = file.filename.split('.');
      const oldExt = (1 < parts.length) ? parts.pop()! : '';
      const oldName = parts.join('.');
      const nextName = (await delegate.parseSub(rawValue, state)) || oldName;
      const nextExt = (rawExtension === undefined) ? oldExt : await delegate.parseSub(rawExtension, state);
      file.filename = [nextName, nextExt].filter(Boolean).join('.');
      return {handled: true};
    }

    // ---- Logic & Control flow ----
    case 'and': {
      if (!arg.includes(TagSymbols.SPLITTER_ARGUMENT)) {
        return {handled: false};
      }
      const parts = split(arg);
      for (let i = 0; i < parts.length; i++) {
        const out = await delegate.parseSub(parts[i], state);
        if (!out) {
          break;
        }
        if (i === parts.length - 1) {
          appendText(state, out);
        }
      }
      return {handled: true};
    }
    case 'or': {
      const parts = split(arg);
      for (const part of parts) {
        const out = await delegate.parseSub(part, state);
        if (out) {
          appendText(state, out);
          return {handled: true};
        }
      }
      return {handled: true};
    }
    case 'includes': {
      if (!arg.includes(TagSymbols.SPLITTER_ARGUMENT)) {
        return {handled: false};
      }
      const values = split(arg);
      const needle = await delegate.parseSub(values[0]!, state);
      for (let i = 1; i < values.length; i++) {
        const candidate = await delegate.parseSub(values[i], state);
        if (needle === candidate) {
          appendText(state, 'true');
          return {handled: true};
        }
      }
      appendText(state, 'false');
      return {handled: true};
    }
    case 'if': {
      if (!arg.includes(TagSymbols.SPLITTER_ARGUMENT)) {
        return {handled: false};
      }
      const [ v1, cmp, v2, c1, c2, c3 ] = split(arg, 6);
      if (v1 === undefined || cmp === undefined || v2 === undefined || (c1 === undefined && c2 === undefined && c3 === undefined)) {
        return {handled: false};
      }
      let thenClause = '';
      let elseClause = '';
      let finallyClause = '';
      for (const clause of [c1, c2, c3]) {
        if (!clause) {
          continue;
        }
        if (clause.startsWith('then:')) {
          if (thenClause) {
            throw new TagError('`{if}` statement must have only one `then:` branch');
          }
          thenClause = clause;
        } else if (clause.startsWith('else:')) {
          if (elseClause) {
            throw new TagError('`{if}` statement must have only one `else:` branch');
          }
          elseClause = clause;
        } else if (clause.startsWith('finally:')) {
          if (finallyClause) {
            throw new TagError('`{if}` statement must have only one `finally:` branch');
          }
          finallyClause = clause;
        } else {
          return {handled: false};
        }
      }
      if (!['=', '!=', '>', '>=', '<', '<=', '?', '~'].includes(cmp)) {
        return {handled: false};
      }
      const left = await delegate.parseSub(v1, state);
      const right = await delegate.parseSub(v2, state);
      let matched = false;
      switch (cmp) {
        case '=': matched = left === right; break;
        case '!=': matched = left !== right; break;
        case '?': {
          try {
            matched = runRegexSafe(right, 'i', (re) => re.test(left));
          } catch {
            throw new TagError('Regex matching errored or timed out');
          }
          break;
        }
        default: {
          const d1 = toPlainDecimal(left);
          const d2 = toPlainDecimal(right);
          if (d1 === null || d2 === null) {
            matched = (cmp === '~') ? left.toLowerCase() === right.toLowerCase() : false;
          } else {
            const diff = compareDecimals(d1, d2);
            if (cmp === '>') matched = 0 < diff;
            else if (cmp === '>=') matched = 0 <= diff;
            else if (cmp === '<') matched = diff < 0;
            else if (cmp === '<=') matched = diff <= 0;
            else if (cmp === '~') matched = diff === 0;
          }
          break;
        }
      }
      const branch = matched ? thenClause.slice(5) : (elseClause || '').slice(5);
      if (branch) {
        appendText(state, await delegate.parseSub(branch, state));
      }
      if (finallyClause) {
        appendText(state, await delegate.parseSub(finallyClause.slice(8), state));
      }
      return {handled: true};
    }
    case 'foreach': {
      if (!arg.includes(TagSymbols.SPLITTER_ARGUMENT)) {
        return {handled: false};
      }
      const [ rawList, code ] = split(arg, 2);
      if (!rawList || !code) {
        return {handled: true};
      }
      const evaluated = await delegate.parseSub(rawList, state);
      let entries: Array<[string, any]> = [];
      if (Number.isNaN(parseInt(evaluated, 10))) {
        try {
          let obj = JSON.parse(evaluated);
          if (typeof obj === 'string') {
            obj = obj.split(/\s+/).filter(Boolean);
          }
          if (obj && typeof obj === 'object') {
            entries = Array.isArray(obj)
              ? obj.map((v, i) => [String(i), v])
              : Object.keys(obj).map((k) => [String(k), obj[k]]);
          } else {
            return {handled: true};
          }
        } catch {
          return {handled: true};
        }
      } else {
        const count = parseInt(evaluated, 10);
        if (200 < count) {
          throw new TagError('Cannot have a foreach loop with more than 200 items');
        }
        if (count <= 0) {
          return {handled: true};
        }
        entries = Array.from({length: count}, (_, i) => [String(i), i]);
      }

      if (!entries.length) {
        return {handled: true};
      }
      if (200 < entries.length) {
        throw new TagError('Cannot have a foreach loop with more than 200 items');
      }

      const prevIdx = state.variables[PrivateVariables.ID_X];
      const prevVal = state.variables[PrivateVariables.VALUE_X];
      try {
        for (const [k, v] of entries) {
          let chunk = '';
          if (code.includes(TagSymbols.BRACKET_LEFT)) {
            state.variables[PrivateVariables.ID_X] = String(k);
            state.variables[PrivateVariables.VALUE_X] = (v && typeof v === 'object') ? JSON.stringify(v) : String(v);
            chunk = await delegate.parseSub(code, state);
          } else {
            chunk = code;
          }
          appendText(state, chunk);
        }
      } finally {
        if (prevIdx === undefined) {
          delete state.variables[PrivateVariables.ID_X];
        } else {
          state.variables[PrivateVariables.ID_X] = prevIdx;
        }
        if (prevVal === undefined) {
          delete state.variables[PrivateVariables.VALUE_X];
        } else {
          state.variables[PrivateVariables.VALUE_X] = prevVal;
        }
      }
      return {handled: true};
    }
    case 'iferror': {
      const branches = split(arg);
      const prevErr = state.variables[PrivateVariables.ERROR];
      try {
        for (const branch of branches) {
          try {
            appendText(state, await delegate.parseSub(branch, state));
            return {handled: true};
          } catch (err) {
            if (err instanceof TagExitError || err instanceof TagTimeoutError) {
              throw err;
            }
            state.variables[PrivateVariables.ERROR] = String(err instanceof Error ? err.message : err).slice(0, state.limits.maxVariableLength);
          }
        }
      } finally {
        if (prevErr === undefined) {
          delete state.variables[PrivateVariables.ERROR];
        } else {
          state.variables[PrivateVariables.ERROR] = prevErr;
        }
      }
      return {handled: true};
    }
    case 'eval': {
      appendText(state, await delegate.parseUntrusted(arg, state));
      return {handled: true};
    }
    case 'evalsilent': {
      try {
        appendText(state, await delegate.parseUntrusted(arg, state));
      } catch (err) {
        if (err instanceof TagExitError || err instanceof TagTimeoutError) {
          throw err;
        }
      }
      return {handled: true};
    }
    case 'exit':
      throw new TagExitError(arg, false);
    case 'exitsilent':
      throw new TagExitError(arg, true);
    case 'error':
      throw new TagError(arg.trim());
    case 'isfromai':
      appendText(state, String(Boolean(state.variables[PrivateVariables.IS_FROM_AI])));
      return {handled: true};
    case 'isfromcomponent':
      appendText(state, String(Boolean(state.variables[PrivateVariables.IS_FROM_COMPONENT])));
      return {handled: true};
    case 'ismaintag':
      appendText(state, String(!state.variables[PrivateVariables.PARENT_TAG_ID]));
      return {handled: true};
    case 'isdm':
      appendText(state, state.context.server.isDm ? 'true' : 'false');
      return {handled: true};
    case 'notsospace.user.id':
      appendText(state, state.context.notsoUserId);
      return {handled: true};
    case 'notsospace.community.id':
      appendText(state, state.context.server.isDm ? '' : state.context.notsoCommunityId);
      return {handled: true};
    case 'notsospace.user.name':
      appendText(state, state.context.notsoUserName);
      return {handled: true};
    case 'notsospace.user.handle':
      appendText(state, state.context.user.bot || state.context.notsoProfileHidden ? '' : state.context.notsoUserHandle);
      return {handled: true};
    case 'notsospace.user.url': {
      const {notsoUserHandle, notsoUserId, notsoProfileHidden} = state.context;
      const path = notsoUserHandle ? `/@${notsoUserHandle}` : `/u/${notsoUserId}`;
      appendText(state, notsoProfileHidden || state.context.user.bot ? '' : SHORT_SITE_URLS[SiteIds.SPACE] + path);
      return {handled: true};
    }
    case 'notsospace.community.name':
      appendText(state, state.context.server.isDm ? '' : state.context.notsoCommunityName);
      return {handled: true};
    case 'notsospace.community.url':
      if (!state.context.server.isDm && state.context.notsoCommunityPublic) {
        appendText(state, `${SHORT_SITE_URLS[SiteIds.SPACE]}/s/${state.context.notsoCommunityId}`);
      }
      return {handled: true};
    case 'platform':
      appendText(state, state.context.platform ?? 'discord');
      return {handled: true};
    case 'type': {
      if (!arg.includes(TagSymbols.SPLITTER_ARGUMENT)) {
        return {handled: false};
      }
      const [ typeName, text, def ] = split(arg, 3);
      if (!typeName) {
        return {handled: false};
      }
      const kind = typeName.toLowerCase();
      if (kind === 'float') {
        let val = parseFloat(text);
        if (Number.isNaN(val)) {
          if (!def) {
            return {handled: true};
          }
          val = parseFloat(def);
        }
        if (Number.isNaN(val)) {
          return {handled: false};
        }
        appendText(state, String(val));
        return {handled: true};
      }
      if (kind === 'number') {
        let val = parseInt(text, 10);
        if (Number.isNaN(val)) {
          if (!def) {
            return {handled: true};
          }
          val = parseInt(def, 10);
        }
        if (Number.isNaN(val)) {
          return {handled: false};
        }
        appendText(state, String(val));
        return {handled: true};
      }
      return {handled: false};
    }
    case 'settings': {
      const parts = split(arg);
      if (parts.length !== 2) {
        return {handled: false};
      }
      const key = parts[0].trim().toUpperCase();
      const value = parts[1].trim();
      const settings = state.variables[PrivateVariables.SETTINGS] ?? (state.variables[PrivateVariables.SETTINGS] = {});
      if (value) {
        settings[key] = value;
      } else {
        delete settings[key];
      }
      return {handled: true};
    }

    // ---- Math ----
    case 'math': {
      try {
        appendText(state, evaluateMath(arg));
      } catch (err) {
        throw new TagError(`Math equation errored out: ${err instanceof Error ? err.message : String(err)}`);
      }
      return {handled: true};
    }
    case 'abs': {
      const v = parseFloat(arg);
      if (Number.isNaN(v)) return {handled: false};
      appendText(state, String(Math.abs(v)));
      return {handled: true};
    }
    case 'cos': {
      const v = parseFloat(arg);
      if (Number.isNaN(v)) return {handled: false};
      appendText(state, String(Math.cos(v)));
      return {handled: true};
    }
    case 'sin': {
      const v = parseFloat(arg);
      if (Number.isNaN(v)) return {handled: false};
      appendText(state, String(Math.sin(v)));
      return {handled: true};
    }
    case 'tan': {
      const v = parseFloat(arg);
      if (Number.isNaN(v)) return {handled: false};
      appendText(state, String(Math.tan(v)));
      return {handled: true};
    }
    case 'pi':
      appendText(state, String(Math.PI));
      return {handled: true};
    case 'e':
      appendText(state, String(Math.E));
      return {handled: true};
    case 'max':
    case 'min': {
      if (!arg) {
        return {handled: false};
      }
      const nums = split(arg).map(toPlainDecimal);
      if (nums.some((x) => x === null)) {
        return {handled: false};
      }
      const picked = (nums as Array<string>).reduce((a, b) => {
        const diff = compareDecimals(b, a);
        return (name === 'max') ? (diff > 0 ? b : a) : (diff < 0 ? b : a);
      });
      appendText(state, picked);
      return {handled: true};
    }

    // ---- Strings ----
    case 'upper':
      appendText(state, arg.toUpperCase());
      return {handled: true};
    case 'lower':
      appendText(state, arg.toLowerCase());
      return {handled: true};
    case 'len':
    case 'length':
      appendText(state, String(arg.length));
      return {handled: true};
    case 'reverse':
      appendText(state, Array.from(arg).reverse().join(''));
      return {handled: true};
    case 'jsonify':
      appendText(state, JSON.stringify(arg));
      return {handled: true};
    case 'url':
    case 'urlencode':
      appendText(state, encodeURIComponent(arg));
      return {handled: true};
    case 'repeat': {
      if (!arg.includes(TagSymbols.SPLITTER_ARGUMENT)) {
        return {handled: false};
      }
      const [ amountText, ...rest ] = split(arg);
      const amount = parseInt(amountText.trim(), 10);
      if (Number.isNaN(amount) || amount < 0) {
        return {handled: false};
      }
      const body = rest.join(TagSymbols.SPLITTER_ARGUMENT).trim();
      if (state.limits.maxTextLength < state.text.length + body.length * amount) {
        throw new TagError(`Tag output exceeded max length of ${state.limits.maxTextLength.toLocaleString()} characters`);
      }
      appendText(state, body.repeat(amount));
      return {handled: true};
    }
    case 'replace':
    case 'replaceregex': {
      if (!arg.includes(TagSymbols.SPLITTER_ARGUMENT)) {
        return {handled: false};
      }
      const [ rawRegex, part1, ...part2s ] = split(arg);
      if (rawRegex === undefined || part1 === undefined || !part2s.length) {
        return {handled: false};
      }
      const part2 = part2s.join(TagSymbols.SPLITTER_ARGUMENT);
      let replaceWith = '';
      let source = '';
      if (part1.startsWith('with:')) {
        replaceWith = part1.slice(5);
        source = part2;
      } else if (part2.startsWith('with:')) {
        replaceWith = part2.slice(5);
        source = part1;
      } else {
        replaceWith = part1;
        source = part2;
      }
      if (source.startsWith('in:')) {
        source = source.slice(3);
      }
      const regex = rawRegex.trim();
      if (isLiteralReplace(regex, replaceWith)) {
        const parts = source.split(regex);
        appendText(state, parts.join(replaceWith));
        return {handled: true};
      }
      try {
        const replaced = runRegexSafe(regex, 'gi', (re) => source.replace(re, replaceWith));
        appendText(state, replaced);
      } catch {
        throw new TagError('Text replacing errored or timed out');
      }
      return {handled: true};
    }
    case 'substring': {
      if (!arg.includes(TagSymbols.SPLITTER_ARGUMENT)) {
        return {handled: false};
      }
      const [ text, startText, endText ] = split(arg, 3);
      if (!text || !startText) {
        return {handled: false};
      }
      const start = parseInt(await delegate.parseSub(startText, state), 10);
      if (Number.isNaN(start)) {
        return {handled: false};
      }
      let end: number | undefined;
      if (endText !== undefined) {
        end = parseInt(await delegate.parseSub(endText, state), 10);
        if (Number.isNaN(end)) {
          return {handled: false};
        }
      }
      const parsedText = await delegate.parseSub(text, state);
      appendText(state, parsedText.substring(start, end));
      return {handled: true};
    }
    case 'indexof': {
      if (!arg.includes(TagSymbols.SPLITTER_ARGUMENT)) {
        return {handled: false};
      }
      const [ needleRaw, textRaw ] = split(arg, 2);
      const needle = await delegate.parseSub(needleRaw, state);
      const text = await delegate.parseSub(textRaw, state);
      appendText(state, String(text.indexOf(needle)));
      return {handled: true};
    }
    case 'oneof': {
      if (!arg) {
        return {handled: false};
      }
      const [ value, ...choices ] = split(arg);
      if (!value || !choices.length) {
        return {handled: true};
      }
      const match = fuzzyOneOf(value, choices);
      if (match !== null) {
        appendText(state, match);
      }
      return {handled: true};
    }

    // ---- Discord Markdown ----
    case 'markupbold':
      appendText(state, `**${arg}**`);
      return {handled: true};
    case 'markupitalics':
      appendText(state, `*${arg}*`);
      return {handled: true};
    case 'markupunderline':
      appendText(state, `__${arg}__`);
      return {handled: true};
    case 'markupstrike':
      appendText(state, `~~${arg}~~`);
      return {handled: true};
    case 'markupspoiler':
      appendText(state, `||${arg}||`);
      return {handled: true};
    case 'markupcodestring':
      appendText(state, formatCodestring(arg));
      return {handled: true};
    case 'code':
    case 'markupcodeblock':
      appendText(state, formatCodeblock(arg));
      return {handled: true};
    case 'markupquote':
      appendText(state, arg.split('\n').map((line) => `> ${line}`).join('\n'));
      return {handled: true};
    case 'markupescape':
      appendText(state, escapeMarkdown(arg));
      return {handled: true};
    case 'markupheaderbig':
      appendText(state, `# ${arg}`);
      return {handled: true};
    case 'markupheadermedium':
      appendText(state, `## ${arg}`);
      return {handled: true};
    case 'markupheadersmall':
      appendText(state, `### ${arg}`);
      return {handled: true};
    case 'markupsubtext':
      appendText(state, `-# ${arg}`);
      return {handled: true};
    case 'markuplistdotted':
      appendText(state, split(arg).map((x) => `- ${x}`).join('\n'));
      return {handled: true};
    case 'markuplistnumbered':
      appendText(state, split(arg).map((x, i) => `${i + 1}. ${x}`).join('\n'));
      return {handled: true};
    case 'markuptime': {
      let format: string | undefined;
      let timestamp = '';
      if (arg.length) {
        format = parseMarkupTimestampStyle(arg);
        if (!format && arg.includes(TagSymbols.SPLITTER_ARGUMENT)) {
          const parts = split(arg);
          const suspected = parts.pop()!;
          format = parseMarkupTimestampStyle(suspected);
          if (!format) {
            parts.push(suspected);
          }
          timestamp = parts.join(TagSymbols.SPLITTER_ARGUMENT).trim();
        } else if (!format) {
          timestamp = arg.trim();
        }
      }
      const date = (!timestamp)
        ? new Date()
        : (/^-?\d+$/.test(timestamp) ? new Date(parseInt(timestamp, 10)) : new Date(timestamp));
      if (Number.isNaN(date.getTime())) {
        return {handled: false};
      }
      const unixSec = Math.floor(date.getTime() / 1000);
      appendText(state, format ? `<t:${unixSec}:${format}>` : `<t:${unixSec}>`);
      return {handled: true};
    }
    case 'markupurl': {
      const [ text, url, comment ] = split(arg, 3);
      appendText(state, comment ? `[${text}](${url} "${comment}")` : `[${text}](${url})`);
      return {handled: true};
    }

    // ---- Randomness ----
    case 'choose': {
      if (!arg) {
        return {handled: false};
      }
      const picked = (arg.includes(TagSymbols.SPLITTER_ARGUMENT))
        ? (() => {
            const choices = split(arg);
            return choices[Math.floor(Math.random() * choices.length)];
          })()
        : arg;
      appendText(state, await delegate.parseSub(picked, state));
      return {handled: true};
    }
    case 'range':
    case 'random':
    case 'rnd': {
      if (!arg) {
        return {handled: false};
      }
      let firstVal = '0';
      let secondVal = '0';
      if (!arg.includes(TagSymbols.SPLITTER_ARGUMENT)) {
        secondVal = arg.split('.').shift()!;
      } else {
        const idx = arg.indexOf(TagSymbols.SPLITTER_ARGUMENT);
        firstVal = arg.slice(0, idx).split('.').shift()!;
        secondVal = arg.slice(idx + 1).split('.').shift()!;
      }
      if (1000 < firstVal.length || 1000 < secondVal.length) {
        return {handled: false};
      }
      try {
        const first = BigInt(firstVal);
        const second = BigInt(secondVal);
        appendText(state, bigIntGenerateBetween(first, second).toString());
        return {handled: true};
      } catch {
        return {handled: false};
      }
    }
    case 'uuid':
      appendText(state, randomUUIDv7());
      return {handled: true};

    // ---- Time ----
    case 'unix': {
      if (arg.trim()) {
        const parsed = /^\d+$/.test(arg.trim()) ? Number(arg.trim()) : Date.parse(arg.trim());
        if (!Number.isNaN(parsed)) {
          appendText(state, String(parsed));
        }
      } else {
        appendText(state, String(Date.now()));
      }
      return {handled: true};
    }
    case 'unixs': {
      if (arg.trim()) {
        const parsed = /^\d+$/.test(arg.trim()) ? Number(arg.trim()) * 1000 : Date.parse(arg.trim());
        if (!Number.isNaN(parsed)) {
          appendText(state, String(Math.floor(parsed / 1000)));
        }
      } else {
        appendText(state, String(Math.floor(Date.now() / 1000)));
      }
      return {handled: true};
    }
    case 'unixsnowflake': {
      if (arg.trim()) {
        try {
          appendText(state, String(snowflakeTimestamp(arg.trim())));
        } catch {
          return {handled: false};
        }
      }
      return {handled: true};
    }

    // ---- JSON ----
    case 'traversejson': {
      if (!arg.includes(TagSymbols.SPLITTER_ARGUMENT)) {
        return {handled: false};
      }
      const [ path, jsonText ] = split(arg, 2);
      if (!path || !jsonText) {
        return {handled: false};
      }
      try {
        const data = JSON.parse(jsonText);
        const val = traverseJSON(data, path);
        if (val !== undefined) {
          appendText(state, (typeof val === 'object') ? JSON.stringify(val) : String(val));
        }
        return {handled: true};
      } catch {
        return {handled: false};
      }
    }
    case 'json.user':
    case 'userjson':
      appendText(state, JSON.stringify(userJsonObject(state.context)));
      return {handled: true};
    case 'json.member':
      if (!state.context.server.isDm) {
        appendText(state, JSON.stringify(memberJsonObject(state.context)));
      }
      return {handled: true};
    case 'json.memberoruser':
      appendText(state, JSON.stringify(state.context.server.isDm ? userJsonObject(state.context) : memberJsonObject(state.context)));
      return {handled: true};
    case 'json.guild': {
      const g = guildJsonObject(state.context);
      if (g) {
        appendText(state, JSON.stringify(g));
      }
      return {handled: true};
    }
    case 'json.channel':
    case 'channeljson':
      appendText(state, JSON.stringify(channelJsonObject(state.context)));
      return {handled: true};
    case 'json.message':
      appendText(state, JSON.stringify(messageJsonObject(state.context)));
      return {handled: true};
    case 'json.messagereply': {
      const reply = replyMessageJsonObject(state.context);
      if (reply) {
        appendText(state, JSON.stringify(reply));
      }
      return {handled: true};
    }
    case 'json.role':
      if (!state.context.server.isDm) {
        appendText(state, JSON.stringify({
          id: state.context.roleId,
          name: state.context.roleName,
          color: state.context.roleColor,
          member_count: state.context.server.memberCount,
        }));
      }
      return {handled: true};

    // ---- User / Server / Channel / Message / Tag Context ----
    case 'avatar':
    case 'useravatar':
      appendText(state, state.context.user.avatarUrl);
      return {handled: true};
    case 'id':
    case 'userid':
      appendText(state, state.context.user.id);
      return {handled: true};
    case 'mention':
    case 'usermention':
      appendText(state, `<@${state.context.user.id}>`);
      return {handled: true};
    case 'name':
    case 'user':
    case 'username':
      appendText(state, state.context.user.username);
      return {handled: true};
    case 'nick':
    case 'usernick':
      appendText(state, state.context.user.nick || state.context.user.username);
      return {handled: true};
    case 'discrim':
    case 'userdiscrim':
    case 'userdiscriminator':
      appendText(state, state.context.user.discriminator);
      return {handled: true};
    case 'userstatus':
      appendText(state, state.context.user.status);
      return {handled: true};
    case 'usertag':
    case 'randomusertag':
    case 'randusertag':
    case 'randomonlinetag':
    case 'randonlinetag': {
      const discrim = state.context.user.discriminator;
      const tagStr = (discrim && discrim !== '0')
        ? `${state.context.user.username}#${discrim}`
        : state.context.user.username;
      appendText(state, tagStr);
      return {handled: true};
    }
    case 'randomuser':
    case 'randuser':
    case 'randomonline':
    case 'randonline':
      appendText(state, state.context.user.nick || state.context.user.username);
      return {handled: true};
    case 'randomuserid':
    case 'randuserid':
    case 'randomonlineid':
    case 'randonlineid':
      appendText(state, state.context.user.id);
      return {handled: true};
    case 'guild':
    case 'server':
      appendText(state, state.context.server.isDm ? 'Direct Message' : state.context.server.name);
      return {handled: true};
    case 'guildcount':
    case 'membercount':
    case 'servercount':
      appendText(state, String(state.context.server.isDm ? 2 : state.context.server.memberCount));
      return {handled: true};
    case 'guildid':
    case 'serverid':
    case 'gid':
    case 'sid':
      appendText(state, state.context.server.isDm ? '0' : state.context.server.id);
      return {handled: true};
    case 'channel':
    case 'randchannel':
      appendText(state, state.context.server.isDm ? 'Direct Message' : state.context.channel.name);
      return {handled: true};
    case 'channelid':
    case 'randchannelid':
      appendText(state, state.context.channel.id);
      return {handled: true};
    case 'channelmention':
    case 'randchannelmention':
      appendText(state, `<#${state.context.channel.id}>`);
      return {handled: true};
    case 'nsfw':
      if (!state.context.channel.nsfw) {
        throw new TagError('Cannot use an NSFW tag in a non-NSFW channel');
      }
      return {handled: true};
    case 'nsfwfilter':
      appendText(state, arg.slice(0, 2000));
      return {handled: true};
    case 'prefix':
      appendText(state, state.context.prefix);
      return {handled: true};
    case 'messagecontent':
      appendText(state, state.context.message.content);
      return {handled: true};
    case 'messagelastid':
    case 'randmessageid':
      appendText(state, state.context.message.id);
      return {handled: true};
    case 'messageuserid':
      appendText(state, state.context.user.id);
      return {handled: true};
    case 'replycontent':
      appendText(state, state.context.message.replyContent);
      return {handled: true};
    case 'replyuserid':
      appendText(state, state.context.message.replyUserId);
      return {handled: true};
    case 'tagname':
      appendText(state, state.context.tag.name);
      return {handled: true};
    case 'tagid':
      appendText(state, state.context.tag.id);
      return {handled: true};
    case 'tagownerid':
      appendText(state, state.context.tag.ownerId);
      return {handled: true};
    case 'tagcontent':
      appendText(state, state.rawScript);
      return {handled: true};
    case 'limits':
      appendText(state, JSON.stringify({
        tier: 'sandbox',
        tag_ms: state.limits.maxTimeMs,
        tag_left_ms: Math.max(state.deadline - Date.now(), 0),
        mediascript_ms: 30000,
      }));
      return {handled: true};

    // ---- Media context helpers ----
    case 'media':
    case 'image':
    case 'iv':
    case 'audio':
    case 'video':
    case 'av':
    case 'lastattachment':
    case 'last_attachment':
    case 'lattachment':
    case 'lattach':
      appendText(state, state.context.mediaUrl);
      return {handled: true};
    case 'medialist':
    case 'media.list':
      appendText(state, JSON.stringify(state.context.mediaUrl ? [state.context.mediaUrl] : []));
      return {handled: true};

    // ---- Rich outputs: Embeds, Components, Pages, Attachments ----
    case 'embedjson': {
      let obj: any;
      try {
        obj = JSON.parse(arg.replace(REGEX_NEWLINE_SENTINEL, '\\n'));
      } catch {
        return {handled: false};
      }
      const embed = parseEmbedFromData(obj);
      if (!embed) {
        return {handled: false};
      }
      if (state.limits.maxEmbeds <= state.embeds.length) {
        throw new TagError(`Embeds surpassed max length of ${state.limits.maxEmbeds}`);
      }
      state.embeds.push(embed);
      return {handled: true};
    }
    case 'componentjson': {
      let cleaned = arg.trim();
      if (cleaned.startsWith('```') && cleaned.endsWith('```')) {
        cleaned = cleaned.replace(/^```[^\n]*\n?/, '').replace(/```$/, '').trim();
      }
      const wasChild = state.variables[PrivateVariables.IS_FROM_CHILD_PARSING];
      state.variables[PrivateVariables.IS_FROM_CHILD_PARSING] = 1;
      let text: string;
      try {
        text = await delegate.parseSub(cleaned, state);
      } finally {
        state.variables[PrivateVariables.IS_FROM_CHILD_PARSING] = wasChild;
      }
      let data: any;
      try {
        data = JSON.parse(text.replace(REGEX_NEWLINE_SENTINEL, '\\n'));
      } catch {
        throw new TagError('Invalid component JSON given');
      }
      const component = parseComponentFromData(data);
      const components: SandboxResultComponents = state.components ?? {components: []};
      if (5 <= components.components.length) {
        throw new TagError('Components surpassed max top-level count of 5');
      }
      checkTotalComponents(state, [component]);
      components.components.push(component);
      state.components = components;
      return {handled: true};
    }
    case 'componentsontimeout': {
      const trimmed = arg.trim();
      if (!trimmed) {
        return {handled: false};
      }
      if (!state.components) {
        state.components = {components: []};
      }
      state.components.onTimeout = trimmed;
      return {handled: true};
    }
    case 'pagejson': {
      let data: any;
      try {
        data = JSON.parse(arg.replace(REGEX_NEWLINE_SENTINEL, '\\n'));
      } catch {
        throw new TagError('Invalid page JSON given');
      }
      const rawPages = Array.isArray(data) ? data : [data];
      for (const rawPage of rawPages) {
        if (!rawPage || typeof rawPage !== 'object') {
          throw new TagError('Invalid page JSON given');
        }
        const page: SandboxPage = {};
        if (typeof rawPage.content === 'string') {
          page.content = rawPage.content;
        }
        if (rawPage.embed && typeof rawPage.embed === 'object') {
          const embed = parseEmbedFromData(rawPage.embed);
          if (!embed) {
            throw new TagError('Invalid page embed given');
          }
          page.embeds = [embed];
        }
        if (Array.isArray(rawPage.files)) {
          const filenames = rawPage.files.filter((f: any) => typeof f === 'string' && f.startsWith('attachment://'));
          if (filenames.length) {
            page.filenames = filenames;
          }
        }
        if (Array.isArray(rawPage.components)) {
          page.components = rawPage.components.map((c: any) => parseComponentFromData(c));
        }
        if (!page.content && !page.embeds && !page.filenames && !page.components) {
          throw new TagError('Page must have content, embed, files, or components');
        }
        if (state.limits.maxPages <= state.pages.length) {
          throw new TagError(`Pages surpassed max length of ${state.limits.maxPages}`);
        }
        state.pages.push(page);
      }
      return {handled: true};
    }
    case 'attachtext': {
      if (state.limits.maxAttachments <= state.files.length) {
        throw new TagError(`Attachments surpassed max length of ${state.limits.maxAttachments}`);
      }
      const content = withRealNewlines(arg);
      const filename = state.files.length ? `content.${state.files.length + 1}.txt` : 'content.txt';
      state.files.push({
        filename,
        content,
        url: '',
        spoiler: false,
        size: new TextEncoder().encode(content).byteLength,
      });
      return {handled: true};
    }
    case 'attach':
    case 'attachment':
    case 'file':
    case 'attachspoiler':
    case 'attachmentspoiler':
    case 'filespoiler': {
      if (state.limits.maxAttachments <= state.files.length) {
        throw new TagError(`Attachments surpassed max length of ${state.limits.maxAttachments}`);
      }
      const spoiler = name.includes('spoiler');
      const [ urlStr, filenameArg, description ] = split(arg, 3);
      const url = urlStr.trim();
      if (!url) {
        return {handled: false};
      }
      const fallbackName = url.split('/').pop()?.split('?')[0] || `attachment-${state.files.length + 1}`;
      state.files.push({
        filename: filenameArg?.trim() || fallbackName,
        content: null,
        url,
        description: description?.trim() || undefined,
        spoiler,
        size: 0,
      });
      return {handled: true};
    }

    default: {
      const sim = checkMockOrSimulated(name, arg, state);
      if (sim) {
        return sim;
      }
      return {handled: false};
    }
  }
}
