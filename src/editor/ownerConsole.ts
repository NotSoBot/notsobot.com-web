import { currentShell } from '@/activity/shell';
import { tokenStorage } from '@/auth/tokenStorage';


export type ConsoleFrameId = 'games' | 'studio' | 'shell';

export interface ConsoleFrame {
  id: ConsoleFrameId,
  label: string,
  win: Window,
}

export interface EvalOptions {
  win: Window,
  lastValue?: unknown,
  onConsole?: (level: 'log' | 'info' | 'warn' | 'error', args: ReadonlyArray<unknown>) => void,
}

export type EvalOutcome =
  | {ok: true, value: unknown, mode: 'native' | 'csp-fallback'}
  | {ok: false, error: string, mode: 'native' | 'csp-fallback'};

const MAX_FORMAT_DEPTH = 3;
const MAX_FORMAT_ITEMS = 150;
const MAX_COLLECTION_ITEMS = 50;

export function discoverConsoleFrames(hostRole: ConsoleFrameId): Array<ConsoleFrame> {
  if (typeof window === 'undefined') {
    return [];
  }
  const frames: Array<ConsoleFrame> = [{id: hostRole, label: hostRole, win: window}];
  if (hostRole === 'games' || hostRole === 'studio') {
    try {
      if (window.parent && window.parent !== window) {
        void window.parent.document;
        frames.push({id: 'shell', label: 'shell', win: window.parent});
      }
    } catch {
      // cross-origin parent
    }
    return frames;
  }
  try {
    for (let i = 0; i < window.frames.length; i++) {
      try {
        const child = window.frames[i];
        void child.document;
        const path = child.location?.pathname ?? '';
        const id: ConsoleFrameId | null = (path.startsWith('/studio')) ? 'studio'
          : (path.startsWith('/games') || path.startsWith('/activity')) ? 'games' : null;
        if (id && !frames.some((frame) => frame.id === id)) {
          frames.push({id, label: id, win: child});
        }
      } catch {
        // cross-origin child frame
      }
    }
  } catch {
    // frames list unavailable
  }
  return frames;
}

export function collectConsoleSecrets(win: Window | undefined = (typeof window !== 'undefined') ? window : undefined): Array<string> {
  const secrets = new Set<string>();
  const add = (value: unknown) => {
    if (typeof value === 'string' && value.length >= 8) {
      secrets.add(value);
    }
  };
  try {
    add(tokenStorage.get());
  } catch {
    // storage refused
  }
  try {
    add(currentShell()?.token?.());
  } catch {
    // ignore
  }
  if (win) {
    try {
      add(win.__nsbActivityShell?.token?.());
    } catch {
      // ignore
    }
  }
  return Array.from(secrets);
}

export function redactSecrets(text: string, secrets: ReadonlyArray<string>): string {
  let out = text;
  for (const secret of secrets) {
    if (secret && out.includes(secret)) {
      out = out.split(secret).join('[redacted-token]');
    }
  }
  return out;
}

function objectTag(value: object): string {
  return Object.prototype.toString.call(value);
}

function isWindowLike(value: object): value is Window {
  try {
    return (value as Window).window === value;
  } catch {
    return false;
  }
}

function isElementLike(value: object): value is Element {
  try {
    return typeof Element !== 'undefined' && (value instanceof Element || (
      typeof (value as Element).tagName === 'string' && (value as Element).nodeType === 1
    ));
  } catch {
    return false;
  }
}

function formatErrorObject(error: object): string {
  const err = error as {name?: unknown, message?: unknown};
  const name = (typeof err.name === 'string' && err.name) ? err.name : 'Error';
  const msg = (typeof err.message === 'string') ? err.message : '';
  return (msg) ? `${name}: ${msg}` : name;
}

function formatInternal(value: unknown, depth: number, seen: WeakSet<object>): string {
  if (value === undefined) {
    return 'undefined';
  }
  if (value === null) {
    return 'null';
  }
  const kind = typeof value;
  if (kind === 'boolean') {
    return String(value);
  }
  if (kind === 'number') {
    return Object.is(value, -0) ? '-0' : String(value);
  }
  if (kind === 'bigint') {
    return `${value}n`;
  }
  if (kind === 'symbol') {
    return String(value);
  }
  if (kind === 'string') {
    return JSON.stringify(value);
  }
  if (kind === 'function') {
    const fnName = (value as {name?: string}).name || 'anonymous';
    return `[Function: ${fnName}]`;
  }
  const obj = value as object;
  if (isWindowLike(obj)) {
    let origin = 'unknown';
    let count = '?';
    try {
      origin = obj.location?.origin || 'unknown';
      count = String(Object.keys(obj).length);
    } catch {
      // ignore
    }
    return `[Window ${origin} — ${count} own props; try Object.keys(window)]`;
  }
  const tag = objectTag(obj);
  if (value instanceof Error || tag === '[object Error]') {
    return formatErrorObject(obj);
  }
  if (tag === '[object RegExp]') {
    return String(obj);
  }
  if (tag === '[object Date]') {
    const d = obj as Date;
    return Number.isNaN(d.getTime()) ? 'Invalid Date' : d.toISOString();
  }
  if (isElementLike(obj)) {
    const tagName = obj.tagName.toLowerCase();
    const id = obj.id ? `#${obj.id}` : '';
    const cls = (typeof obj.className === 'string' && obj.className.trim())
      ? `.${obj.className.trim().split(/\s+/).slice(0, 3).join('.')}`
      : '';
    return `<${tagName}${id}${cls}>`;
  }
  if (seen.has(obj)) {
    return '[Circular]';
  }
  seen.add(obj);
  try {
    if (tag === '[object Map]') {
      const map = obj as Map<unknown, unknown>;
      if (depth >= MAX_FORMAT_DEPTH) {
        return `Map(${map.size})`;
      }
      const parts: Array<string> = [];
      let count = 0;
      for (const [k, v] of map.entries()) {
        if (count >= MAX_COLLECTION_ITEMS) {
          parts.push(`… +${map.size - count} more`);
          break;
        }
        parts.push(`${formatInternal(k, depth + 1, seen)} => ${formatInternal(v, depth + 1, seen)}`);
        count++;
      }
      return `Map(${map.size}) { ${parts.join(', ')} }`;
    }
    if (tag === '[object Set]') {
      const set = obj as Set<unknown>;
      if (depth >= MAX_FORMAT_DEPTH) {
        return `Set(${set.size})`;
      }
      const parts: Array<string> = [];
      let count = 0;
      for (const item of set.values()) {
        if (count >= MAX_COLLECTION_ITEMS) {
          parts.push(`… +${set.size - count} more`);
          break;
        }
        parts.push(formatInternal(item, depth + 1, seen));
        count++;
      }
      return `Set(${set.size}) { ${parts.join(', ')} }`;
    }
    if (Array.isArray(obj) || (ArrayBuffer.isView(obj) && !(obj instanceof DataView))) {
      const arr = obj as ArrayLike<unknown>;
      if (depth >= MAX_FORMAT_DEPTH) {
        return `[Array(${arr.length})]`;
      }
      const limit = Math.min(arr.length, MAX_FORMAT_ITEMS);
      const parts: Array<string> = [];
      for (let i = 0; i < limit; i++) {
        parts.push(formatInternal(arr[i], depth + 1, seen));
      }
      if (arr.length > limit) {
        parts.push(`… +${arr.length - limit} more`);
      }
      return `[${parts.join(', ')}]`;
    }
    if (depth >= MAX_FORMAT_DEPTH) {
      return '{…}';
    }
    const keys = Object.keys(obj);
    if (!keys.length) {
      return '{}';
    }
    const limit = Math.min(keys.length, MAX_FORMAT_ITEMS);
    const parts: Array<string> = [];
    for (let i = 0; i < limit; i++) {
      const key = keys[i];
      let propVal: string;
      try {
        propVal = formatInternal((obj as Record<string, unknown>)[key], depth + 1, seen);
      } catch {
        propVal = '[Getter threw]';
      }
      const safeKey = /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(key) ? key : JSON.stringify(key);
      parts.push(`${safeKey}: ${propVal}`);
    }
    if (keys.length > limit) {
      parts.push(`… +${keys.length - limit} more`);
    }
    return `{ ${parts.join(', ')} }`;
  } finally {
    seen.delete(obj);
  }
}

export function formatConsoleValue(
  value: unknown,
  secrets: ReadonlyArray<string> = [],
  maxChars = 8000,
): string {
  const raw = formatInternal(value, 0, new WeakSet());
  const truncated = (raw.length > maxChars) ? `${raw.slice(0, maxChars)}… (truncated)` : raw;
  return redactSecrets(truncated, secrets);
}

function formatThrownError(error: unknown, secrets: ReadonlyArray<string>): string {
  const text = (error && typeof error === 'object' && (error instanceof Error || objectTag(error) === '[object Error]'))
    ? formatErrorObject(error)
    : (typeof error === 'string')
      ? error
      : formatInternal(error, 0, new WeakSet());
  return redactSecrets(text, secrets);
}

function isCspEvalError(error: unknown): boolean {
  if (!error) {
    return false;
  }
  if (error instanceof EvalError) {
    return true;
  }
  const msg = (typeof error === 'object' && error !== null && 'message' in error)
    ? String((error as {message?: unknown}).message)
    : String(error);
  const name = (typeof error === 'object' && error !== null && 'name' in error)
    ? String((error as {name?: unknown}).name)
    : '';
  return name === 'EvalError' || /unsafe-eval|Content Security Policy/i.test(msg);
}

function isSyntaxError(error: unknown): boolean {
  return error instanceof SyntaxError || (
    typeof error === 'object' && error !== null && (error as {name?: unknown}).name === 'SyntaxError'
  );
}

function splitTopLevelStatements(source: string): Array<string> {
  const parts: Array<string> = [];
  let start = 0;
  let paren = 0;
  let bracket = 0;
  let brace = 0;
  let i = 0;
  while (i < source.length) {
    const ch = source[i];
    if (ch === '\'' || ch === '"' || ch === '`') {
      const quote = ch;
      i++;
      while (i < source.length) {
        if (source[i] === '\\') {
          i += 2;
          continue;
        }
        if (quote === '`' && source[i] === '$' && source[i + 1] === '{') {
          i += 2;
          let tplDepth = 1;
          while (i < source.length && tplDepth > 0) {
            if (source[i] === '\\') {
              i += 2;
              continue;
            }
            if (source[i] === '{') {
              tplDepth++;
            } else if (source[i] === '}') {
              tplDepth--;
            }
            i++;
          }
          continue;
        }
        if (source[i] === quote) {
          i++;
          break;
        }
        i++;
      }
      continue;
    }
    if (ch === '/' && source[i + 1] === '/') {
      i += 2;
      while (i < source.length && source[i] !== '\n') {
        i++;
      }
      continue;
    }
    if (ch === '/' && source[i + 1] === '*') {
      i += 2;
      while (i < source.length && !(source[i] === '*' && source[i + 1] === '/')) {
        i++;
      }
      i += 2;
      continue;
    }
    if (ch === '(') {
      paren++;
    } else if (ch === ')' && paren > 0) {
      paren--;
    } else if (ch === '[') {
      bracket++;
    } else if (ch === ']' && bracket > 0) {
      bracket--;
    } else if (ch === '{') {
      brace++;
    } else if (ch === '}' && brace > 0) {
      brace--;
    } else if ((ch === ';' || ch === '\n') && paren === 0 && bracket === 0 && brace === 0) {
      const seg = source.slice(start, i).trim();
      if (seg) {
        parts.push(seg);
      }
      start = i + 1;
    }
    i++;
  }
  const tail = source.slice(start).trim();
  if (tail) {
    parts.push(tail);
  }
  return parts;
}

type NativeRunner = (shell: unknown, sdk: unknown, lastValue: unknown, consoleProxy: Console) => Promise<unknown>;

function compileNative(win: Window, source: string): NativeRunner {
  const winEval = (win as unknown as {eval: (code: string) => unknown}).eval;
  try {
    return winEval(`(async (shell, sdk, $_, console) => (\n${source}\n))`) as NativeRunner;
  } catch (err) {
    if (!isSyntaxError(err)) {
      throw err;
    }
    const segments = splitTopLevelStatements(source);
    if (segments.length > 0) {
      const prefix = segments.slice(0, -1).join(';\n');
      const last = segments[segments.length - 1];
      const bodyWithReturn = `${prefix ? `${prefix};\n` : ''}return (\n${last}\n)`;
      try {
        return winEval(`(async (shell, sdk, $_, console) => {\n${bodyWithReturn}\n})`) as NativeRunner;
      } catch (err2) {
        if (!isSyntaxError(err2)) {
          throw err2;
        }
      }
    }
    return winEval(`(async (shell, sdk, $_, console) => {\n${source}\n})`) as NativeRunner;
  }
}

// ---- CSP-safe JS evaluator fallback (for hosts whose CSP blocks 'unsafe-eval') ----

type TokenType =
  | 'num'
  | 'str'
  | 'tpl'
  | 'regex'
  | 'id'
  | 'punc'
  | 'eof';

interface Token {
  type: TokenType,
  value: string,
  flags?: string,
  parts?: Array<{raw: string, exprTokens?: Array<Token>}>,
}

const REGEX_PRECEDING_KEYWORDS = new Set([
  'return', 'throw', 'typeof', 'void', 'delete', 'in', 'instanceof', 'new', 'await', 'case', 'else', 'of',
]);

const REGEX_PRECEDING_PUNC = new Set([
  '(', '[', '{', ',', ';', ':', '?', '=', '+=', '-=', '*=', '/=', '%=', '??=', '||=', '&&=',
  '=>', '!', '~', '+', '-', '*', '/', '%', '**', '<<', '>>', '>>>', '<', '<=', '>', '>=',
  '==', '!=', '===', '!==', '&', '|', '^', '&&', '||', '??',
]);

const MULTI_CHAR_PUNC = [
  '>>>', '===', '!==', '&&=', '||=', '??=',
  '...', '?.', '=>', '==', '!=', '<=', '>=', '<<', '>>', '**', '++', '--', '&&', '||', '??',
  '+=', '-=', '*=', '/=', '%=',
];

function decodeEscapes(raw: string): string {
  let out = '';
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (ch !== '\\') {
      out += ch;
      continue;
    }
    i++;
    if (i >= raw.length) {
      break;
    }
    const esc = raw[i];
    switch (esc) {
      case 'n': out += '\n'; break;
      case 'r': out += '\r'; break;
      case 't': out += '\t'; break;
      case 'b': out += '\b'; break;
      case 'f': out += '\f'; break;
      case 'v': out += '\v'; break;
      case '0': out += '\0'; break;
      case 'x': {
        const hex = raw.slice(i + 1, i + 3);
        if (/^[0-9a-fA-F]{2}$/.test(hex)) {
          out += String.fromCharCode(parseInt(hex, 16));
          i += 2;
        } else {
          out += 'x';
        }
        break;
      }
      case 'u': {
        if (raw[i + 1] === '{') {
          const end = raw.indexOf('}', i + 2);
          if (end !== -1) {
            const hex = raw.slice(i + 2, end);
            if (/^[0-9a-fA-F]+$/.test(hex)) {
              out += String.fromCodePoint(parseInt(hex, 16));
              i = end;
              break;
            }
          }
        }
        const hex = raw.slice(i + 1, i + 5);
        if (/^[0-9a-fA-F]{4}$/.test(hex)) {
          out += String.fromCharCode(parseInt(hex, 16));
          i += 4;
        } else {
          out += 'u';
        }
        break;
      }
      default:
        out += esc;
    }
  }
  return out;
}

function tokenize(source: string): Array<Token> {
  const tokens: Array<Token> = [];
  let i = 0;

  const canStartRegex = (): boolean => {
    const prev = tokens[tokens.length - 1];
    if (!prev) {
      return true;
    }
    if (prev.type === 'id') {
      return REGEX_PRECEDING_KEYWORDS.has(prev.value);
    }
    if (prev.type === 'punc') {
      return REGEX_PRECEDING_PUNC.has(prev.value);
    }
    return false;
  };

  while (i < source.length) {
    const ch = source[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    if (ch === '/' && source[i + 1] === '/') {
      i += 2;
      while (i < source.length && source[i] !== '\n') {
        i++;
      }
      continue;
    }
    if (ch === '/' && source[i + 1] === '*') {
      i += 2;
      const end = source.indexOf('*/', i);
      if (end === -1) {
        throw new SyntaxError('Unterminated comment');
      }
      i = end + 2;
      continue;
    }
    if (ch === '/' && canStartRegex()) {
      i++;
      let pattern = '';
      let inClass = false;
      let closed = false;
      while (i < source.length) {
        const c = source[i];
        if (c === '\\') {
          pattern += c + (source[i + 1] ?? '');
          i += 2;
          continue;
        }
        if (c === '[') {
          inClass = true;
        } else if (c === ']' && inClass) {
          inClass = false;
        } else if (c === '/' && !inClass) {
          i++;
          closed = true;
          break;
        } else if (c === '\n') {
          break;
        }
        pattern += c;
        i++;
      }
      if (!closed) {
        throw new SyntaxError('Unterminated regular expression literal');
      }
      let flags = '';
      while (i < source.length && /[a-z]/i.test(source[i])) {
        flags += source[i++];
      }
      tokens.push({type: 'regex', value: pattern, flags});
      continue;
    }
    if (ch === '\'' || ch === '"') {
      const quote = ch;
      i++;
      let raw = '';
      let closed = false;
      while (i < source.length) {
        const c = source[i];
        if (c === '\\') {
          raw += c + (source[i + 1] ?? '');
          i += 2;
          continue;
        }
        if (c === quote) {
          i++;
          closed = true;
          break;
        }
        raw += c;
        i++;
      }
      if (!closed) {
        throw new SyntaxError('Unterminated string literal');
      }
      tokens.push({type: 'str', value: decodeEscapes(raw)});
      continue;
    }
    if (ch === '`') {
      i++;
      const parts: Array<{raw: string, exprTokens?: Array<Token>}> = [];
      let raw = '';
      let closed = false;
      while (i < source.length) {
        const c = source[i];
        if (c === '\\') {
          raw += c + (source[i + 1] ?? '');
          i += 2;
          continue;
        }
        if (c === '`') {
          i++;
          closed = true;
          parts.push({raw: decodeEscapes(raw)});
          break;
        }
        if (c === '$' && source[i + 1] === '{') {
          i += 2;
          let depth = 1;
          let exprSrc = '';
          while (i < source.length && depth > 0) {
            const ec = source[i];
            if (ec === '\'' || ec === '"' || ec === '`') {
              const q = ec;
              exprSrc += ec;
              i++;
              while (i < source.length) {
                if (source[i] === '\\') {
                  exprSrc += source[i] + (source[i + 1] ?? '');
                  i += 2;
                  continue;
                }
                exprSrc += source[i];
                if (source[i] === q) {
                  i++;
                  break;
                }
                i++;
              }
              continue;
            }
            if (ec === '{') {
              depth++;
            } else if (ec === '}') {
              depth--;
              if (depth === 0) {
                i++;
                break;
              }
            }
            exprSrc += ec;
            i++;
          }
          if (depth !== 0) {
            throw new SyntaxError('Unterminated template expression');
          }
          parts.push({raw: decodeEscapes(raw), exprTokens: tokenize(exprSrc)});
          raw = '';
          continue;
        }
        raw += c;
        i++;
      }
      if (!closed) {
        throw new SyntaxError('Unterminated template literal');
      }
      tokens.push({type: 'tpl', value: '', parts});
      continue;
    }
    if (/[0-9]/.test(ch) || (ch === '.' && /[0-9]/.test(source[i + 1] ?? ''))) {
      let numStr = '';
      if (ch === '0' && /[xXbBoO]/.test(source[i + 1] ?? '')) {
        numStr += source.slice(i, i + 2);
        i += 2;
        while (i < source.length && /[0-9a-fA-F_]/.test(source[i])) {
          numStr += source[i++];
        }
      } else {
        while (i < source.length && /[0-9_]/.test(source[i])) {
          numStr += source[i++];
        }
        if (source[i] === '.' && /[0-9]/.test(source[i + 1] ?? '')) {
          numStr += source[i++];
          while (i < source.length && /[0-9_]/.test(source[i])) {
            numStr += source[i++];
          }
        }
        if (/[eE]/.test(source[i] ?? '')) {
          numStr += source[i++];
          if (source[i] === '+' || source[i] === '-') {
            numStr += source[i++];
          }
          while (i < source.length && /[0-9_]/.test(source[i])) {
            numStr += source[i++];
          }
        }
      }
      tokens.push({type: 'num', value: numStr.replaceAll('_', '')});
      continue;
    }
    if (/[A-Za-z_$]/.test(ch)) {
      let id = '';
      while (i < source.length && /[A-Za-z0-9_$]/.test(source[i])) {
        id += source[i++];
      }
      tokens.push({type: 'id', value: id});
      continue;
    }
    let matchedPunc: string | null = null;
    for (const op of MULTI_CHAR_PUNC) {
      if (source.startsWith(op, i)) {
        matchedPunc = op;
        break;
      }
    }
    if (matchedPunc) {
      tokens.push({type: 'punc', value: matchedPunc});
      i += matchedPunc.length;
      continue;
    }
    if ('()[]{},.;:?+-*/%!~&|^<>='.includes(ch)) {
      tokens.push({type: 'punc', value: ch});
      i++;
      continue;
    }
    throw new SyntaxError(`Unexpected character: ${ch}`);
  }
  tokens.push({type: 'eof', value: ''});
  return tokens;
}

type StmtNode =
  | {kind: 'empty'}
  | {kind: 'block', body: Array<StmtNode>}
  | {kind: 'var', declKind: 'const' | 'let' | 'var', decls: Array<{pattern: BindingPattern, init: ExprNode | null}>}
  | {kind: 'return', value: ExprNode | null}
  | {kind: 'throw', value: ExprNode}
  | {kind: 'if', test: ExprNode, consequent: StmtNode, alternate: StmtNode | null}
  | {kind: 'for_of', declKind: 'const' | 'let' | 'var' | null, target: BindingPattern, iter: ExprNode, body: StmtNode}
  | {kind: 'try', block: StmtNode, catchParam: string | null, catchBlock: StmtNode | null, finallyBlock: StmtNode | null}
  | {kind: 'expr', expr: ExprNode};

type BindingPattern =
  | {kind: 'id', name: string}
  | {kind: 'array', items: Array<BindingPattern | null>}
  | {kind: 'object', props: Array<{key: string, target: BindingPattern}>};

type ExprNode =
  | {kind: 'lit', value: unknown}
  | {kind: 'regex', pattern: string, flags: string}
  | {kind: 'id', name: string}
  | {kind: 'tpl', parts: Array<{raw: string, expr?: ExprNode}>}
  | {kind: 'array', items: Array<{spread: boolean, expr: ExprNode}>}
  | {kind: 'object', props: Array<{spread: boolean, computed?: boolean, key?: string | ExprNode, value: ExprNode}>}
  | {kind: 'arrow', isAsync: boolean, params: Array<BindingPattern>, body: ExprNode | Array<StmtNode>}
  | {kind: 'unary', op: string, arg: ExprNode}
  | {kind: 'update', op: '++' | '--', prefix: boolean, arg: ExprNode}
  | {kind: 'binary', op: string, left: ExprNode, right: ExprNode}
  | {kind: 'cond', test: ExprNode, consequent: ExprNode, alternate: ExprNode}
  | {kind: 'assign', op: string, left: ExprNode, right: ExprNode}
  | {kind: 'member', object: ExprNode, prop: ExprNode | string, computed: boolean, optional: boolean}
  | {kind: 'call', callee: ExprNode, args: Array<{spread: boolean, expr: ExprNode}>, optional: boolean}
  | {kind: 'new', callee: ExprNode, args: Array<{spread: boolean, expr: ExprNode}>}
  | {kind: 'seq', exprs: Array<ExprNode>};

class Parser {
  private pos = 0;

  constructor(private readonly tokens: ReadonlyArray<Token>) {}

  private peek(offset = 0): Token {
    return this.tokens[this.pos + offset] ?? {type: 'eof', value: ''};
  }

  private next(): Token {
    const tok = this.peek();
    this.pos++;
    return tok;
  }

  private match(type: TokenType, value?: string): boolean {
    const tok = this.peek();
    if (tok.type !== type || (value !== undefined && tok.value !== value)) {
      return false;
    }
    this.pos++;
    return true;
  }

  private expect(type: TokenType, value?: string): Token {
    const tok = this.peek();
    if (tok.type !== type || (value !== undefined && tok.value !== value)) {
      throw new SyntaxError(`Expected ${value ?? type}, got ${tok.value || tok.type}`);
    }
    this.pos++;
    return tok;
  }

  parseProgram(): Array<StmtNode> {
    const stmts: Array<StmtNode> = [];
    while (this.peek().type !== 'eof') {
      stmts.push(this.parseStmt());
    }
    return stmts;
  }

  private consumeSemi(): void {
    this.match('punc', ';');
  }

  private parseBindingPattern(): BindingPattern {
    if (this.match('punc', '[')) {
      const items: Array<BindingPattern | null> = [];
      while (!this.match('punc', ']')) {
        if (this.match('punc', ',')) {
          items.push(null);
          continue;
        }
        items.push(this.parseBindingPattern());
        if (!this.match('punc', ',')) {
          this.expect('punc', ']');
          break;
        }
      }
      return {kind: 'array', items};
    }
    if (this.match('punc', '{')) {
      const props: Array<{key: string, target: BindingPattern}> = [];
      while (!this.match('punc', '}')) {
        const keyTok = this.expect('id');
        const target = this.match('punc', ':')
          ? this.parseBindingPattern()
          : {kind: 'id' as const, name: keyTok.value};
        props.push({key: keyTok.value, target});
        if (!this.match('punc', ',')) {
          this.expect('punc', '}');
          break;
        }
      }
      return {kind: 'object', props};
    }
    return {kind: 'id', name: this.expect('id').value};
  }

  private parseStmt(): StmtNode {
    if (this.match('punc', ';')) {
      return {kind: 'empty'};
    }
    if (this.match('punc', '{')) {
      const body: Array<StmtNode> = [];
      while (!this.match('punc', '}')) {
        if (this.peek().type === 'eof') {
          throw new SyntaxError('Unexpected end of block');
        }
        body.push(this.parseStmt());
      }
      return {kind: 'block', body};
    }
    const tok = this.peek();
    if (tok.type === 'id') {
      if (tok.value === 'const' || tok.value === 'let' || tok.value === 'var') {
        const declKind = tok.value;
        this.next();
        const decls: Array<{pattern: BindingPattern, init: ExprNode | null}> = [];
        do {
          const pattern = this.parseBindingPattern();
          const init = this.match('punc', '=') ? this.parseAssign() : null;
          decls.push({pattern, init});
        } while (this.match('punc', ','));
        this.consumeSemi();
        return {kind: 'var', declKind, decls};
      }
      if (tok.value === 'return') {
        this.next();
        if (this.peek().type === 'eof' || this.peek().value === ';' || this.peek().value === '}') {
          this.consumeSemi();
          return {kind: 'return', value: null};
        }
        const value = this.parseExpr();
        this.consumeSemi();
        return {kind: 'return', value};
      }
      if (tok.value === 'throw') {
        this.next();
        const value = this.parseExpr();
        this.consumeSemi();
        return {kind: 'throw', value};
      }
      if (tok.value === 'if') {
        this.next();
        this.expect('punc', '(');
        const test = this.parseExpr();
        this.expect('punc', ')');
        const consequent = this.parseStmt();
        const alternate = (this.peek().type === 'id' && this.peek().value === 'else')
          ? (this.next(), this.parseStmt())
          : null;
        return {kind: 'if', test, consequent, alternate};
      }
      if (tok.value === 'for') {
        this.next();
        this.expect('punc', '(');
        let declKind: 'const' | 'let' | 'var' | null = null;
        const nextTok = this.peek();
        if (nextTok.type === 'id' && (nextTok.value === 'const' || nextTok.value === 'let' || nextTok.value === 'var')) {
          declKind = nextTok.value;
          this.next();
        }
        const target = this.parseBindingPattern();
        this.expect('id', 'of');
        const iter = this.parseExpr();
        this.expect('punc', ')');
        const body = this.parseStmt();
        return {kind: 'for_of', declKind, target, iter, body};
      }
      if (tok.value === 'try') {
        this.next();
        const block = this.parseBlockOnly();
        let catchParam: string | null = null;
        let catchBlock: StmtNode | null = null;
        let finallyBlock: StmtNode | null = null;
        if (this.peek().type === 'id' && this.peek().value === 'catch') {
          this.next();
          if (this.match('punc', '(')) {
            catchParam = this.expect('id').value;
            this.expect('punc', ')');
          }
          catchBlock = this.parseBlockOnly();
        }
        if (this.peek().type === 'id' && this.peek().value === 'finally') {
          this.next();
          finallyBlock = this.parseBlockOnly();
        }
        return {kind: 'try', block, catchParam, catchBlock, finallyBlock};
      }
    }
    const expr = this.parseExpr();
    this.consumeSemi();
    return {kind: 'expr', expr};
  }

  private parseBlockOnly(): StmtNode {
    this.expect('punc', '{');
    const body: Array<StmtNode> = [];
    while (!this.match('punc', '}')) {
      if (this.peek().type === 'eof') {
        throw new SyntaxError('Unexpected end of block');
      }
      body.push(this.parseStmt());
    }
    return {kind: 'block', body};
  }

  private parseExpr(): ExprNode {
    const first = this.parseAssign();
    if (!this.match('punc', ',')) {
      return first;
    }
    const exprs: Array<ExprNode> = [first];
    do {
      exprs.push(this.parseAssign());
    } while (this.match('punc', ','));
    return {kind: 'seq', exprs};
  }

  private tryParseArrow(): ExprNode | null {
    const saved = this.pos;
    let isAsync = false;
    if (this.peek().type === 'id' && this.peek().value === 'async') {
      isAsync = true;
      this.next();
    }
    const params: Array<BindingPattern> = [];
    if (this.peek().type === 'id' && this.peek(1).type === 'punc' && this.peek(1).value === '=>') {
      params.push({kind: 'id', name: this.next().value});
    } else if (this.match('punc', '(')) {
      let ok = true;
      while (!this.match('punc', ')')) {
        const p = this.peek();
        if (p.type === 'id' || (p.type === 'punc' && (p.value === '{' || p.value === '['))) {
          params.push(this.parseBindingPattern());
          if (!this.match('punc', ',')) {
            if (!this.match('punc', ')')) {
              ok = false;
            }
            break;
          }
        } else {
          ok = false;
          break;
        }
      }
      if (!ok || !(this.peek().type === 'punc' && this.peek().value === '=>')) {
        this.pos = saved;
        return null;
      }
    } else {
      this.pos = saved;
      return null;
    }
    this.expect('punc', '=>');
    if (this.peek().type === 'punc' && this.peek().value === '{') {
      const block = this.parseBlockOnly() as {kind: 'block', body: Array<StmtNode>};
      return {kind: 'arrow', isAsync, params, body: block.body};
    }
    const expr = this.parseAssign();
    return {kind: 'arrow', isAsync, params, body: expr};
  }

  private parseAssign(): ExprNode {
    const arrow = this.tryParseArrow();
    if (arrow) {
      return arrow;
    }
    const left = this.parseCond();
    const tok = this.peek();
    if (
      tok.type === 'punc'
      && (tok.value === '=' || tok.value === '+=' || tok.value === '-=' || tok.value === '*='
        || tok.value === '/=' || tok.value === '%=' || tok.value === '??=' || tok.value === '||='
        || tok.value === '&&=')
    ) {
      this.next();
      const right = this.parseAssign();
      return {kind: 'assign', op: tok.value, left, right};
    }
    return left;
  }

  private parseCond(): ExprNode {
    const test = this.parseLogicalOr();
    if (!this.match('punc', '?')) {
      return test;
    }
    const consequent = this.parseAssign();
    this.expect('punc', ':');
    const alternate = this.parseAssign();
    return {kind: 'cond', test, consequent, alternate};
  }

  private parseLogicalOr(): ExprNode {
    let left = this.parseLogicalAnd();
    while (this.peek().type === 'punc' && (this.peek().value === '||' || this.peek().value === '??')) {
      const op = this.next().value;
      const right = this.parseLogicalAnd();
      left = {kind: 'binary', op, left, right};
    }
    return left;
  }

  private parseLogicalAnd(): ExprNode {
    let left = this.parseBitOr();
    while (this.peek().type === 'punc' && this.peek().value === '&&') {
      const op = this.next().value;
      const right = this.parseBitOr();
      left = {kind: 'binary', op, left, right};
    }
    return left;
  }

  private parseBitOr(): ExprNode {
    let left = this.parseBitXor();
    while (this.match('punc', '|')) {
      left = {kind: 'binary', op: '|', left, right: this.parseBitXor()};
    }
    return left;
  }

  private parseBitXor(): ExprNode {
    let left = this.parseBitAnd();
    while (this.match('punc', '^')) {
      left = {kind: 'binary', op: '^', left, right: this.parseBitAnd()};
    }
    return left;
  }

  private parseBitAnd(): ExprNode {
    let left = this.parseEquality();
    while (this.match('punc', '&')) {
      left = {kind: 'binary', op: '&', left, right: this.parseEquality()};
    }
    return left;
  }

  private parseEquality(): ExprNode {
    let left = this.parseRelational();
    while (
      this.peek().type === 'punc'
      && (this.peek().value === '==' || this.peek().value === '!=' || this.peek().value === '===' || this.peek().value === '!==')
    ) {
      const op = this.next().value;
      left = {kind: 'binary', op, left, right: this.parseRelational()};
    }
    return left;
  }

  private parseRelational(): ExprNode {
    let left = this.parseShift();
    while (true) {
      const tok = this.peek();
      if (tok.type === 'punc' && (tok.value === '<' || tok.value === '<=' || tok.value === '>' || tok.value === '>=')) {
        this.next();
        left = {kind: 'binary', op: tok.value, left, right: this.parseShift()};
      } else if (tok.type === 'id' && (tok.value === 'in' || tok.value === 'instanceof')) {
        this.next();
        left = {kind: 'binary', op: tok.value, left, right: this.parseShift()};
      } else {
        break;
      }
    }
    return left;
  }

  private parseShift(): ExprNode {
    let left = this.parseAdd();
    while (
      this.peek().type === 'punc'
      && (this.peek().value === '<<' || this.peek().value === '>>' || this.peek().value === '>>>')
    ) {
      const op = this.next().value;
      left = {kind: 'binary', op, left, right: this.parseAdd()};
    }
    return left;
  }

  private parseAdd(): ExprNode {
    let left = this.parseMul();
    while (this.peek().type === 'punc' && (this.peek().value === '+' || this.peek().value === '-')) {
      const op = this.next().value;
      left = {kind: 'binary', op, left, right: this.parseMul()};
    }
    return left;
  }

  private parseMul(): ExprNode {
    let left = this.parseExp();
    while (this.peek().type === 'punc' && (this.peek().value === '*' || this.peek().value === '/' || this.peek().value === '%')) {
      const op = this.next().value;
      left = {kind: 'binary', op, left, right: this.parseExp()};
    }
    return left;
  }

  private parseExp(): ExprNode {
    const left = this.parseUnary();
    if (this.match('punc', '**')) {
      return {kind: 'binary', op: '**', left, right: this.parseExp()};
    }
    return left;
  }

  private parseUnary(): ExprNode {
    const tok = this.peek();
    if (tok.type === 'punc' && (tok.value === '!' || tok.value === '+' || tok.value === '-' || tok.value === '~')) {
      this.next();
      return {kind: 'unary', op: tok.value, arg: this.parseUnary()};
    }
    if (tok.type === 'punc' && (tok.value === '++' || tok.value === '--')) {
      this.next();
      return {kind: 'update', op: tok.value, prefix: true, arg: this.parseUnary()};
    }
    if (tok.type === 'id' && (tok.value === 'typeof' || tok.value === 'void' || tok.value === 'delete' || tok.value === 'await')) {
      this.next();
      return {kind: 'unary', op: tok.value, arg: this.parseUnary()};
    }
    const expr = this.parsePostfix();
    if (this.peek().type === 'punc' && (this.peek().value === '++' || this.peek().value === '--')) {
      const op = this.next().value as '++' | '--';
      return {kind: 'update', op, prefix: false, arg: expr};
    }
    return expr;
  }

  private parseArgList(): Array<{spread: boolean, expr: ExprNode}> {
    this.expect('punc', '(');
    const args: Array<{spread: boolean, expr: ExprNode}> = [];
    while (!this.match('punc', ')')) {
      const spread = this.match('punc', '...');
      args.push({spread, expr: this.parseAssign()});
      if (!this.match('punc', ',')) {
        this.expect('punc', ')');
        break;
      }
    }
    return args;
  }

  private parsePostfix(): ExprNode {
    let expr = this.parsePrimary();
    while (true) {
      if (this.match('punc', '?.')) {
        if (this.peek().type === 'punc' && this.peek().value === '(') {
          expr = {kind: 'call', callee: expr, args: this.parseArgList(), optional: true};
        } else if (this.match('punc', '[')) {
          const prop = this.parseExpr();
          this.expect('punc', ']');
          expr = {kind: 'member', object: expr, prop, computed: true, optional: true};
        } else {
          const prop = this.expect('id').value;
          expr = {kind: 'member', object: expr, prop, computed: false, optional: true};
        }
        continue;
      }
      if (this.match('punc', '.')) {
        const prop = this.expect('id').value;
        expr = {kind: 'member', object: expr, prop, computed: false, optional: false};
        continue;
      }
      if (this.match('punc', '[')) {
        const prop = this.parseExpr();
        this.expect('punc', ']');
        expr = {kind: 'member', object: expr, prop, computed: true, optional: false};
        continue;
      }
      if (this.peek().type === 'punc' && this.peek().value === '(') {
        expr = {kind: 'call', callee: expr, args: this.parseArgList(), optional: false};
        continue;
      }
      break;
    }
    return expr;
  }

  private parsePrimary(): ExprNode {
    const tok = this.peek();
    if (tok.type === 'id' && tok.value === 'new') {
      this.next();
      let callee = this.parsePrimary();
      while (true) {
        if (this.match('punc', '.')) {
          callee = {kind: 'member', object: callee, prop: this.expect('id').value, computed: false, optional: false};
        } else if (this.match('punc', '[')) {
          const prop = this.parseExpr();
          this.expect('punc', ']');
          callee = {kind: 'member', object: callee, prop, computed: true, optional: false};
        } else {
          break;
        }
      }
      const args = (this.peek().type === 'punc' && this.peek().value === '(') ? this.parseArgList() : [];
      return {kind: 'new', callee, args};
    }
    if (tok.type === 'num') {
      this.next();
      return {kind: 'lit', value: Number(tok.value)};
    }
    if (tok.type === 'str') {
      this.next();
      return {kind: 'lit', value: tok.value};
    }
    if (tok.type === 'regex') {
      this.next();
      return {kind: 'regex', pattern: tok.value, flags: tok.flags ?? ''};
    }
    if (tok.type === 'tpl') {
      this.next();
      const parts = (tok.parts ?? []).map((p) => ({
        raw: p.raw,
        expr: p.exprTokens ? new Parser(p.exprTokens).parseExpr() : undefined,
      }));
      return {kind: 'tpl', parts};
    }
    if (tok.type === 'id') {
      this.next();
      if (tok.value === 'true') {
        return {kind: 'lit', value: true};
      }
      if (tok.value === 'false') {
        return {kind: 'lit', value: false};
      }
      if (tok.value === 'null') {
        return {kind: 'lit', value: null};
      }
      if (tok.value === 'undefined') {
        return {kind: 'lit', value: undefined};
      }
      return {kind: 'id', name: tok.value};
    }
    if (this.match('punc', '(')) {
      const expr = this.parseExpr();
      this.expect('punc', ')');
      return expr;
    }
    if (this.match('punc', '[')) {
      const items: Array<{spread: boolean, expr: ExprNode}> = [];
      while (!this.match('punc', ']')) {
        const spread = this.match('punc', '...');
        items.push({spread, expr: this.parseAssign()});
        if (!this.match('punc', ',')) {
          this.expect('punc', ']');
          break;
        }
      }
      return {kind: 'array', items};
    }
    if (this.match('punc', '{')) {
      const props: Array<{spread: boolean, computed?: boolean, key?: string | ExprNode, value: ExprNode}> = [];
      while (!this.match('punc', '}')) {
        if (this.match('punc', '...')) {
          props.push({spread: true, value: this.parseAssign()});
        } else if (this.match('punc', '[')) {
          const keyExpr = this.parseAssign();
          this.expect('punc', ']');
          this.expect('punc', ':');
          props.push({spread: false, computed: true, key: keyExpr, value: this.parseAssign()});
        } else {
          const keyTok = this.peek();
          let key: string;
          if (keyTok.type === 'id' || keyTok.type === 'str' || keyTok.type === 'num') {
            this.next();
            key = keyTok.value;
          } else {
            throw new SyntaxError(`Unexpected object key: ${keyTok.value || keyTok.type}`);
          }
          if (this.match('punc', ':')) {
            props.push({spread: false, key, value: this.parseAssign()});
          } else {
            if (keyTok.type !== 'id') {
              throw new SyntaxError('Expected : in object literal');
            }
            props.push({spread: false, key, value: {kind: 'id', name: key}});
          }
        }
        if (!this.match('punc', ',')) {
          this.expect('punc', '}');
          break;
        }
      }
      return {kind: 'object', props};
    }
    throw new SyntaxError(`Unexpected token: ${tok.value || tok.type}`);
  }
}

class Scope {
  private readonly bindings = new Map<string, {value: unknown, constant: boolean}>();

  constructor(private readonly parent: Scope | null, private readonly win: Window) {}

  define(name: string, value: unknown, constant = false): void {
    this.bindings.set(name, {value, constant});
  }

  hasLocal(name: string): boolean {
    if (this.bindings.has(name)) {
      return true;
    }
    return this.parent?.hasLocal(name) ?? false;
  }

  get(name: string): {found: boolean, value: unknown, fromWindow: boolean} {
    const entry = this.bindings.get(name);
    if (entry) {
      return {found: true, value: entry.value, fromWindow: false};
    }
    if (this.parent) {
      return this.parent.get(name);
    }
    const winRecord = this.win as unknown as Record<string, unknown>;
    if (name in winRecord) {
      return {found: true, value: winRecord[name], fromWindow: true};
    }
    return {found: false, value: undefined, fromWindow: false};
  }

  set(name: string, value: unknown): void {
    const entry = this.bindings.get(name);
    if (entry) {
      if (entry.constant) {
        throw new TypeError(`Assignment to constant variable '${name}'.`);
      }
      entry.value = value;
      return;
    }
    if (this.parent && this.parent.hasLocal(name)) {
      this.parent.set(name, value);
      return;
    }
    (this.win as unknown as Record<string, unknown>)[name] = value;
  }
}

type StmtSignal = {returned: boolean, value: unknown};

function bindPattern(pattern: BindingPattern, value: unknown, scope: Scope, constant: boolean, declare: boolean): void {
  if (pattern.kind === 'id') {
    if (declare) {
      scope.define(pattern.name, value, constant);
    } else {
      scope.set(pattern.name, value);
    }
    return;
  }
  if (pattern.kind === 'array') {
    const arr = Array.from((value as Iterable<unknown>) ?? []);
    pattern.items.forEach((item, index) => {
      if (item) {
        bindPattern(item, arr[index], scope, constant, declare);
      }
    });
    return;
  }
  const obj = (value ?? {}) as Record<string, unknown>;
  for (const prop of pattern.props) {
    bindPattern(prop.target, obj[prop.key], scope, constant, declare);
  }
}

function applyBinaryOp(op: string, left: unknown, right: unknown): unknown {
  switch (op) {
    case '+': return (left as number) + (right as number);
    case '-': return (left as number) - (right as number);
    case '*': return (left as number) * (right as number);
    case '/': return (left as number) / (right as number);
    case '%': return (left as number) % (right as number);
    case '**': return (left as number) ** (right as number);
    case '<<': return (left as number) << (right as number);
    case '>>': return (left as number) >> (right as number);
    case '>>>': return (left as number) >>> (right as number);
    case '&': return (left as number) & (right as number);
    case '|': return (left as number) | (right as number);
    case '^': return (left as number) ^ (right as number);
    case '<': return (left as number) < (right as number);
    case '<=': return (left as number) <= (right as number);
    case '>': return (left as number) > (right as number);
    case '>=': return (left as number) >= (right as number);
    case '==': return left == right;
    case '!=': return left != right;
    case '===': return left === right;
    case '!==': return left !== right;
    case 'in': return (left as PropertyKey) in (right as object);
    case 'instanceof': return left instanceof (right as new (...args: Array<never>) => unknown);
    default: throw new SyntaxError(`Unsupported operator: ${op}`);
  }
}

function applyCompoundAssign(op: string, current: unknown, right: unknown): unknown {
  switch (op) {
    case '=': return right;
    case '+=': return (current as number) + (right as number);
    case '-=': return (current as number) - (right as number);
    case '*=': return (current as number) * (right as number);
    case '/=': return (current as number) / (right as number);
    case '%=': return (current as number) % (right as number);
    default: throw new SyntaxError(`Unsupported assignment operator: ${op}`);
  }
}

class FallbackInterpreter {
  constructor(private readonly win: Window) {}

  private makeArrow(node: Extract<ExprNode, {kind: 'arrow'}>, scope: Scope): (...args: Array<unknown>) => unknown {
    if (node.isAsync) {
      return async (...args: Array<unknown>) => {
        const fnScope = new Scope(scope, this.win);
        node.params.forEach((param, idx) => bindPattern(param, args[idx], fnScope, false, true));
        if (Array.isArray(node.body)) {
          const res = await this.execBlockAsync(node.body, fnScope, false);
          return res.returned ? res.value : undefined;
        }
        return this.evalExprAsync(node.body, fnScope);
      };
    }
    return (...args: Array<unknown>) => {
      const fnScope = new Scope(scope, this.win);
      node.params.forEach((param, idx) => bindPattern(param, args[idx], fnScope, false, true));
      if (Array.isArray(node.body)) {
        const res = this.execBlockSync(node.body, fnScope, false);
        return res.returned ? res.value : undefined;
      }
      return this.evalExprSync(node.body, fnScope);
    };
  }

  private evalMemberSync(node: Extract<ExprNode, {kind: 'member'}>, scope: Scope): {receiver: unknown, value: unknown} {
    const obj = this.evalExprSync(node.object, scope);
    if (obj === null || obj === undefined) {
      if (node.optional) {
        return {receiver: undefined, value: undefined};
      }
      throw new TypeError(`Cannot read properties of ${String(obj)}`);
    }
    const key = node.computed ? this.evalExprSync(node.prop as ExprNode, scope) : (node.prop as string);
    return {receiver: obj, value: (obj as Record<PropertyKey, unknown>)[key as PropertyKey]};
  }

  private async evalMemberAsync(node: Extract<ExprNode, {kind: 'member'}>, scope: Scope): Promise<{receiver: unknown, value: unknown}> {
    const obj = await this.evalExprAsync(node.object, scope);
    if (obj === null || obj === undefined) {
      if (node.optional) {
        return {receiver: undefined, value: undefined};
      }
      throw new TypeError(`Cannot read properties of ${String(obj)}`);
    }
    const key = node.computed ? await this.evalExprAsync(node.prop as ExprNode, scope) : (node.prop as string);
    return {receiver: obj, value: (obj as Record<PropertyKey, unknown>)[key as PropertyKey]};
  }

  private evalExprSync(node: ExprNode, scope: Scope): unknown {
    switch (node.kind) {
      case 'lit':
        return node.value;
      case 'regex':
        return new RegExp(node.pattern, node.flags);
      case 'id': {
        const res = scope.get(node.name);
        if (!res.found) {
          throw new ReferenceError(`${node.name} is not defined`);
        }
        return res.value;
      }
      case 'tpl': {
        let out = '';
        for (const part of node.parts) {
          out += part.raw;
          if (part.expr) {
            out += String(this.evalExprSync(part.expr, scope));
          }
        }
        return out;
      }
      case 'array': {
        const out: Array<unknown> = [];
        for (const item of node.items) {
          const val = this.evalExprSync(item.expr, scope);
          if (item.spread) {
            out.push(...(val as Iterable<unknown>));
          } else {
            out.push(val);
          }
        }
        return out;
      }
      case 'object': {
        const out: Record<string, unknown> = {};
        for (const prop of node.props) {
          const val = this.evalExprSync(prop.value, scope);
          if (prop.spread) {
            Object.assign(out, val);
          } else {
            const key = prop.computed
              ? String(this.evalExprSync(prop.key as ExprNode, scope))
              : (prop.key as string);
            out[key] = val;
          }
        }
        return out;
      }
      case 'arrow':
        return this.makeArrow(node, scope);
      case 'unary': {
        if (node.op === 'await') {
          throw new SyntaxError('await is only valid in async functions');
        }
        if (node.op === 'typeof') {
          if (node.arg.kind === 'id') {
            const res = scope.get(node.arg.name);
            return res.found ? typeof res.value : 'undefined';
          }
          return typeof this.evalExprSync(node.arg, scope);
        }
        if (node.op === 'delete') {
          if (node.arg.kind === 'member') {
            const target = this.evalExprSync(node.arg.object, scope);
            const key = node.arg.computed ? this.evalExprSync(node.arg.prop as ExprNode, scope) : (node.arg.prop as string);
            return (target != null) ? delete (target as Record<PropertyKey, unknown>)[key as PropertyKey] : true;
          }
          return true;
        }
        const val = this.evalExprSync(node.arg, scope);
        switch (node.op) {
          case '!': return !val;
          case '+': return +(val as number);
          case '-': return -(val as number);
          case '~': return ~(val as number);
          case 'void': return undefined;
          default: throw new SyntaxError(`Unsupported unary operator: ${node.op}`);
        }
      }
      case 'update': {
        const delta = (node.op === '++') ? 1 : -1;
        if (node.arg.kind === 'id') {
          const res = scope.get(node.arg.name);
          if (!res.found) {
            throw new ReferenceError(`${node.arg.name} is not defined`);
          }
          const prev = Number(res.value);
          const next = prev + delta;
          scope.set(node.arg.name, next);
          return node.prefix ? next : prev;
        }
        if (node.arg.kind === 'member') {
          const obj = this.evalExprSync(node.arg.object, scope) as Record<PropertyKey, unknown>;
          const key = (node.arg.computed ? this.evalExprSync(node.arg.prop as ExprNode, scope) : (node.arg.prop as string)) as PropertyKey;
          const prev = Number(obj[key]);
          const next = prev + delta;
          obj[key] = next;
          return node.prefix ? next : prev;
        }
        throw new SyntaxError('Invalid left-hand side expression');
      }
      case 'binary': {
        if (node.op === '&&') {
          const left = this.evalExprSync(node.left, scope);
          return left ? this.evalExprSync(node.right, scope) : left;
        }
        if (node.op === '||') {
          const left = this.evalExprSync(node.left, scope);
          return left ? left : this.evalExprSync(node.right, scope);
        }
        if (node.op === '??') {
          const left = this.evalExprSync(node.left, scope);
          return (left !== null && left !== undefined) ? left : this.evalExprSync(node.right, scope);
        }
        return applyBinaryOp(node.op, this.evalExprSync(node.left, scope), this.evalExprSync(node.right, scope));
      }
      case 'cond':
        return this.evalExprSync(node.test, scope)
          ? this.evalExprSync(node.consequent, scope)
          : this.evalExprSync(node.alternate, scope);
      case 'assign': {
        const writeTarget = (val: unknown): unknown => {
          if (node.left.kind === 'id') {
            scope.set(node.left.name, val);
            return val;
          }
          if (node.left.kind === 'member') {
            const obj = this.evalExprSync(node.left.object, scope) as Record<PropertyKey, unknown>;
            const key = (node.left.computed ? this.evalExprSync(node.left.prop as ExprNode, scope) : (node.left.prop as string)) as PropertyKey;
            obj[key] = val;
            return val;
          }
          throw new SyntaxError('Invalid left-hand side in assignment');
        };
        const readTarget = (): unknown => {
          if (node.left.kind === 'id') {
            const r = scope.get(node.left.name);
            if (!r.found) {
              throw new ReferenceError(`${node.left.name} is not defined`);
            }
            return r.value;
          }
          if (node.left.kind === 'member') {
            return this.evalMemberSync(node.left, scope).value;
          }
          throw new SyntaxError('Invalid left-hand side in assignment');
        };
        if (node.op === '=') {
          return writeTarget(this.evalExprSync(node.right, scope));
        }
        const cur = readTarget();
        if (node.op === '&&=') {
          return cur ? writeTarget(this.evalExprSync(node.right, scope)) : cur;
        }
        if (node.op === '||=') {
          return cur ? cur : writeTarget(this.evalExprSync(node.right, scope));
        }
        if (node.op === '??=') {
          return (cur !== null && cur !== undefined) ? cur : writeTarget(this.evalExprSync(node.right, scope));
        }
        return writeTarget(applyCompoundAssign(node.op, cur, this.evalExprSync(node.right, scope)));
      }
      case 'member':
        return this.evalMemberSync(node, scope).value;
      case 'call': {
        let fn: unknown;
        let receiver: unknown = undefined;
        if (node.callee.kind === 'member') {
          const m = this.evalMemberSync(node.callee, scope);
          receiver = m.receiver;
          fn = m.value;
        } else if (node.callee.kind === 'id') {
          const res = scope.get(node.callee.name);
          if (!res.found) {
            throw new ReferenceError(`${node.callee.name} is not defined`);
          }
          fn = res.value;
          receiver = res.fromWindow ? this.win : undefined;
        } else {
          fn = this.evalExprSync(node.callee, scope);
        }
        if ((fn === null || fn === undefined) && node.optional) {
          return undefined;
        }
        if (typeof fn !== 'function') {
          throw new TypeError(`${String(fn)} is not a function`);
        }
        const args: Array<unknown> = [];
        for (const a of node.args) {
          const val = this.evalExprSync(a.expr, scope);
          if (a.spread) {
            args.push(...(val as Iterable<unknown>));
          } else {
            args.push(val);
          }
        }
        return Reflect.apply(fn, receiver, args);
      }
      case 'new': {
        const ctor = this.evalExprSync(node.callee, scope);
        if (typeof ctor !== 'function') {
          throw new TypeError(`${String(ctor)} is not a constructor`);
        }
        const args: Array<unknown> = [];
        for (const a of node.args) {
          const val = this.evalExprSync(a.expr, scope);
          if (a.spread) {
            args.push(...(val as Iterable<unknown>));
          } else {
            args.push(val);
          }
        }
        return Reflect.construct(ctor, args);
      }
      case 'seq': {
        let out: unknown;
        for (const expr of node.exprs) {
          out = this.evalExprSync(expr, scope);
        }
        return out;
      }
    }
  }

  private execBlockSync(stmts: ReadonlyArray<StmtNode>, scope: Scope, trackCompletion: boolean): StmtSignal {
    let lastValue: unknown = undefined;
    for (const stmt of stmts) {
      const res = this.execStmtSync(stmt, scope, trackCompletion);
      if (res.returned) {
        return res;
      }
      if (trackCompletion && res.value !== undefined) {
        lastValue = res.value;
      }
    }
    return {returned: false, value: lastValue};
  }

  private execStmtSync(stmt: StmtNode, scope: Scope, trackCompletion: boolean): StmtSignal {
    switch (stmt.kind) {
      case 'empty':
        return {returned: false, value: undefined};
      case 'block':
        return this.execBlockSync(stmt.body, new Scope(scope, this.win), trackCompletion);
      case 'var':
        for (const d of stmt.decls) {
          const val = d.init ? this.evalExprSync(d.init, scope) : undefined;
          bindPattern(d.pattern, val, scope, stmt.declKind === 'const', true);
        }
        return {returned: false, value: undefined};
      case 'return':
        return {returned: true, value: stmt.value ? this.evalExprSync(stmt.value, scope) : undefined};
      case 'throw':
        throw this.evalExprSync(stmt.value, scope);
      case 'if': {
        const branch = this.evalExprSync(stmt.test, scope) ? stmt.consequent : stmt.alternate;
        return branch ? this.execStmtSync(branch, scope, trackCompletion) : {returned: false, value: undefined};
      }
      case 'for_of': {
        const iter = this.evalExprSync(stmt.iter, scope) as Iterable<unknown>;
        let last: unknown = undefined;
        for (const item of iter) {
          const loopScope = new Scope(scope, this.win);
          bindPattern(stmt.target, item, loopScope, stmt.declKind === 'const', stmt.declKind !== null);
          const res = this.execStmtSync(stmt.body, loopScope, trackCompletion);
          if (res.returned) {
            return res;
          }
          if (trackCompletion) {
            last = res.value;
          }
        }
        return {returned: false, value: last};
      }
      case 'try': {
        try {
          return this.execStmtSync(stmt.block, new Scope(scope, this.win), trackCompletion);
        } catch (err) {
          if (stmt.catchBlock) {
            const catchScope = new Scope(scope, this.win);
            if (stmt.catchParam) {
              catchScope.define(stmt.catchParam, err, false);
            }
            return this.execStmtSync(stmt.catchBlock, catchScope, trackCompletion);
          }
          throw err;
        } finally {
          if (stmt.finallyBlock) {
            this.execStmtSync(stmt.finallyBlock, new Scope(scope, this.win), false);
          }
        }
      }
      case 'expr':
        return {returned: false, value: this.evalExprSync(stmt.expr, scope)};
    }
  }

  async evalExprAsync(node: ExprNode, scope: Scope): Promise<unknown> {
    switch (node.kind) {
      case 'lit':
        return node.value;
      case 'regex':
        return new RegExp(node.pattern, node.flags);
      case 'id': {
        const res = scope.get(node.name);
        if (!res.found) {
          throw new ReferenceError(`${node.name} is not defined`);
        }
        return res.value;
      }
      case 'tpl': {
        let out = '';
        for (const part of node.parts) {
          out += part.raw;
          if (part.expr) {
            out += String(await this.evalExprAsync(part.expr, scope));
          }
        }
        return out;
      }
      case 'array': {
        const out: Array<unknown> = [];
        for (const item of node.items) {
          const val = await this.evalExprAsync(item.expr, scope);
          if (item.spread) {
            out.push(...(val as Iterable<unknown>));
          } else {
            out.push(val);
          }
        }
        return out;
      }
      case 'object': {
        const out: Record<string, unknown> = {};
        for (const prop of node.props) {
          const val = await this.evalExprAsync(prop.value, scope);
          if (prop.spread) {
            Object.assign(out, val);
          } else {
            const key = prop.computed
              ? String(await this.evalExprAsync(prop.key as ExprNode, scope))
              : (prop.key as string);
            out[key] = val;
          }
        }
        return out;
      }
      case 'arrow':
        return this.makeArrow(node, scope);
      case 'unary': {
        if (node.op === 'await') {
          return await this.evalExprAsync(node.arg, scope);
        }
        if (node.op === 'typeof') {
          if (node.arg.kind === 'id') {
            const res = scope.get(node.arg.name);
            return res.found ? typeof res.value : 'undefined';
          }
          return typeof await this.evalExprAsync(node.arg, scope);
        }
        if (node.op === 'delete') {
          if (node.arg.kind === 'member') {
            const target = await this.evalExprAsync(node.arg.object, scope);
            const key = node.arg.computed ? await this.evalExprAsync(node.arg.prop as ExprNode, scope) : (node.arg.prop as string);
            return (target != null) ? delete (target as Record<PropertyKey, unknown>)[key as PropertyKey] : true;
          }
          return true;
        }
        const val = await this.evalExprAsync(node.arg, scope);
        switch (node.op) {
          case '!': return !val;
          case '+': return +(val as number);
          case '-': return -(val as number);
          case '~': return ~(val as number);
          case 'void': return undefined;
          default: throw new SyntaxError(`Unsupported unary operator: ${node.op}`);
        }
      }
      case 'update': {
        const delta = (node.op === '++') ? 1 : -1;
        if (node.arg.kind === 'id') {
          const res = scope.get(node.arg.name);
          if (!res.found) {
            throw new ReferenceError(`${node.arg.name} is not defined`);
          }
          const prev = Number(res.value);
          const next = prev + delta;
          scope.set(node.arg.name, next);
          return node.prefix ? next : prev;
        }
        if (node.arg.kind === 'member') {
          const obj = await this.evalExprAsync(node.arg.object, scope) as Record<PropertyKey, unknown>;
          const key = (node.arg.computed ? await this.evalExprAsync(node.arg.prop as ExprNode, scope) : (node.arg.prop as string)) as PropertyKey;
          const prev = Number(obj[key]);
          const next = prev + delta;
          obj[key] = next;
          return node.prefix ? next : prev;
        }
        throw new SyntaxError('Invalid left-hand side expression');
      }
      case 'binary': {
        if (node.op === '&&') {
          const left = await this.evalExprAsync(node.left, scope);
          return left ? await this.evalExprAsync(node.right, scope) : left;
        }
        if (node.op === '||') {
          const left = await this.evalExprAsync(node.left, scope);
          return left ? left : await this.evalExprAsync(node.right, scope);
        }
        if (node.op === '??') {
          const left = await this.evalExprAsync(node.left, scope);
          return (left !== null && left !== undefined) ? left : await this.evalExprAsync(node.right, scope);
        }
        return applyBinaryOp(node.op, await this.evalExprAsync(node.left, scope), await this.evalExprAsync(node.right, scope));
      }
      case 'cond':
        return (await this.evalExprAsync(node.test, scope))
          ? await this.evalExprAsync(node.consequent, scope)
          : await this.evalExprAsync(node.alternate, scope);
      case 'assign': {
        const writeTarget = async (val: unknown): Promise<unknown> => {
          if (node.left.kind === 'id') {
            scope.set(node.left.name, val);
            return val;
          }
          if (node.left.kind === 'member') {
            const obj = await this.evalExprAsync(node.left.object, scope) as Record<PropertyKey, unknown>;
            const key = (node.left.computed ? await this.evalExprAsync(node.left.prop as ExprNode, scope) : (node.left.prop as string)) as PropertyKey;
            obj[key] = val;
            return val;
          }
          throw new SyntaxError('Invalid left-hand side in assignment');
        };
        const readTarget = async (): Promise<unknown> => {
          if (node.left.kind === 'id') {
            const r = scope.get(node.left.name);
            if (!r.found) {
              throw new ReferenceError(`${node.left.name} is not defined`);
            }
            return r.value;
          }
          if (node.left.kind === 'member') {
            return (await this.evalMemberAsync(node.left, scope)).value;
          }
          throw new SyntaxError('Invalid left-hand side in assignment');
        };
        if (node.op === '=') {
          return writeTarget(await this.evalExprAsync(node.right, scope));
        }
        const cur = await readTarget();
        if (node.op === '&&=') {
          return cur ? writeTarget(await this.evalExprAsync(node.right, scope)) : cur;
        }
        if (node.op === '||=') {
          return cur ? cur : writeTarget(await this.evalExprAsync(node.right, scope));
        }
        if (node.op === '??=') {
          return (cur !== null && cur !== undefined) ? cur : writeTarget(await this.evalExprAsync(node.right, scope));
        }
        return writeTarget(applyCompoundAssign(node.op, cur, await this.evalExprAsync(node.right, scope)));
      }
      case 'member':
        return (await this.evalMemberAsync(node, scope)).value;
      case 'call': {
        let fn: unknown;
        let receiver: unknown = undefined;
        if (node.callee.kind === 'member') {
          const m = await this.evalMemberAsync(node.callee, scope);
          receiver = m.receiver;
          fn = m.value;
        } else if (node.callee.kind === 'id') {
          const res = scope.get(node.callee.name);
          if (!res.found) {
            throw new ReferenceError(`${node.callee.name} is not defined`);
          }
          fn = res.value;
          receiver = res.fromWindow ? this.win : undefined;
        } else {
          fn = await this.evalExprAsync(node.callee, scope);
        }
        if ((fn === null || fn === undefined) && node.optional) {
          return undefined;
        }
        if (typeof fn !== 'function') {
          throw new TypeError(`${String(fn)} is not a function`);
        }
        const args: Array<unknown> = [];
        for (const a of node.args) {
          const val = await this.evalExprAsync(a.expr, scope);
          if (a.spread) {
            args.push(...(val as Iterable<unknown>));
          } else {
            args.push(val);
          }
        }
        return Reflect.apply(fn, receiver, args);
      }
      case 'new': {
        const ctor = await this.evalExprAsync(node.callee, scope);
        if (typeof ctor !== 'function') {
          throw new TypeError(`${String(ctor)} is not a constructor`);
        }
        const args: Array<unknown> = [];
        for (const a of node.args) {
          const val = await this.evalExprAsync(a.expr, scope);
          if (a.spread) {
            args.push(...(val as Iterable<unknown>));
          } else {
            args.push(val);
          }
        }
        return Reflect.construct(ctor, args);
      }
      case 'seq': {
        let out: unknown;
        for (const expr of node.exprs) {
          out = await this.evalExprAsync(expr, scope);
        }
        return out;
      }
    }
  }

  async execBlockAsync(stmts: ReadonlyArray<StmtNode>, scope: Scope, trackCompletion: boolean): Promise<StmtSignal> {
    let lastValue: unknown = undefined;
    for (const stmt of stmts) {
      const res = await this.execStmtAsync(stmt, scope, trackCompletion);
      if (res.returned) {
        return res;
      }
      if (trackCompletion && res.value !== undefined) {
        lastValue = res.value;
      }
    }
    return {returned: false, value: lastValue};
  }

  async execStmtAsync(stmt: StmtNode, scope: Scope, trackCompletion: boolean): Promise<StmtSignal> {
    switch (stmt.kind) {
      case 'empty':
        return {returned: false, value: undefined};
      case 'block':
        return this.execBlockAsync(stmt.body, new Scope(scope, this.win), trackCompletion);
      case 'var':
        for (const d of stmt.decls) {
          const val = d.init ? await this.evalExprAsync(d.init, scope) : undefined;
          bindPattern(d.pattern, val, scope, stmt.declKind === 'const', true);
        }
        return {returned: false, value: undefined};
      case 'return':
        return {returned: true, value: stmt.value ? await this.evalExprAsync(stmt.value, scope) : undefined};
      case 'throw':
        throw await this.evalExprAsync(stmt.value, scope);
      case 'if': {
        const branch = (await this.evalExprAsync(stmt.test, scope)) ? stmt.consequent : stmt.alternate;
        return branch ? this.execStmtAsync(branch, scope, trackCompletion) : {returned: false, value: undefined};
      }
      case 'for_of': {
        const iter = await this.evalExprAsync(stmt.iter, scope) as Iterable<unknown>;
        let last: unknown = undefined;
        for (const item of iter) {
          const loopScope = new Scope(scope, this.win);
          bindPattern(stmt.target, item, loopScope, stmt.declKind === 'const', stmt.declKind !== null);
          const res = await this.execStmtAsync(stmt.body, loopScope, trackCompletion);
          if (res.returned) {
            return res;
          }
          if (trackCompletion) {
            last = res.value;
          }
        }
        return {returned: false, value: last};
      }
      case 'try': {
        try {
          return await this.execStmtAsync(stmt.block, new Scope(scope, this.win), trackCompletion);
        } catch (err) {
          if (stmt.catchBlock) {
            const catchScope = new Scope(scope, this.win);
            if (stmt.catchParam) {
              catchScope.define(stmt.catchParam, err, false);
            }
            return await this.execStmtAsync(stmt.catchBlock, catchScope, trackCompletion);
          }
          throw err;
        } finally {
          if (stmt.finallyBlock) {
            await this.execStmtAsync(stmt.finallyBlock, new Scope(scope, this.win), false);
          }
        }
      }
      case 'expr':
        return {returned: false, value: await this.evalExprAsync(stmt.expr, scope)};
    }
  }
}

async function evaluateCspSafe(
  source: string,
  win: Window,
  shell: unknown,
  sdk: unknown,
  lastValue: unknown,
  consoleProxy: Console,
  secrets: ReadonlyArray<string>,
): Promise<EvalOutcome> {
  try {
    const tokens = tokenize(source);
    const stmts = new Parser(tokens).parseProgram();
    const rootScope = new Scope(null, win);
    rootScope.define('window', win, true);
    rootScope.define('globalThis', win, true);
    rootScope.define('self', win, true);
    rootScope.define('shell', shell, true);
    rootScope.define('sdk', sdk, true);
    rootScope.define('$_', lastValue, true);
    rootScope.define('console', consoleProxy, true);
    rootScope.define('undefined', undefined, true);
    const interp = new FallbackInterpreter(win);
    const result = await interp.execBlockAsync(stmts, rootScope, true);
    return {ok: true, value: result.value, mode: 'csp-fallback'};
  } catch (err) {
    return {ok: false, error: formatThrownError(err, secrets), mode: 'csp-fallback'};
  }
}

export async function evaluateOwnerJs(code: string, options: EvalOptions): Promise<EvalOutcome> {
  const { win, lastValue, onConsole } = options;
  const trimmed = code.trim();
  if (!trimmed) {
    return {ok: true, value: undefined, mode: 'native'};
  }
  const secrets = collectConsoleSecrets(win);
  const shell = win.__nsbActivityShell ?? currentShell() ?? undefined;
  const sdk = shell?.sdk;

  const baseConsole = (win as Window & {console?: Console}).console;
  const forward = (level: 'log' | 'info' | 'warn' | 'error') => (...args: Array<unknown>) => {
    try {
      onConsole?.(level, args);
    } catch {
      // ignore logger failure
    }
    try {
      baseConsole?.[level]?.(...args);
    } catch {
      // ignore console failure
    }
  };
  const consoleProxy = Object.assign(Object.create(baseConsole ?? Object.prototype) as Console, {
    log: forward('log'),
    info: forward('info'),
    warn: forward('warn'),
    error: forward('error'),
  });

  let runner: NativeRunner | null = null;
  let compileError: unknown = null;
  try {
    runner = compileNative(win, trimmed);
  } catch (err) {
    if (isCspEvalError(err)) {
      return evaluateCspSafe(trimmed, win, shell, sdk, lastValue, consoleProxy, secrets);
    }
    compileError = err;
  }

  if (compileError) {
    return {ok: false, error: formatThrownError(compileError, secrets), mode: 'native'};
  }

  try {
    const value = await runner!(shell, sdk, lastValue, consoleProxy);
    return {ok: true, value, mode: 'native'};
  } catch (err) {
    if (isCspEvalError(err)) {
      return evaluateCspSafe(trimmed, win, shell, sdk, lastValue, consoleProxy, secrets);
    }
    return {ok: false, error: formatThrownError(err, secrets), mode: 'native'};
  }
}
