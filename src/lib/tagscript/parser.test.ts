import { describe, expect, it } from 'vitest';

import {
  checkBracketBalance,
  createEmptyStorage,
  decodeSandboxShareHash,
  encodeSandboxShareHash,
  runComponentScript,
  runTagScript,
  split,
  stringArguments,
  TAGSCRIPT_PRESETS,
  traverseJSON,
} from './index';

describe('TagScript helpers', () => {
  it('splits arguments while respecting nested brackets and escaped splitters', () => {
    expect(split('a|b|c')).toEqual(['a', 'b', 'c']);
    expect(split('a|{upper:b|c}|d')).toEqual(['a', '{upper:b|c}', 'd']);
    expect(split('a\\|b|c')).toEqual(['a|b', 'c']);
    expect(split('set|key|a|b|c', 3)).toEqual(['set', 'key', 'a|b|c']);
    expect(split('x|')).toEqual(['x', '']);
  });

  it('parses quoted and unquoted string arguments', () => {
    expect(stringArguments('one "two three" four')).toEqual(['one', 'two three', 'four']);
    expect(stringArguments('“smart quotes” plain')).toEqual(['smart quotes', 'plain']);
  });

  it('traverses JSON safely', () => {
    const obj = {items: [{'a.b': 'ok'}]};
    expect(traverseJSON(obj, 'items[0]["a.b"]')).toBe('ok');
    expect(traverseJSON(obj, '__proto__')).toBeUndefined();
  });
});

describe('runTagScript', () => {
  it('keeps shared identity separate from messaging-platform IDs', async () => {
    const script = '{notsospace.user.id}|{notsospace.community.id}|{userid}|{guildid}';
    const result = await runTagScript(script, {context: {platform: 'telegram', notsoUserId: '901', notsoCommunityId: '902'}});
    expect(result.text).toBe('901|902|439205512425504771|560595518129045504');
    const dm = await runTagScript('{or:{notsospace.community.id}|personal}|{guildid}|{notsospace.community.name}|{notsospace.community.url}', {context: {server: {
      id: '42', name: 'DM', memberCount: 2, isDm: true,
    }}});
    expect(dm.text).toBe('personal|0||');
  });

  it('uses public Space links, optional handles and shared names', async () => {
    const script = [
      '{notsospace.user.name}', '{notsospace.user.handle}', '{notsospace.user.url}',
      '{notsospace.community.name}', '{notsospace.community.url}',
    ].join('|');
    const context = {notsoUserName: 'Sky', notsoUserHandle: 'sky', notsoUserId: '97', notsoCommunityName: 'Club', notsoCommunityId: '98'};
    expect((await runTagScript(script, {context})).text).toBe('Sky|sky|https://notso.space/@sky|Club|https://notso.space/s/98');
    expect((await runTagScript(script, {context: {...context, notsoUserHandle: ''}})).text).toContain('|https://notso.space/u/97|');
    expect((await runTagScript(script, {context: {...context, notsoProfileHidden: true, notsoCommunityPublic: false}})).text).toBe('Sky|||Club|');
  });

  it('evaluates nested functions, case-insensitive names, and passthrough unknown functions', async () => {
    const res = await runTagScript('{UPPER:{user}} {notafn:hi} {unclosed');
    expect(res.text).toBe('CAKE {notafn:hi} {unclosed');
    expect(res.error).toBeNull();
  });

  it('handles escaping, {ignore}, {note}, and {newline} trimming behavior', async () => {
    const res = await runTagScript('\\{user} {ignore:{upper:raw}} {note:secret}a{newline:2}b');
    expect(res.text).toBe('{user} {upper:raw} a\n\nb');
  });

  it('evaluates arguments and safe arguments', async () => {
    const res = await runTagScript('{argslen}:{arg:0}:{arg:-1}:{args:1}|{argsafe:0}', {
      args: 'a|b "hello world" tail',
    });
    expect(res.text).toBe('3:a|b:tail:hello world tail|a\\|b');
  });

  it('evaluates lazy {if}, {and}, {or}, {iferror}, and {foreach}', async () => {
    const res = await runTagScript([
      '{if:1.50|~|1.5|then:{set:a|yes}|else:{set:a|no}|finally:!}',
      '{if:hello world|?|world$|then:matched}',
      '{and:ok|done}',
      '{or:|fallback}',
      '{iferror:{error:boom}|caught:{get:error}}',
      '{foreach:["x","y"]|{get:idx}={get:valuex};}',
      '{get:a}',
    ].join(' '), {args: ''});
    expect(res.text).toBe('! matched done fallback caught:boom 0=x;1=y; yes');
  });

  it('prevents prototype leakage via {get:constructor}', async () => {
    const res = await runTagScript('{get:constructor|safe}');
    expect(res.text).toBe('safe');
  });

  it('persists 4-scope storage across runs and enforces 5-key limit', async () => {
    const storage = createEmptyStorage();
    const first = await runTagScript('{setuser:count|{math:{getuser:count|0}+1}}{getuser:count}', {storage});
    expect(first.text).toBe('1');
    const second = await runTagScript('{setuser:count|{math:{getuser:count|0}+1}}{getuser:count}', {storage: first.storage});
    expect(second.text).toBe('2');

    const overflow = await runTagScript(
      '{setglobal:a|1}{setglobal:b|2}{setglobal:c|3}{setglobal:d|4}{setglobal:e|5}{setglobal:f|6}',
    );
    expect(overflow.error).toContain('max of 5');
  });

  it('builds embeds, components v2, pages, and attachments, and runs component button scripts', async () => {
    const initial = await runTagScript(TAGSCRIPT_PRESETS.find((p) => p.id === 'components')!.script);
    expect(initial.error).toBeNull();
    expect(initial.components?.components.length).toBe(1);
    const container = initial.components!.components[0];
    const button = container.components[2].components[0];
    expect(button.label).toBe('+1 Click');

    const afterClick = await runComponentScript(button.run, initial, {
      rawScript: TAGSCRIPT_PRESETS.find((p) => p.id === 'components')!.script,
    });
    expect(afterClick.error).toBeNull();
    expect(afterClick.variables.clicks).toBe('1');
    expect(afterClick.components?.components[0].components[0].content).toContain('Clicked **1** time(s)');
  });

  it('handles {exit} and {exitsilent}', async () => {
    const exited = await runTagScript('{embedjson:{"title":"hi"}}before{exit:stopped}after');
    expect(exited.exited).toBe(true);
    expect(exited.text).toBe('stopped');
    expect(exited.embeds).toHaveLength(0);

    const silent = await runTagScript('before{exitsilent:!}after');
    expect(silent.exited).toBe(true);
    expect(silent.exitedSilent).toBe(true);
    expect(silent.text).toBe('before!');
  });

  it('supports custom mocks and reports simulated bot-only functions', async () => {
    const sim = await runTagScript('{request:{"method":"GET","url":"https://example.com"}}');
    expect(sim.notices).toHaveLength(1);
    expect(sim.notices[0].reason).toBe('bot-only');
    expect(JSON.parse(sim.text).ok).toBe(true);

    const mocked = await runTagScript('{request:{"method":"GET","url":"https://example.com"}}', {
      mocks: {request: '{"custom":42}'},
    });
    expect(mocked.text).toBe('{"custom":42}');
    expect(mocked.notices[0].reason).toBe('mocked');
  });

  it('runs every built-in preset cleanly without errors', async () => {
    for (const preset of TAGSCRIPT_PRESETS) {
      const res = await runTagScript(preset.script, {
        args: preset.args,
        storage: preset.initialStorage ? {user: {...preset.initialStorage.user}, channel: {}, server: {}, global: {}} : undefined,
      });
      expect(res.error, `preset ${preset.id}`).toBeNull();
    }
  });
});

describe('share hash & bracket balance', () => {
  it('roundtrips UTF-8 code and args in URL hash', () => {
    const hash = encodeSandboxShareHash({code: '🎲 {upper:hola ñ}', args: '1 2'});
    expect(decodeSandboxShareHash(hash)).toEqual({code: '🎲 {upper:hola ñ}', args: '1 2'});
  });

  it('detects unclosed brackets and ignores escaped ones', () => {
    expect(checkBracketBalance('\\{ok} {upper:hi}').balanced).toBe(true);
    const unclosed = checkBracketBalance('hello\n{upper:hi');
    expect(unclosed.balanced).toBe(false);
    expect(unclosed.issueKind).toBe('unclosed');
    expect(unclosed.firstIssueLine).toBe(2);
  });
});
