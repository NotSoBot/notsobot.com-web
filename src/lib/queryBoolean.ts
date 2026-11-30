// A yes/no query parameter, read the way nsb.gg reads its own (nsb.gg-web worker/utils `InputTypes.boolean`): `true`,
// `1`, `yes`, `ok` and `okay` are yes, `false`, `0` and `no` are no, any case. Anything else, an empty value (a bare
// `?quick`) and a missing one are neither. Links the sites make still write `1` or `true`, this is what they accept
const TRUE_VALUES: ReadonlyArray<string> = ['true', '1', 'yes', 'ok', 'okay'];
const FALSE_VALUES: ReadonlyArray<string> = ['false', '0', 'no'];

// yes, no, or null when it says neither (a filter's "any")
export function parseQueryBoolean(value: string | null | undefined): boolean | null {
  if (value === null || value === undefined) {
    return null;
  }
  const lowered = value.toLowerCase();
  if (TRUE_VALUES.includes(lowered)) {
    return true;
  }
  if (FALSE_VALUES.includes(lowered)) {
    return false;
  }
  return null;
}

// a flag that's `defaultValue` unless the value says otherwise
export function queryFlag(value: string | null | undefined, defaultValue = false): boolean {
  return parseQueryBoolean(value) ?? defaultValue;
}
