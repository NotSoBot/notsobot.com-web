// Lightweight pub/sub so ActivityShell's `startPurchase` and `ENTITLEMENT_CREATE` can refresh cached `/users/@me`
// and `/users/@me/entitlements` in lazy-loaded settings screens without pulling `@tanstack/react-query` into the
// initial Activity shell bundle.

const listeners = new Set<() => void>();

export function notifyActivityPurchase(): void {
  listeners.forEach((listener) => listener());
}

export function onActivityPurchase(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
