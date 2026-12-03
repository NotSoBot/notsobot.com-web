import { afterEach, describe, expect, it, vi } from 'vitest';

import { tokenStorage } from '@/auth/tokenStorage';

import {
  collectConsoleSecrets,
  evaluateOwnerJs,
  formatConsoleValue,
  redactSecrets,
} from './ownerConsole';


describe('ownerConsole', () => {
  afterEach(() => {
    tokenStorage.clear();
    window.localStorage.clear();
    delete (window as unknown as {config?: unknown}).config;
    delete (window as unknown as {__probe?: unknown}).__probe;
    delete (window as unknown as {__nsbActivityShell?: unknown}).__nsbActivityShell;
  });

  describe('native eval path', () => {
    it('evaluates expressions, multi-statement blocks, await, $_, and captures console output', async () => {
      (window as unknown as {config?: unknown}).config = {discord: true, build: 42};
      const captured: Array<{level: string, args: ReadonlyArray<unknown>}> = [];

      const r1 = await evaluateOwnerJs('window.config', {win: window});
      expect(r1).toEqual({ok: true, value: {discord: true, build: 42}, mode: 'native'});

      const r2 = await evaluateOwnerJs('const a = 2; a + 5', {win: window});
      expect(r2).toEqual({ok: true, value: 7, mode: 'native'});

      const r3 = await evaluateOwnerJs('await Promise.resolve($_ * 3)', {
        win: window,
        lastValue: 7,
      });
      expect(r3).toEqual({ok: true, value: 21, mode: 'native'});

      const r4 = await evaluateOwnerJs('console.log("hi", 123); ({ok: true})', {
        win: window,
        onConsole: (level, args) => captured.push({level, args}),
      });
      expect(r4).toEqual({ok: true, value: {ok: true}, mode: 'native'});
      expect(captured).toEqual([{level: 'log', args: ['hi', 123]}]);

      const rErr = await evaluateOwnerJs('throw new Error("boom")', {win: window});
      expect(rErr.ok).toBe(false);
      if (!rErr.ok) {
        expect(rErr.mode).toBe('native');
        expect(rErr.error).toContain('Error: boom');
      }
    });
  });

  describe('CSP-blocked fallback path', () => {
    function makeCspWindow(): Window {
      const docMock = {
        createElement(this: unknown, tag: string) {
          if (this !== docMock) {
            throw new TypeError('Illegal invocation');
          }
          return {tagName: tag.toUpperCase()};
        },
      };
      const fakeWin: Record<string, unknown> = {
        config: {discordApp: true, discordSdk: 2, otherKey: 'keep'},
        document: docMock,
        location: {origin: 'https://example.discordsays.com'},
        Object,
        Promise,
        RegExp,
        Array,
        console,
        eval: vi.fn(() => {
          throw new EvalError("Refused to evaluate a string as JavaScript because 'unsafe-eval' is not an allowed source of script.");
        }),
      };
      fakeWin.window = fakeWin;
      fakeWin.globalThis = fakeWin;
      fakeWin.self = fakeWin;
      return fakeWin as unknown as Window;
    }

    it('falls back seamlessly when eval throws EvalError and supports inspection expressions', async () => {
      const win = makeCspWindow();

      const rConfig = await evaluateOwnerJs('window.config', {win});
      expect(rConfig).toEqual({
        ok: true,
        value: {discordApp: true, discordSdk: 2, otherKey: 'keep'},
        mode: 'csp-fallback',
      });

      const rTypeof = await evaluateOwnerJs("typeof undeclaredThing === 'undefined'", {win});
      expect(rTypeof).toEqual({ok: true, value: true, mode: 'csp-fallback'});

      const rIn = await evaluateOwnerJs("'config' in window", {win});
      expect(rIn).toEqual({ok: true, value: true, mode: 'csp-fallback'});

      const rOpt = await evaluateOwnerJs('window.webkit?.messageHandlers?.test', {win});
      expect(rOpt).toEqual({ok: true, value: undefined, mode: 'csp-fallback'});

      const rFilter = await evaluateOwnerJs("Object.keys(window.config).filter(k => k.startsWith('dis'))", {win});
      expect(rFilter).toEqual({ok: true, value: ['discordApp', 'discordSdk'], mode: 'csp-fallback'});

      const rRegex = await evaluateOwnerJs("/dis/i.test('discord')", {win});
      expect(rRegex).toEqual({ok: true, value: true, mode: 'csp-fallback'});

      const rDom = await evaluateOwnerJs("document.createElement('div').tagName", {win});
      expect(rDom).toEqual({ok: true, value: 'DIV', mode: 'csp-fallback'});

      const rAwait = await evaluateOwnerJs('await Promise.resolve(99)', {win});
      expect(rAwait).toEqual({ok: true, value: 99, mode: 'csp-fallback'});

      const rStmt = await evaluateOwnerJs(`
        const items = [1, 2, 3];
        let sum = 0;
        for (const n of items) {
          if (n > 1) {
            sum += n;
          }
        }
        window.__probe = sum + 2;
        window.__probe
      `, {win});
      expect(rStmt).toEqual({ok: true, value: 7, mode: 'csp-fallback'});
      expect((win as unknown as {__probe?: number}).__probe).toBe(7);
    });
  });

  describe('secret redaction and safe formatting', () => {
    it('scrubs auth tokens, handles circular objects, and summarizes window cleanly', async () => {
      const secretToken = 'secret-bearer-token-123456';
      tokenStorage.set(secretToken);
      const secrets = collectConsoleSecrets(window);
      expect(secrets).toContain(secretToken);

      expect(redactSecrets(`auth=${secretToken}`, secrets)).toBe('auth=[redacted-token]');
      expect(formatConsoleValue({token: secretToken, nested: [secretToken]}, secrets)).toBe(
        '{ token: "[redacted-token]", nested: ["[redacted-token]"] }',
      );

      const errRes = await evaluateOwnerJs(`throw new Error("failed with ${secretToken}")`, {win: window});
      expect(errRes.ok).toBe(false);
      if (!errRes.ok) {
        expect(errRes.error).not.toContain(secretToken);
        expect(errRes.error).toContain('[redacted-token]');
      }

      const circular: Record<string, unknown> = {name: 'loop'};
      circular.self = circular;
      expect(formatConsoleValue(circular)).toBe('{ name: "loop", self: [Circular] }');

      const winFormatted = formatConsoleValue(window);
      expect(winFormatted).toMatch(/^\[Window .+ — \d+ own props; try Object\.keys\(window\)\]$/);
    });
  });
});
