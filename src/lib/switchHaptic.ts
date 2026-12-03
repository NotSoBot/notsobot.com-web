// iOS Safari / WKWebView (17.4+/18+) omits navigator.vibrate() but fires the Taptic Engine when a native
// <input type="checkbox" switch> is toggled via its <label> during a user gesture.

const SWITCH_ELEMENT_ID = 'nsb-ios-haptic-switch';

interface SwitchHapticEntry {
  input: HTMLInputElement,
  label: HTMLLabelElement,
}

const cachedEntries = new WeakMap<Document, SwitchHapticEntry>();

function stopBubble(event: Event): void {
  event.stopPropagation();
}

export function hasSwitchHapticAttribute(
  doc: Document | undefined = (typeof document !== 'undefined') ? document : undefined,
): boolean {
  if (!doc) {
    return false;
  }
  const probe = doc.createElement('input');
  probe.type = 'checkbox';
  return 'switch' in probe;
}

export function supportsSwitchHaptics(
  doc: Document | undefined = (typeof document !== 'undefined') ? document : undefined,
  nav: Navigator | undefined = (typeof navigator !== 'undefined') ? navigator : undefined,
): boolean {
  return Boolean(doc && nav && nav.maxTouchPoints > 0 && hasSwitchHapticAttribute(doc));
}

function getOrCreateSwitchEntry(doc: Document): SwitchHapticEntry | null {
  const existing = cachedEntries.get(doc);
  if (existing && existing.label.isConnected && existing.input.isConnected) {
    return existing;
  }
  const body = doc.body;
  if (!body) {
    return null;
  }

  const container = doc.createElement('div');
  container.setAttribute('aria-hidden', 'true');
  container.setAttribute('data-haptic-switch', '');
  Object.assign(container.style, {
    position: 'fixed',
    top: '0',
    left: '0',
    width: '1px',
    height: '1px',
    opacity: '0',
    pointerEvents: 'none',
    overflow: 'hidden',
    clipPath: 'inset(50%)',
    margin: '0',
    padding: '0',
    border: '0',
  });

  const input = doc.createElement('input');
  input.type = 'checkbox';
  input.id = SWITCH_ELEMENT_ID;
  input.setAttribute('switch', '');
  input.setAttribute('aria-hidden', 'true');
  input.tabIndex = -1;

  const label = doc.createElement('label');
  label.htmlFor = SWITCH_ELEMENT_ID;
  label.setAttribute('aria-hidden', 'true');
  label.tabIndex = -1;

  // Stop synthetic click/change events from bubbling to document/window outside-click listeners,
  // without calling preventDefault() so WebKit still triggers the Taptic Engine on toggle.
  label.addEventListener('click', stopBubble);
  input.addEventListener('click', stopBubble);
  input.addEventListener('input', stopBubble);
  input.addEventListener('change', stopBubble);

  container.appendChild(input);
  container.appendChild(label);
  body.appendChild(container);

  const entry: SwitchHapticEntry = {input, label};
  cachedEntries.set(doc, entry);
  return entry;
}

export function triggerSwitchHapticInDocument(
  doc: Document | undefined = (typeof document !== 'undefined') ? document : undefined,
): boolean {
  if (!doc?.body || !hasSwitchHapticAttribute(doc)) {
    return false;
  }
  const entry = getOrCreateSwitchEntry(doc);
  if (!entry) {
    return false;
  }
  const prevActive = doc.activeElement as HTMLElement | null;
  try {
    entry.label.click();
    if (
      doc.activeElement === entry.input
      && prevActive
      && prevActive !== entry.input
      && typeof prevActive.focus === 'function'
    ) {
      prevActive.focus({preventScroll: true});
    }
    return true;
  } catch {
    return false;
  }
}
