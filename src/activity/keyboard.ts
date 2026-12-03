// A phone's on-screen keyboard over the Activity. The page is laid out in 100dvh less Discord's safe areas
// (activity.html), and neither moves when the keyboard comes up: the visible part (`visualViewport`) shrinks instead, and
// Discord's bottom inset can count the keyboard on top of that, so a full-height screen (the games iframe: Linux's
// desk with a terminal) was squeezed into a sliver or panned off the top. While a text field has the keyboard up, the
// page fits the visible part instead: `html[data-keyboard]` with `--visible-top`/`--visible-bottom` (activity.html's
// styles), no bottom inset (the keyboard covers the home bar), the page not scrolled. Without the keyboard nothing
// changes


// how much shorter than the tallest the page has been (at this width) the visible part has to be to count as a
// keyboard: more than a browser bar, less than any phone keyboard
const KEYBOARD_MIN_HEIGHT = 120;

const TEXT_INPUT_TYPES = new Set(['', 'text', 'search', 'email', 'url', 'tel', 'password', 'number']);


// the focused element, down through same-origin iframes (the games half's terminal is its own document's)
function deepActiveElement(): Element | null {
  let element: Element | null = document.activeElement;
  while (element?.tagName === 'IFRAME') {
    let inner: Element | null | undefined;
    try {
      inner = (element as HTMLIFrameElement).contentDocument?.activeElement;
    } catch {
      // another origin's frame (a dev setup): its focus isn't readable
      return element;
    }
    if (!inner) {
      break;
    }
    element = inner;
  }
  return element;
}

// whether the focused element is one a phone's keyboard comes up for (a terminal's hidden textarea included)
function typing(): boolean {
  const element = deepActiveElement();
  if (!element) {
    return false;
  }
  if (element.tagName === 'TEXTAREA') {
    return true;
  }
  if (element.tagName === 'INPUT') {
    return TEXT_INPUT_TYPES.has((element as HTMLInputElement).type);
  }
  return (element as HTMLElement).isContentEditable === true;
}


export function fitToKeyboard(): void {
  const viewport = window.visualViewport;
  if (!viewport) {
    return;
  }
  const root = document.documentElement;
  let width = 0;
  let tallest = 0;
  let frame = 0;

  const fit = () => {
    frame = 0;
    if (window.innerWidth !== width) {
      // turned (or resized sideways): the tallest so far was another shape's
      width = window.innerWidth;
      tallest = 0;
    }
    // the tallest the page has been: the layout viewport, or what it was before Discord shrank the webview itself
    tallest = Math.max(tallest, window.innerHeight, viewport.height);
    const up = typing() && tallest - viewport.height > KEYBOARD_MIN_HEIGHT;
    if (!up) {
      if (root.hasAttribute('data-keyboard')) {
        root.removeAttribute('data-keyboard');
        root.style.removeProperty('--visible-top');
        root.style.removeProperty('--visible-bottom');
      }
      return;
    }
    if (window.scrollX || window.scrollY) {
      window.scrollTo(0, 0);
    }
    root.style.setProperty('--visible-top', `${Math.max(0, Math.round(viewport.offsetTop))}px`);
    root.style.setProperty('--visible-bottom', `${Math.round(viewport.offsetTop + viewport.height)}px`);
    root.setAttribute('data-keyboard', '');
  };
  const schedule = () => {
    if (!frame) {
      frame = window.requestAnimationFrame(fit);
    }
  };
  const onTurn = () => {
    width = 0;
    tallest = 0;
    schedule();
  };

  viewport.addEventListener('resize', schedule);
  viewport.addEventListener('scroll', schedule);
  window.addEventListener('resize', schedule);
  window.screen?.orientation?.addEventListener?.('change', onTurn);
  const orientationObserver = (typeof MutationObserver !== 'undefined')
    ? new MutationObserver(onTurn)
    : null;
  orientationObserver?.observe(root, {attributes: true, attributeFilter: ['data-orientation']});
  // focus moving between fields (and out of them, the keyboard going down) inside this page; a focus change inside the
  // games iframe doesn't reach here, but the keyboard opening or closing for it resizes the visible part
  window.addEventListener('focusin', schedule);
  window.addEventListener('focusout', schedule);
  fit();
}
