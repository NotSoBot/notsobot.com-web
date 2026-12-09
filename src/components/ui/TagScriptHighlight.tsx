import { memo, useMemo } from 'react';

import { findMatchingBrackets, tokenizeTagScript, type TokenKind } from '@/lib/tagscript';

// Color-only palette (no font-weight, font-style, padding, or letter-spacing changes) so
// <pre> backdrop metrics stay 100% identical to a transparent <textarea> overlay.
const TOKEN_CLASS: Record<TokenKind, string> = {
  text: 'text-fg',
  'bracket-0': 'text-[#cfb172]',
  'bracket-1': 'text-[#7cb8db]',
  'bracket-2': 'text-[#6ec98e]',
  'bracket-3': 'text-[#e39a7b]',
  'bracket-unclosed': 'rounded-[2px] bg-[#d94854]/25 text-[#f2949c]',
  'fn-control': 'text-[#f0bc5e]',
  'fn-storage': 'text-[#c4a7f7]',
  'fn-output': 'text-[#6ec98e]',
  'fn-bot': 'text-[#e69682]',
  'fn-builtin': 'text-[#7cb8db]',
  'fn-unknown': 'text-[#909099]',
  colon: 'text-[#909099]',
  splitter: 'text-[#cfb172]',
  clause: 'text-[#f0bc5e]',
  escape: 'text-[#e39a7b]',
  comment: 'text-[#7b7b86]',
  ignore: 'text-[#a3b0c2]',
  'json-key': 'text-[#8fc7e8]',
  'json-string': 'text-[#a7d7b8]',
  'json-literal': 'text-[#e6b87d]',
};

export const TagScriptHighlight = memo(function TagScriptHighlight({
  code,
  cursorOffset,
  trailingNewlineSpacer = false,
}: {
  code: string,
  cursorOffset?: number,
  // `<textarea>` reserves a full line below a trailing `\n`; `<pre>` needs a zero-width spacer to match scrollHeight
  trailingNewlineSpacer?: boolean,
}) {
  const tokens = useMemo(() => tokenizeTagScript(code), [code]);
  const matchPair = useMemo(
    () => (cursorOffset !== undefined ? findMatchingBrackets(code, cursorOffset) : null),
    [code, cursorOffset],
  );

  return (
    <>
      {tokens.map((tok) => {
        const isMatch = Boolean(
          matchPair &&
          ((tok.start <= matchPair[0] && matchPair[0] < tok.end) ||
            (tok.start <= matchPair[1] && matchPair[1] < tok.end)),
        );
        return (
          <span
            key={tok.start}
            className={isMatch ? `${TOKEN_CLASS[tok.kind]} bg-[#a38546]/30` : TOKEN_CLASS[tok.kind]}
          >
            {tok.text}
          </span>
        );
      })}
      {(trailingNewlineSpacer && code.endsWith('\n')) ? '\u200b' : null}
    </>
  );
});
