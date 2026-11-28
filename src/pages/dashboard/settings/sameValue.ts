// What a settings form holds is what the api sends: strings, numbers, booleans, null, and arrays / plain objects of those
// (auto-embed sites, the warning ladder, auto-warn rules and their exemptions). `useDraft` tells an edit from the saved
// value with this, so an array or object edited back to what's saved isn't an unsaved change.


// whether two settings values hold the same thing (key order doesn't matter, array order does)
export function sameValue(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) {
    return true;
  }
  if (Array.isArray(a) || Array.isArray(b)) {
    return Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((item, index) => sameValue(item, b[index]));
  }
  if (!isPlainObject(a) || !isPlainObject(b)) {
    return false;
  }
  const keys = Object.keys(a);
  return keys.length === Object.keys(b).length && keys.every((key) => Object.hasOwn(b, key) && sameValue(a[key], b[key]));
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && Object.getPrototypeOf(value) === Object.prototype;
}
