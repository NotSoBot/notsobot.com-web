export type TokenKind =
  | 'text'
  | 'bracket-0'
  | 'bracket-1'
  | 'bracket-2'
  | 'bracket-3'
  | 'bracket-unclosed'
  | 'fn-control'
  | 'fn-storage'
  | 'fn-output'
  | 'fn-bot'
  | 'fn-builtin'
  | 'fn-unknown'
  | 'colon'
  | 'splitter'
  | 'clause'
  | 'escape'
  | 'comment'
  | 'ignore'
  | 'json-key'
  | 'json-string'
  | 'json-literal';

export interface HighlightToken {
  text: string,
  kind: TokenKind,
  start: number,
  end: number,
}

const CONTROL_FUNCTIONS = new Set([
  'if', 'and', 'or', 'foreach', 'iferror', 'eval', 'evalsilent', 'exit', 'exitsilent',
  'error', 'includes', 'type', 'settings', 'ignore',
]);

const STORAGE_FUNCTIONS = new Set([
  'set', 'get', 'delete', 'variables',
  'setuser', 'getuser', 'deleteuser', 'variablesuser',
  'setchannel', 'getchannel', 'deletechannel', 'variableschannel',
  'setserver', 'getserver', 'deleteserver', 'variablesserver',
  'setglobal', 'getglobal', 'variablesglobal',
  'getfilename', 'setfilename',
]);

const OUTPUT_FUNCTIONS = new Set([
  'embedjson', 'componentjson', 'componentsontimeout', 'pagejson',
  'attachtext', 'attach', 'attachment', 'file',
  'attachspoiler', 'attachmentspoiler', 'filespoiler',
  'traversejson', 'jsonify',
  'json.user', 'userjson', 'json.member', 'json.memberoruser',
  'json.guild', 'json.channel', 'channeljson', 'json.message',
  'json.messagereply', 'json.role',
]);

const BOT_EXACT_FUNCTIONS = new Set([
  'ai', 'imagine', 'imagineurl', 'edit', 'editurl',
  'mediascript', 'mscript', 'imagescript', 'iscript',
  'mediascripturl', 'mscripturl', 'imagescripturl', 'iscripturl',
  'mediascriptmaybeurl', 'mscriptmaybeurl', 'imagescriptmaybeurl', 'iscriptmaybeurl',
  'request', 'download', 'text', 'downloadfromhtml', 'textfromhtml',
  'translate', 'ocr', 'identify', 'interrogate', 'transcribe',
  'tag', 'tag.create', 'tag.edit', 'tag.delete',
  'py', 'python', 'python3', 'js', 'javascript', 'node', 'nodejs',
  'bun', 'lua', 'ts', 'typescript', 'sh', 'bash',
]);

const BUILTIN_FUNCTIONS = new Set([
  'arg', 'argsafe', 'args', 'argslen', 'argssafe',
  'math', 'abs', 'cos', 'sin', 'tan', 'pi', 'e', 'max', 'min',
  'upper', 'lower', 'len', 'length', 'reverse', 'repeat', 'replace', 'replaceregex',
  'substring', 'indexof', 'oneof', 'url', 'urlencode',
  'markupbold', 'markupitalics', 'markupunderline', 'markupstrike', 'markupspoiler',
  'markupcodestring', 'markupcodeblock', 'code', 'markupquote', 'markupescape',
  'markupheaderbig', 'markupheadermedium', 'markupheadersmall', 'markupsubtext',
  'markuplistdotted', 'markuplistnumbered', 'markuptime', 'markupurl',
  'choose', 'range', 'random', 'rnd', 'uuid',
  'unix', 'unixs', 'unixsnowflake',
  'avatar', 'useravatar', 'id', 'userid', 'mention', 'usermention',
  'name', 'user', 'username', 'nick', 'usernick',
  'discrim', 'userdiscrim', 'userdiscriminator', 'userstatus', 'usertag',
  'randomuser', 'randuser', 'randomuserid', 'randuserid',
  'randomonline', 'randonline', 'randomonlineid', 'randonlineid',
  'randomonlinetag', 'randonlinetag', 'randomusertag', 'randusertag',
  'guild', 'server', 'guildcount', 'membercount', 'servercount',
  'notsospace.user.id', 'notsospace.user.name', 'notsospace.user.handle', 'notsospace.user.url',
  'notsospace.community.id', 'notsospace.community.name', 'notsospace.community.url',
  'guildid', 'serverid', 'gid', 'sid',
  'channel', 'channelid', 'channelmention',
  'randchannel', 'randchannelid', 'randchannelmention',
  'nsfw', 'nsfwfilter', 'prefix',
  'messagecontent', 'messagelastid', 'randmessageid', 'messageuserid',
  'replycontent', 'replyuserid',
  'tagname', 'tagid', 'tagownerid', 'tagcontent', 'limits',
  'media', 'image', 'iv', 'audio', 'video', 'av',
  'lastattachment', 'last_attachment', 'lattachment', 'lattach',
  'medialist', 'media.list',
  'bracketleft', 'bracketright', 'newline', 'splitterargument', 'splitterfunction',
  'isfromai', 'isfromcomponent', 'ismaintag', 'isdm', 'platform', 'note',
]);

const JSON_ARG_FUNCTIONS = new Set(['embedjson', 'componentjson', 'pagejson', 'request']);

function classifyFunctionName(lowerName: string): TokenKind {
  if (!lowerName) {
    return 'fn-unknown';
  }
  if (CONTROL_FUNCTIONS.has(lowerName)) {
    return 'fn-control';
  }
  if (STORAGE_FUNCTIONS.has(lowerName)) {
    return 'fn-storage';
  }
  if (OUTPUT_FUNCTIONS.has(lowerName)) {
    return 'fn-output';
  }
  if (
    BOT_EXACT_FUNCTIONS.has(lowerName) ||
    lowerName.startsWith('api.') ||
    lowerName.startsWith('search.') ||
    lowerName.startsWith('s.') ||
    lowerName.startsWith('music.') ||
    lowerName.startsWith('ai.') ||
    lowerName.startsWith('settings.set.')
  ) {
    return 'fn-bot';
  }
  if (BUILTIN_FUNCTIONS.has(lowerName)) {
    return 'fn-builtin';
  }
  return 'fn-unknown';
}

function bracketKind(depth: number): TokenKind {
  switch (depth % 4) {
    case 0: return 'bracket-0';
    case 1: return 'bracket-1';
    case 2: return 'bracket-2';
    default: return 'bracket-3';
  }
}

function pushToken(tokens: Array<HighlightToken>, kind: TokenKind, text: string, start: number): void {
  if (!text) {
    return;
  }
  const end = start + text.length;
  const last = tokens[tokens.length - 1];
  if (last && last.kind === kind && last.end === start && !kind.startsWith('bracket-')) {
    last.text += text;
    last.end = end;
    return;
  }
  tokens.push({text, kind, start, end});
}

// Find the matching `}` for an opening `{` at `openIdx` (respecting `\{` and `\}` escapes)
function findClosingBrace(source: string, openIdx: number): number {
  let depth = 1;
  let i = openIdx + 1;
  while (i < source.length) {
    const ch = source[i];
    if (ch === '\\' && i + 1 < source.length) {
      const next = source[i + 1];
      if (next === '{') {
        depth--;
        i += 2;
        if (depth <= 0) {
          return -1;
        }
        continue;
      }
      if (next === '}') {
        depth++;
        i += 2;
        continue;
      }
    } else if (ch === '{') {
      depth++;
    } else if (ch === '}') {
      depth--;
      if (depth === 0) {
        return i;
      }
    }
    i++;
  }
  return -1;
}

function tokenizeSegment(
  source: string,
  start: number,
  end: number,
  depth: number,
  tokens: Array<HighlightToken>,
  mode: 'plain' | 'arg' | 'json' = 'plain',
  defaultKind: TokenKind = 'text',
): void {
  let i = start;
  // track basic JSON string/key context when mode === 'json'
  let inJsonString = false;
  let jsonStringIsKey = false;

  while (i < end) {
    const ch = source[i];

    // Escapes
    if (ch === '\\' && i + 1 < end) {
      const next = source[i + 1];
      if (next === '{' || next === '}' || next === '|') {
        pushToken(tokens, 'escape', source.slice(i, i + 2), i);
        i += 2;
        continue;
      }
      if (mode === 'json' && inJsonString) {
        pushToken(tokens, jsonStringIsKey ? 'json-key' : 'json-string', source.slice(i, i + 2), i);
        i += 2;
        continue;
      }
    }

    // TagScript function block `{...}` (in JSON mode, `{` outside strings followed by `"` or `}` is a JSON object, not a TagScript call)
    if (ch === '{') {
      if (mode === 'json' && !inJsonString && /^\s*["}]/.test(source.slice(i + 1, end))) {
        pushToken(tokens, 'text', '{', i);
        i++;
        continue;
      }
      const closeIdx = findClosingBrace(source, i);
      if (closeIdx === -1 || end <= closeIdx) {
        pushToken(tokens, 'bracket-unclosed', '{', i);
        i++;
        continue;
      }
      tokenizeFunctionCall(source, i, closeIdx, depth, tokens);
      i = closeIdx + 1;
      continue;
    }

    // Argument splitter `|` inside a function argument
    if (ch === '|' && mode !== 'plain') {
      pushToken(tokens, 'splitter', '|', i);
      i++;
      continue;
    }

    // JSON token coloring inside {embedjson}/{componentjson}/{pagejson}/{request}
    if (mode === 'json') {
      if (ch === '"') {
        if (!inJsonString) {
          // Peek ahead after closing quote (skipping nested `{...}` and escapes) to see if `:` follows -> key vs string
          jsonStringIsKey = isJsonPropertyKey(source, i, end);
          inJsonString = true;
          pushToken(tokens, jsonStringIsKey ? 'json-key' : 'json-string', '"', i);
        } else {
          pushToken(tokens, jsonStringIsKey ? 'json-key' : 'json-string', '"', i);
          inJsonString = false;
          jsonStringIsKey = false;
        }
        i++;
        continue;
      }
      if (inJsonString) {
        pushToken(tokens, jsonStringIsKey ? 'json-key' : 'json-string', ch, i);
        i++;
        continue;
      }
      // JSON number or boolean/null literal outside strings
      if (/[0-9-]/.test(ch)) {
        const match = /^-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/.exec(source.slice(i, end));
        if (match) {
          pushToken(tokens, 'json-literal', match[0], i);
          i += match[0].length;
          continue;
        }
      }
      if (/[tfn]/.test(ch)) {
        const match = /^(?:true|false|null)\b/.exec(source.slice(i, end));
        if (match) {
          pushToken(tokens, 'json-literal', match[0], i);
          i += match[0].length;
          continue;
        }
      }
    }

    pushToken(tokens, defaultKind, ch, i);
    i++;
  }
}

function isJsonPropertyKey(source: string, openQuoteIdx: number, end: number): boolean {
  let i = openQuoteIdx + 1;
  let braceDepth = 0;
  while (i < end) {
    const ch = source[i];
    if (ch === '\\' && i + 1 < end) {
      i += 2;
      continue;
    }
    if (ch === '{') {
      braceDepth++;
    } else if (ch === '}' && 0 < braceDepth) {
      braceDepth--;
    } else if (ch === '"' && braceDepth === 0) {
      let j = i + 1;
      while (j < end && /\s/.test(source[j])) {
        j++;
      }
      return j < end && source[j] === ':';
    }
    i++;
  }
  return false;
}

// Split top-level `|` ranges inside `[start, end)` without crossing nested `{...}` or `\|`
function splitTopLevelRanges(source: string, start: number, end: number): Array<[number, number, number | null]> {
  const ranges: Array<[number, number, number | null]> = [];
  let segStart = start;
  let depth = 0;
  let i = start;

  while (i < end) {
    const ch = source[i];
    if (ch === '\\' && i + 1 < end) {
      const next = source[i + 1];
      if (next === '{') depth--;
      else if (next === '}') depth++;
      i += 2;
      continue;
    }
    if (ch === '{') {
      depth++;
    } else if (ch === '}' && 0 < depth) {
      depth--;
    } else if (ch === '|' && depth === 0) {
      ranges.push([segStart, i, i]);
      segStart = i + 1;
    }
    i++;
  }
  ranges.push([segStart, end, null]);
  return ranges;
}

function tokenizeFunctionCall(
  source: string,
  openIdx: number,
  closeIdx: number,
  depth: number,
  tokens: Array<HighlightToken>,
): void {
  const innerStart = openIdx + 1;
  const innerEnd = closeIdx;

  // Locate first `:` at top level (not inside nested `{...}`)
  let colonIdx = -1;
  let hasNestedAtName = false;
  for (let i = innerStart; i < innerEnd; i++) {
    const ch = source[i];
    if (ch === '{') {
      hasNestedAtName = true;
      break;
    }
    if (ch === ':') {
      colonIdx = i;
      break;
    }
  }

  // Extract raw name slice (ignoring leading whitespace only for classification)
  const nameEnd = (colonIdx !== -1) ? colonIdx : innerEnd;
  const rawNameSlice = source.slice(innerStart, nameEnd);
  const leadingWsMatch = /^\s*/.exec(rawNameSlice);
  const leadingWsLen = leadingWsMatch ? leadingWsMatch[0].length : 0;
  const trailingWsMatch = /\s*$/.exec(rawNameSlice);
  const trailingWsLen = (colonIdx === -1 && trailingWsMatch) ? trailingWsMatch[0].length : 0;

  const trimmedName = source.slice(innerStart + leadingWsLen, nameEnd - trailingWsLen);
  const lowerName = trimmedName.toLowerCase();

  // `{note:...}` comment spans the whole `{note:...}` block
  if (lowerName === 'note') {
    pushToken(tokens, 'comment', source.slice(openIdx, closeIdx + 1), openIdx);
    return;
  }

  const bKind = bracketKind(depth);
  pushToken(tokens, bKind, '{', openIdx);

  if (hasNestedAtName || !trimmedName) {
    // Malformed name with nested `{` before `:` — tokenize inner safely
    tokenizeSegment(source, innerStart, innerEnd, depth + 1, tokens, 'arg');
    pushToken(tokens, bKind, '}', closeIdx);
    return;
  }

  if (leadingWsLen > 0) {
    pushToken(tokens, 'text', source.slice(innerStart, innerStart + leadingWsLen), innerStart);
  }
  const fnKind = classifyFunctionName(lowerName);
  pushToken(tokens, fnKind, trimmedName, innerStart + leadingWsLen);
  if (trailingWsLen > 0) {
    pushToken(tokens, 'text', source.slice(nameEnd - trailingWsLen, nameEnd), nameEnd - trailingWsLen);
  }

  if (colonIdx === -1) {
    pushToken(tokens, bKind, '}', closeIdx);
    return;
  }

  pushToken(tokens, 'colon', ':', colonIdx);

  const argStart = colonIdx + 1;
  const argEnd = innerEnd;

  if (lowerName === 'ignore') {
    pushToken(tokens, 'ignore', source.slice(argStart, argEnd), argStart);
    pushToken(tokens, bKind, '}', closeIdx);
    return;
  }

  if (JSON_ARG_FUNCTIONS.has(lowerName)) {
    tokenizeSegment(source, argStart, argEnd, depth + 1, tokens, 'json');
    pushToken(tokens, bKind, '}', closeIdx);
    return;
  }

  if (lowerName === 'if') {
    const ranges = splitTopLevelRanges(source, argStart, argEnd);
    for (let idx = 0; idx < ranges.length; idx++) {
      const [ segStart, segEnd, pipePos ] = ranges[idx];
      const segText = source.slice(segStart, segEnd);
      if (idx === 1 && ['=', '!=', '>', '>=', '<', '<=', '~', '?'].includes(segText)) {
        pushToken(tokens, 'clause', segText, segStart);
      } else if (idx >= 3 && (segText.startsWith('then:') || segText.startsWith('else:') || segText.startsWith('finally:'))) {
        const prefixLen = segText.indexOf(':') + 1;
        pushToken(tokens, 'clause', segText.slice(0, prefixLen), segStart);
        tokenizeSegment(source, segStart + prefixLen, segEnd, depth + 1, tokens, 'arg');
      } else {
        tokenizeSegment(source, segStart, segEnd, depth + 1, tokens, 'arg');
      }
      if (pipePos !== null) {
        pushToken(tokens, 'splitter', '|', pipePos);
      }
    }
    pushToken(tokens, bKind, '}', closeIdx);
    return;
  }

  if (lowerName === 'replace' || lowerName === 'replaceregex') {
    const ranges = splitTopLevelRanges(source, argStart, argEnd);
    for (let idx = 0; idx < ranges.length; idx++) {
      const [ segStart, segEnd, pipePos ] = ranges[idx];
      const segText = source.slice(segStart, segEnd);
      if (idx >= 1 && (segText.startsWith('with:') || segText.startsWith('in:'))) {
        const prefixLen = segText.indexOf(':') + 1;
        pushToken(tokens, 'clause', segText.slice(0, prefixLen), segStart);
        tokenizeSegment(source, segStart + prefixLen, segEnd, depth + 1, tokens, 'arg');
      } else {
        tokenizeSegment(source, segStart, segEnd, depth + 1, tokens, 'arg');
      }
      if (pipePos !== null) {
        pushToken(tokens, 'splitter', '|', pipePos);
      }
    }
    pushToken(tokens, bKind, '}', closeIdx);
    return;
  }

  tokenizeSegment(source, argStart, argEnd, depth + 1, tokens, 'arg');
  pushToken(tokens, bKind, '}', closeIdx);
}

export function tokenizeTagScript(source: string): Array<HighlightToken> {
  if (!source) {
    return [];
  }
  const tokens: Array<HighlightToken> = [];
  tokenizeSegment(source, 0, source.length, 0, tokens, 'plain');
  return tokens;
}

function isEscapedAt(source: string, index: number): boolean {
  let slashes = 0;
  let i = index - 1;
  while (0 <= i && source[i] === '\\') {
    slashes++;
    i--;
  }
  return slashes % 2 === 1;
}

export function findMatchingBrackets(source: string, cursorOffset: number): [number, number] | null {
  if (!source || cursorOffset < 0 || source.length < cursorOffset) {
    return null;
  }
  const candidates = [cursorOffset, cursorOffset - 1];
  for (const pos of candidates) {
    if (pos < 0 || source.length <= pos || isEscapedAt(source, pos)) {
      continue;
    }
    const ch = source[pos];
    if (ch === '{') {
      const close = findClosingBrace(source, pos);
      if (close !== -1) {
        return [pos, close];
      }
    } else if (ch === '}') {
      // Scan backwards to find matching `{`
      let depth = 1;
      let i = pos - 1;
      while (0 <= i) {
        if (!isEscapedAt(source, i)) {
          if (source[i] === '}') {
            depth++;
          } else if (source[i] === '{') {
            depth--;
            if (depth === 0) {
              return [i, pos];
            }
          }
        }
        i--;
      }
    }
  }
  return null;
}
