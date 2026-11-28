import { useEffect, useRef } from 'react';

import { sameValue } from '../settings/sameValue';


// For a list editor whose rows are keyed by index (the warning ladder, auto-warn rules) and that keeps per-row state of its
// own (which rows are open, which fields were left): the list can be replaced from outside, by a save (the api sorts it)
// or Discard, and then index 2 is another row. `onReplaced` runs when `value` comes back holding something this editor
// didn't send; edits go out through the returned `emit` instead of `onChange` directly
export function useReplacedFromOutside<T>(value: T, onChange: (value: T) => void, onReplaced: () => void): (value: T) => void {
  const emitted = useRef(value);
  const latestOnReplaced = useRef(onReplaced);
  latestOnReplaced.current = onReplaced;
  useEffect(() => {
    if (!sameValue(value, emitted.current)) {
      latestOnReplaced.current();
    }
    emitted.current = value;
  }, [value]);
  return (next: T) => {
    emitted.current = next;
    onChange(next);
  };
}
