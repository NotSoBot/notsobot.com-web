import { useCallback, useEffect, useState, type RefObject } from 'react';


export interface HorizontalScrollEdges {
  left: boolean,
  right: boolean,
}

/**
 * Tracks whether a horizontally scrollable container has overflowing content to the left or right.
 */
export function useHorizontalScrollEdges(ref: RefObject<HTMLElement | null>, resetKey?: string | number): HorizontalScrollEdges {
  const [ edges, setEdges ] = useState<HorizontalScrollEdges>({left: false, right: false});

  const measure = useCallback(() => {
    const element = ref.current;
    if (!element) {
      setEdges({left: false, right: false});
      return;
    }
    const left = element.scrollLeft > 8;
    const right = element.scrollLeft + element.clientWidth < element.scrollWidth - 8;
    setEdges((prev) => (prev.left === left && prev.right === right) ? prev : {left, right});
  }, [ref]);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }
    measure();
    element.addEventListener('scroll', measure, {passive: true});
    const observer = (typeof ResizeObserver === 'function') ? new ResizeObserver(measure) : null;
    observer?.observe(element);
    return () => {
      element.removeEventListener('scroll', measure);
      observer?.disconnect();
    };
  }, [ref, measure, resetKey]);

  return edges;
}

/**
 * Tracks whether a horizontally scrollable container still has hidden content to the right,
 * so edge scroll fades only render while scrolling right is actually possible.
 */
export function useCanScrollRight(ref: RefObject<HTMLElement | null>, resetKey?: string | number): boolean {
  return useHorizontalScrollEdges(ref, resetKey).right;
}

/**
 * Tracks whether a vertically scrollable container has hidden content below the current scroll fold.
 */
export function useCanScrollDown(ref: RefObject<HTMLElement | null>, resetKey?: string | number): boolean {
  const [ canScrollDown, setCanScrollDown ] = useState(false);

  const measure = useCallback(() => {
    const element = ref.current;
    if (!element) {
      setCanScrollDown(false);
      return;
    }
    setCanScrollDown(element.scrollTop + element.clientHeight < element.scrollHeight - 2);
  }, [ref]);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }
    measure();
    element.addEventListener('scroll', measure, {passive: true});
    const observer = (typeof ResizeObserver === 'function') ? new ResizeObserver(measure) : null;
    observer?.observe(element);
    return () => {
      element.removeEventListener('scroll', measure);
      observer?.disconnect();
    };
  }, [ref, measure, resetKey]);

  return canScrollDown;
}
