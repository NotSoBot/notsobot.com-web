// Safe recursive-descent math parser and exact decimal helpers matching notsobot.ts.
// Never uses eval() or new Function() so shared tag links cannot execute JavaScript.

const BASE_DIGITS = '0123456789abcdefghijklmnopqrstuvwxyz';
const BASE_MAX_LENGTH = 1024;
const MAX_EXPRESSION_LENGTH = 4096;
const MAX_AST_DEPTH = 128;

const CONSTANTS: Record<string, number> = {
  pi: Math.PI,
  PI: Math.PI,
  e: Math.E,
  E: Math.E,
  tau: Math.PI * 2,
  phi: (1 + Math.sqrt(5)) / 2,
  Infinity,
  NaN,
  true: 1,
  false: 0,
};

function gcd(a: number, b: number): number {
  a = Math.abs(Math.trunc(a));
  b = Math.abs(Math.trunc(b));
  while (b !== 0) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a;
}

function lcm(a: number, b: number): number {
  if (a === 0 || b === 0) {
    return 0;
  }
  return Math.abs(Math.trunc(a) * Math.trunc(b)) / gcd(a, b);
}

function toBaseRadix(radix: number): bigint {
  if (!Number.isFinite(radix) || !Number.isInteger(radix) || radix < 2 || BASE_DIGITS.length < radix) {
    throw new Error('Base must be an integer from 2 to 36');
  }
  return BigInt(radix);
}

function toBaseInteger(value: number): bigint {
  if (!Number.isFinite(value) || !Number.isInteger(value)) {
    throw new Error('Only integers can be converted to another base');
  }
  const str = value.toFixed(0);
  if (BASE_MAX_LENGTH < str.length) {
    throw new Error('Number is too large to convert');
  }
  return BigInt(str);
}

type MathFn = (...args: Array<number | string>) => number | string;

const FUNCTIONS: Record<string, MathFn> = {
  sin: (x) => Math.sin(Number(x)),
  cos: (x) => Math.cos(Number(x)),
  tan: (x) => Math.tan(Number(x)),
  asin: (x) => Math.asin(Number(x)),
  acos: (x) => Math.acos(Number(x)),
  atan: (x) => Math.atan(Number(x)),
  atan2: (y, x) => Math.atan2(Number(y), Number(x)),
  sinh: (x) => Math.sinh(Number(x)),
  cosh: (x) => Math.cosh(Number(x)),
  tanh: (x) => Math.tanh(Number(x)),
  asinh: (x) => Math.asinh(Number(x)),
  acosh: (x) => Math.acosh(Number(x)),
  atanh: (x) => Math.atanh(Number(x)),
  exp: (x) => Math.exp(Number(x)),
  log: (x, base) => (base === undefined) ? Math.log(Number(x)) : Math.log(Number(x)) / Math.log(Number(base)),
  log2: (x) => Math.log2(Number(x)),
  log10: (x) => Math.log10(Number(x)),
  log1p: (x) => Math.log1p(Number(x)),
  expm1: (x) => Math.expm1(Number(x)),
  sqrt: (x) => Math.sqrt(Number(x)),
  cbrt: (x) => Math.cbrt(Number(x)),
  nthRoot: (x, n = 2) => {
    const xv = Number(x);
    const nv = Number(n);
    if (xv < 0 && Math.abs(nv % 2) === 1) {
      return -Math.pow(-xv, 1 / nv);
    }
    return Math.pow(xv, 1 / nv);
  },
  pow: (x, y) => Math.pow(Number(x), Number(y)),
  square: (x) => {
    const v = Number(x);
    return v * v;
  },
  cube: (x) => {
    const v = Number(x);
    return v * v * v;
  },
  round: (x, digits) => {
    const v = Number(x);
    if (digits === undefined) {
      return Math.round(v);
    }
    const factor = Math.pow(10, Math.trunc(Number(digits)));
    return Math.round(v * factor) / factor;
  },
  floor: (x) => Math.floor(Number(x)),
  ceil: (x) => Math.ceil(Number(x)),
  fix: (x) => Math.trunc(Number(x)),
  sign: (x) => Math.sign(Number(x)),
  abs: (x) => Math.abs(Number(x)),
  add: (a, b) => Number(a) + Number(b),
  subtract: (a, b) => Number(a) - Number(b),
  multiply: (a, b) => Number(a) * Number(b),
  divide: (a, b) => Number(a) / Number(b),
  mod: (a, b) => {
    const av = Number(a);
    const bv = Number(b);
    return ((av % bv) + bv) % bv;
  },
  min: (...args) => Math.min(...args.map(Number)),
  max: (...args) => Math.max(...args.map(Number)),
  hypot: (...args) => Math.hypot(...args.map(Number)),
  gcd: (a, b) => gcd(Number(a), Number(b)),
  lcm: (a, b) => lcm(Number(a), Number(b)),
  base: (value, radix) => {
    const base = toBaseRadix(Number(radix));
    let integer = toBaseInteger(Number(value));
    const isNegative = integer < 0n;
    if (isNegative) {
      integer = -integer;
    }
    let digits = '';
    do {
      digits = BASE_DIGITS[Number(integer % base)] + digits;
      integer /= base;
    } while (integer);
    return (isNegative) ? `-${digits}` : digits;
  },
  frombase: (value, radix) => {
    const base = toBaseRadix(Number(radix));
    let text = (typeof value === 'string') ? value.trim().toLowerCase() : toBaseInteger(Number(value)).toString();
    const isNegative = text.startsWith('-');
    if (isNegative || text.startsWith('+')) {
      text = text.slice(1);
    }
    if (!text.length || BASE_MAX_LENGTH < text.length) {
      throw new Error(`Invalid base ${base} number`);
    }
    let integer = 0n;
    for (const character of text) {
      const digit = BASE_DIGITS.indexOf(character);
      if (digit === -1 || base <= digit) {
        throw new Error(`Invalid digit "${character}" for base ${base}`);
      }
      integer = integer * base + BigInt(digit);
    }
    return Number((isNegative) ? -integer : integer);
  },
};

type Token =
  | {type: 'number', value: number}
  | {type: 'string', value: string}
  | {type: 'ident', value: string}
  | {type: 'op', value: string}
  | {type: 'lparen'}
  | {type: 'rparen'}
  | {type: 'comma'};

function tokenizeMath(input: string): Array<Token> {
  const tokens: Array<Token> = [];
  let i = 0;

  while (i < input.length) {
    const ch = input[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }

    if (ch === '"' || ch === '\'') {
      const quote = ch;
      i++;
      let str = '';
      while (i < input.length && input[i] !== quote) {
        if (input[i] === '\\' && i + 1 < input.length) {
          i++;
        }
        str += input[i++];
      }
      if (i >= input.length) {
        throw new Error('Unterminated string');
      }
      i++;
      tokens.push({type: 'string', value: str});
      continue;
    }

    if (/[0-9.]/.test(ch)) {
      const match = /^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?/.exec(input.slice(i));
      if (!match) {
        throw new Error(`Unexpected character '${ch}' at position ${i}`);
      }
      const num = Number(match[0]);
      tokens.push({type: 'number', value: num});
      i += match[0].length;
      continue;
    }

    if (/[a-zA-Z_]/.test(ch)) {
      const match = /^[a-zA-Z_][a-zA-Z0-9_]*/.exec(input.slice(i))!;
      tokens.push({type: 'ident', value: match[0]});
      i += match[0].length;
      continue;
    }

    if (ch === '(') {
      tokens.push({type: 'lparen'});
      i++;
      continue;
    }
    if (ch === ')') {
      tokens.push({type: 'rparen'});
      i++;
      continue;
    }
    if (ch === ',') {
      tokens.push({type: 'comma'});
      i++;
      continue;
    }

    // two-char comparison / logical operators
    const two = input.slice(i, i + 2);
    if (['<=', '>=', '==', '!=', '&&', '||'].includes(two)) {
      tokens.push({type: 'op', value: two});
      i += 2;
      continue;
    }

    if ('+-*/%^<>!'.includes(ch)) {
      tokens.push({type: 'op', value: ch});
      i++;
      continue;
    }

    throw new Error(`Unexpected character '${ch}'`);
  }

  return tokens;
}

class MathParser {
  private pos = 0;
  private depth = 0;

  constructor(private readonly tokens: Array<Token>) {}

  private peek(): Token | undefined {
    return this.tokens[this.pos];
  }

  private next(): Token | undefined {
    return this.tokens[this.pos++];
  }

  parse(): number | string {
    if (!this.tokens.length) {
      return '';
    }
    const value = this.parseOr();
    if (this.pos < this.tokens.length) {
      throw new Error('Unexpected trailing input');
    }
    return value;
  }

  private enter(): void {
    if (MAX_AST_DEPTH < ++this.depth) {
      throw new Error('Expression too deeply nested');
    }
  }

  private leave(): void {
    this.depth--;
  }

  private parseOr(): number | string {
    let left = this.parseAnd();
    while (this.peek()?.type === 'op' && (this.peek() as {value: string}).value === '||') {
      this.next();
      const right = this.parseAnd();
      left = (Boolean(left) || Boolean(right)) ? 1 : 0;
    }
    return left;
  }

  private parseAnd(): number | string {
    let left = this.parseComparison();
    while (this.peek()?.type === 'op' && (this.peek() as {value: string}).value === '&&') {
      this.next();
      const right = this.parseComparison();
      left = (Boolean(left) && Boolean(right)) ? 1 : 0;
    }
    return left;
  }

  private parseComparison(): number | string {
    let left = this.parseAdditive();
    while (this.peek()?.type === 'op' && ['<', '<=', '>', '>=', '==', '!='].includes((this.peek() as {value: string}).value)) {
      const op = (this.next() as {value: string}).value;
      const right = this.parseAdditive();
      const l = Number(left);
      const r = Number(right);
      switch (op) {
        case '<': left = (l < r) ? 1 : 0; break;
        case '<=': left = (l <= r) ? 1 : 0; break;
        case '>': left = (l > r) ? 1 : 0; break;
        case '>=': left = (l >= r) ? 1 : 0; break;
        case '==': left = (l === r) ? 1 : 0; break;
        case '!=': left = (l !== r) ? 1 : 0; break;
      }
    }
    return left;
  }

  private parseAdditive(): number | string {
    let left = this.parseMultiplicative();
    while (this.peek()?.type === 'op' && ['+', '-'].includes((this.peek() as {value: string}).value)) {
      const op = (this.next() as {value: string}).value;
      const right = this.parseMultiplicative();
      left = (op === '+') ? Number(left) + Number(right) : Number(left) - Number(right);
    }
    return left;
  }

  private parseMultiplicative(): number | string {
    let left = this.parseUnary();
    while (true) {
      const tok = this.peek();
      if (tok?.type === 'op' && ['*', '/', '%'].includes(tok.value)) {
        this.next();
        const right = this.parseUnary();
        if (tok.value === '*') {
          left = Number(left) * Number(right);
        } else if (tok.value === '/') {
          left = Number(left) / Number(right);
        } else {
          left = Number(left) % Number(right);
        }
        continue;
      }
      // implicit multiplication like `2pi` or `2(3+4)`
      if (tok && (tok.type === 'lparen' || tok.type === 'ident') && typeof left === 'number') {
        const right = this.parseUnary();
        left = left * Number(right);
        continue;
      }
      break;
    }
    return left;
  }

  private parseUnary(): number | string {
    const tok = this.peek();
    if (tok?.type === 'op' && ['+', '-', '!'].includes(tok.value)) {
      this.next();
      const val = this.parseUnary();
      if (tok.value === '-') {
        return -Number(val);
      }
      if (tok.value === '!') {
        return (!val) ? 1 : 0;
      }
      return +Number(val);
    }
    return this.parsePower();
  }

  private parsePower(): number | string {
    let left = this.parsePostfix();
    if (this.peek()?.type === 'op' && (this.peek() as {value: string}).value === '^') {
      this.next();
      const right = this.parseUnary();
      left = Math.pow(Number(left), Number(right));
    }
    return left;
  }

  private parsePostfix(): number | string {
    let val = this.parsePrimary();
    while (this.peek()?.type === 'op' && (this.peek() as {value: string}).value === '!') {
      this.next();
      val = factorial(Number(val));
    }
    return val;
  }

  private parsePrimary(): number | string {
    this.enter();
    try {
      const tok = this.next();
      if (!tok) {
        throw new Error('Unexpected end of expression');
      }
      if (tok.type === 'number' || tok.type === 'string') {
        return tok.value;
      }
      if (tok.type === 'lparen') {
        const value = this.parseOr();
        const close = this.next();
        if (close?.type !== 'rparen') {
          throw new Error('Missing closing parenthesis');
        }
        return value;
      }
      if (tok.type === 'ident') {
        if (this.peek()?.type === 'lparen') {
          this.next();
          const args: Array<number | string> = [];
          if (this.peek()?.type !== 'rparen') {
            args.push(this.parseOr());
            while (this.peek()?.type === 'comma') {
              this.next();
              args.push(this.parseOr());
            }
          }
          const close = this.next();
          if (close?.type !== 'rparen') {
            throw new Error(`Missing closing parenthesis in ${tok.value}()`);
          }
          const fn = FUNCTIONS[tok.value];
          if (!fn) {
            throw new Error(`Undefined function ${tok.value}`);
          }
          if (!args.length) {
            throw new Error(`Function ${tok.value} requires at least one argument`);
          }
          return fn(...args);
        }
        if (tok.value in CONSTANTS) {
          return CONSTANTS[tok.value];
        }
        throw new Error(`Undefined symbol ${tok.value}`);
      }
      throw new Error('Unexpected token');
    } finally {
      this.leave();
    }
  }
}

function factorial(n: number): number {
  if (!Number.isFinite(n) || n < 0 || !Number.isInteger(n)) {
    throw new Error('Factorial requires a non-negative integer');
  }
  if (170 < n) {
    return Infinity;
  }
  let res = 1;
  for (let i = 2; i <= n; i++) {
    res *= i;
  }
  return res;
}

export function evaluateMath(equation: string): string {
  const trimmed = equation.trim();
  if (!trimmed) {
    return '';
  }
  if (MAX_EXPRESSION_LENGTH < trimmed.length) {
    throw new Error('Equation is too long');
  }
  const tokens = tokenizeMath(trimmed);
  const parser = new MathParser(tokens);
  const value = parser.parse();
  if (typeof value === 'string') {
    return value;
  }
  if (Object.is(value, -0)) {
    return '0';
  }
  // clean floating point representation like `0.1 + 0.2 -> 0.3`
  if (Number.isFinite(value) && !Number.isInteger(value)) {
    return String(Number(value.toPrecision(15)));
  }
  return String(value);
}

const PLAIN_DECIMAL_REGEX = /^([+-]?)(\d*)(?:\.(\d*))?$/;

export function toPlainDecimal(value: string): string | null {
  let text = value.trim();
  if (!PLAIN_DECIMAL_REGEX.test(text) || text === '.' || /^[+-]\.?$/.test(text)) {
    const number = Number(text);
    if (!text || !Number.isFinite(number)) {
      return (text) ? null : '0';
    }
    if (Number.isInteger(number) && 1e21 <= Math.abs(number)) {
      text = BigInt(number).toString();
    } else {
      text = (String(number).includes('e')) ? number.toFixed(20) : String(number);
    }
  }
  const [ , sign, integer, fraction ] = text.match(PLAIN_DECIMAL_REGEX)!;
  const integerPart = integer.replace(/^0+/, '') || '0';
  let fractionEnd = (fraction || '').length;
  while (fractionEnd && fraction[fractionEnd - 1] === '0') {
    fractionEnd--;
  }
  const fractionPart = (fraction || '').slice(0, fractionEnd);
  const isZero = integerPart === '0' && !fractionPart;
  return ((sign === '-' && !isZero) ? '-' : '') + integerPart + ((fractionPart) ? `.${fractionPart}` : '');
}

export function compareDecimals(x: string, y: string): number {
  const xNegative = x.startsWith('-');
  const yNegative = y.startsWith('-');
  if (xNegative !== yNegative) {
    return (xNegative) ? -1 : 1;
  }
  const direction = (xNegative) ? -1 : 1;
  const [ xInteger, xFraction = '' ] = x.replace('-', '').split('.');
  const [ yInteger, yFraction = '' ] = y.replace('-', '').split('.');
  if (xInteger.length !== yInteger.length) {
    return (xInteger.length < yInteger.length) ? -direction : direction;
  }
  const length = Math.max(xFraction.length, yFraction.length);
  const xDigits = xInteger + xFraction.padEnd(length, '0');
  const yDigits = yInteger + yFraction.padEnd(length, '0');
  if (xDigits === yDigits) {
    return 0;
  }
  return (xDigits < yDigits) ? -direction : direction;
}
