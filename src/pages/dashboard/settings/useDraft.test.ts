import { act } from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import { renderHook, unmountAll } from '@/test/renderHook';

import { sameValue } from './sameValue';
import { useDraft } from './useDraft';


afterEach(() => unmountAll());


describe('sameValue', () => {
  it.each([
    ['equal strings', 'a', 'a', true],
    ['different strings', 'a', 'b', false],
    ['null and null', null, null, true],
    ['null and an empty array', null, [], false],
    ['0 and null', 0, null, false],
    ['NaN and NaN (a number field cleared)', NaN, NaN, true],
    ['arrays with the same items', ['reddit', 'x'], ['reddit', 'x'], true],
    ['arrays in another order', ['x', 'reddit'], ['reddit', 'x'], false],
    ['arrays of different lengths', ['x'], ['x', 'reddit'], false],
    ['objects with keys in another order', {a: 1, b: [1, 2]}, {b: [1, 2], a: 1}, true],
    ['objects with a different value', {a: 1, b: null}, {a: 1, b: 0}, false],
    ['objects with an extra key', {a: 1}, {a: 1, b: undefined}, false],
    ['nested rules', [{trigger: 'decoy', exempt: {permissions: '8', role_ids: ['1']}}], [{trigger: 'decoy', exempt: {permissions: '8', role_ids: ['1']}}], true],
    ['nested rules with another role', [{exempt: {role_ids: ['1']}}], [{exempt: {role_ids: ['2']}}], false],
    ['an array and an object', [], {}, false],
  ])('%s', (_name, a, b, expected) => {
    expect(sameValue(a, b)).toBe(expected);
    expect(sameValue(b, a)).toBe(expected);
  });
});


describe('useDraft', () => {
  type Saved = {auto_embed: Array<string> | null, personality: string | null};
  const mount = (saved: Saved) => renderHook(({ value }: {value: Saved}) => useDraft(value), {initialProps: {value: saved}});

  it('is clean again once a site is turned off and on again (a new array holding the saved sites)', () => {
    const { result } = mount({auto_embed: ['reddit', 'x'], personality: null});
    act(() => result.current.set('auto_embed', ['reddit']));
    expect(result.current.dirty).toBe(true);
    act(() => result.current.set('auto_embed', ['reddit', 'x']));
    expect(result.current.dirty).toBe(false);
    expect(result.current.changes).toEqual({});
  });

  it('is clean again once a rule added is removed (objects compared by what they hold)', () => {
    const rules = [{trigger: 'decoy', exempt: {role_ids: ['1']}}];
    const { result } = renderHook(() => useDraft({rules}));
    act(() => result.current.set('rules', [...rules, {trigger: 'spam', exempt: {role_ids: []}}]));
    expect(result.current.dirty).toBe(true);
    act(() => result.current.set('rules', [{trigger: 'decoy', exempt: {role_ids: ['1']}}]));
    expect(result.current.dirty).toBe(false);
  });

  it('lets a newer saved value through after an edit went back to the saved one, instead of bringing the old one back', () => {
    const { result, rerender } = mount({auto_embed: ['reddit', 'x'], personality: null});
    act(() => result.current.set('auto_embed', ['reddit']));
    act(() => result.current.set('auto_embed', ['reddit', 'x']));
    // another moderator changes the sites through the bot, and the refetch brings it in
    rerender({value: {auto_embed: ['reddit', 'x', 'tiktok'], personality: null}});
    expect(result.current.values.auto_embed).toEqual(['reddit', 'x', 'tiktok']);
    expect(result.current.dirty).toBe(false);
  });

  it('shows fresh saved values through while untouched', () => {
    const { result, rerender } = mount({auto_embed: null, personality: 'a'});
    rerender({value: {auto_embed: ['x'], personality: 'b'}});
    expect(result.current.values).toEqual({auto_embed: ['x'], personality: 'b'});
    expect(result.current.dirty).toBe(false);
  });

  it('keeps what was typed during a save when the save commits what it sent', () => {
    const { result, rerender } = mount({auto_embed: null, personality: 'a'});
    act(() => result.current.set('personality', 'b'));
    const sent = result.current.changes;
    act(() => result.current.set('auto_embed', ['x']));
    // the save of `personality: 'b'` lands
    rerender({value: {auto_embed: null, personality: 'b'}});
    act(() => result.current.commit(sent));
    expect(result.current.changes).toEqual({auto_embed: ['x']});
  });

  it('keeps a field typed over again during its own save', () => {
    const { result } = mount({auto_embed: null, personality: 'a'});
    act(() => result.current.set('personality', 'b'));
    const sent = result.current.changes;
    act(() => result.current.set('personality', 'bc'));
    act(() => result.current.commit(sent));
    expect(result.current.values.personality).toBe('bc');
    expect(result.current.dirty).toBe(true);
  });

  it('drops every edit on reset', () => {
    const { result } = mount({auto_embed: null, personality: 'a'});
    act(() => result.current.set('personality', 'b'));
    act(() => result.current.reset());
    expect(result.current.dirty).toBe(false);
  });
});
