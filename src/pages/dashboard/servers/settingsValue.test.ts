import { afterEach, describe, expect, it, vi } from 'vitest';

import { renderHook, unmountAll } from '@/test/renderHook';

import { useReplacedFromOutside } from './settingsValue';


afterEach(() => unmountAll());


describe('useReplacedFromOutside', () => {
  type Props = {value: Array<number>};

  const mount = (initial: Array<number>) => {
    const onChange = vi.fn();
    const onReplaced = vi.fn();
    const hook = renderHook(({ value }: Props) => useReplacedFromOutside(value, onChange, onReplaced), {initialProps: {value: initial}});
    return {...hook, onChange, onReplaced};
  };

  it('does nothing on the first render', () => {
    const { onReplaced } = mount([1, 2]);
    expect(onReplaced).not.toHaveBeenCalled();
  });

  it('forwards edits and does not count its own edit coming back as a replacement', () => {
    const { result, rerender, onChange, onReplaced } = mount([1, 2]);
    result.current([1, 2, 3]);
    expect(onChange).toHaveBeenCalledWith([1, 2, 3]);
    rerender({value: [1, 2, 3]});
    expect(onReplaced).not.toHaveBeenCalled();
  });

  it('does not count an edit back to the saved list, then the saved list itself, as a replacement', () => {
    const saved = [1, 2];
    const { result, rerender, onReplaced } = mount(saved);
    result.current([1, 2, 3]);
    rerender({value: [1, 2, 3]});
    result.current([1, 2]);
    rerender({value: saved});
    expect(onReplaced).not.toHaveBeenCalled();
  });

  it('counts a list sorted by the api after a save as a replacement', () => {
    const { result, rerender, onReplaced } = mount([1]);
    result.current([5, 2]);
    rerender({value: [5, 2]});
    rerender({value: [2, 5]});
    expect(onReplaced).toHaveBeenCalledTimes(1);
  });

  it('counts Discard putting back the saved list as a replacement', () => {
    const { result, rerender, onReplaced } = mount([1]);
    result.current([1, 2]);
    rerender({value: [1, 2]});
    rerender({value: [1]});
    expect(onReplaced).toHaveBeenCalledTimes(1);
  });

  it('does not count a refetch that holds the same list as a replacement', () => {
    const { rerender, onReplaced } = mount([1, 2]);
    rerender({value: [1, 2]});
    expect(onReplaced).not.toHaveBeenCalled();
  });
});
