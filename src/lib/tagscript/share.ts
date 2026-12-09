export interface SandboxSharePayload {
  code?: string,
  args?: string,
}

const MAX_SHARE_LENGTH = 32768;

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToBytes(encoded: string): Uint8Array {
  const padded = encoded.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((encoded.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export function encodeSandboxShareHash(payload: SandboxSharePayload): string {
  const params = new URLSearchParams();
  if (payload.code !== undefined) {
    const bytes = new TextEncoder().encode(payload.code);
    params.set('code', bytesToBase64Url(bytes));
  }
  if (payload.args) {
    const bytes = new TextEncoder().encode(payload.args);
    params.set('args', bytesToBase64Url(bytes));
  }
  const str = params.toString();
  return (str) ? `#${str}` : '';
}

export function decodeSandboxShareHash(hash: string): SandboxSharePayload | null {
  const cleaned = hash.replace(/^#/, '').trim();
  if (!cleaned || MAX_SHARE_LENGTH < cleaned.length) {
    return null;
  }
  const params = new URLSearchParams(cleaned);
  const rawCode = params.get('code');
  const rawArgs = params.get('args');
  if (rawCode === null && rawArgs === null) {
    return null;
  }
  try {
    const result: SandboxSharePayload = {};
    if (rawCode !== null) {
      result.code = new TextDecoder().decode(base64UrlToBytes(rawCode));
    }
    if (rawArgs !== null) {
      result.args = new TextDecoder().decode(base64UrlToBytes(rawArgs));
    }
    return result;
  } catch {
    return null;
  }
}

export interface BracketDiagnostic {
  balanced: boolean,
  unclosedCount: number,
  extraCloseCount: number,
  firstIssueLine?: number,
  firstIssueColumn?: number,
  issueKind?: 'unclosed' | 'extra-close',
}

export function checkBracketBalance(script: string): BracketDiagnostic {
  const openStack: Array<{line: number, column: number}> = [];
  let line = 1;
  let column = 1;

  for (let i = 0; i < script.length; i++) {
    const ch = script[i];
    if (ch === '\\' && i + 1 < script.length) {
      const next = script[i + 1];
      if (next === '{' || next === '}' || next === '|') {
        i++;
        column += 2;
        continue;
      }
    }
    if (ch === '\n') {
      line++;
      column = 1;
      continue;
    }
    if (ch === '{') {
      openStack.push({line, column});
    } else if (ch === '}' && openStack.length) {
      openStack.pop();
    }
    column++;
  }

  if (!openStack.length) {
    return {balanced: true, unclosedCount: 0, extraCloseCount: 0};
  }
  const firstOpen = openStack[openStack.length - 1];
  return {
    balanced: false,
    unclosedCount: openStack.length,
    extraCloseCount: 0,
    firstIssueLine: firstOpen.line,
    firstIssueColumn: firstOpen.column,
    issueKind: 'unclosed',
  };
}
