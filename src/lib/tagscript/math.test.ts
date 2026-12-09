import { describe, expect, it } from 'vitest';

import { compareDecimals, evaluateMath, toPlainDecimal } from './math';

describe('evaluateMath', () => {
  it('handles basic arithmetic, precedence, parens, and right-associative power', () => {
    expect(evaluateMath('2 + 3 * 4')).toBe('14');
    expect(evaluateMath('(2 + 3) * 4')).toBe('20');
    expect(evaluateMath('2 ^ 3 ^ 2')).toBe('512');
    expect(evaluateMath('10 % 3')).toBe('1');
    expect(evaluateMath('-5 + 12')).toBe('7');
    expect(evaluateMath('0.1 + 0.2')).toBe('0.3');
  });

  it('supports math functions, constants, factorial, and base conversions', () => {
    expect(evaluateMath('floor(3.9) + ceil(1.1)')).toBe('5');
    expect(evaluateMath('max(3, 19, 7)')).toBe('19');
    expect(evaluateMath('gcd(24, 36)')).toBe('12');
    expect(evaluateMath('lcm(4, 6)')).toBe('12');
    expect(evaluateMath('5!')).toBe('120');
    expect(evaluateMath('base(255, 16)')).toBe('ff');
    expect(evaluateMath('frombase("ff", 16)')).toBe('255');
    expect(evaluateMath('round(pi, 2)')).toBe('3.14');
  });

  it('rejects unsafe or invalid expressions without eval', () => {
    expect(() => evaluateMath('process.exit(1)')).toThrow();
    expect(() => evaluateMath('window.alert(1)')).toThrow();
    expect(() => evaluateMath('1 + (2')).toThrow();
  });
});

describe('decimal comparison helpers', () => {
  it('parses scientific and large decimals cleanly', () => {
    expect(toPlainDecimal('1e3')).toBe('1000');
    expect(toPlainDecimal('001.500')).toBe('1.5');
    expect(toPlainDecimal('')).toBe('0');
    expect(toPlainDecimal('abc')).toBeNull();
    expect(compareDecimals('1.50', '1.5')).toBe(0);
    expect(compareDecimals('1000', '999.999')).toBe(1);
    expect(compareDecimals('-10', '-2')).toBe(-1);
  });
});
