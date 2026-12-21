// Shared by the Discord shell, Studio, Games and Fish. One instance per
// EditorRoom, never shared between tabs or persisted in browser storage.
const cursorPattern = /^(?:0|[0-9a-f]{24})$/;
type Resume = {session_id: string, generation: number};

export function alphaActivity(url: string): boolean {
  return import.meta.env.VITE_GATEWAY_ALPHA === '1'
    && /^https:\/\/\d+\.discordsays\.com$/.test(window.location.origin)
    && url === 'wss://' + window.location.host + '/.proxy/gateway';
}

export class GatewayRecovery {
  private token?: string;
  private resume?: Resume;
  private requested = false;
  private wantsPresence = false;
  private presence = false;
  private cursor?: string;
  private pending?: string;
  private listeners = new Set<(cursor?: string) => void>();

  identify(token: string | null, hello: Record<string, unknown> = {}): Record<string, unknown> {
    if (!token || token !== this.token) this.clear();
    this.requested = Array.isArray(hello.capabilities) && hello.capabilities.includes('resume_v1');
    this.wantsPresence = Array.isArray(hello.capabilities) && hello.capabilities.includes('presence_v1');
    this.token = this.requested || this.wantsPresence ? token ?? undefined : undefined;
    const resume = this.requested ? this.resume : undefined;
    // A dropped handshake may have advanced the generation. Never retry an
    // unconfirmed claim. The authenticated fallback receives a fresh snapshot.
    this.resume = undefined;
    return {
      ...hello, op: 'hello', token,
      ...(resume ? {resume} : {}),
      ...(resume && this.wantsPresence && this.cursor ? {friends_cursor: this.cursor} : {}),
    };
  }

  ready(message: Record<string, unknown>): void {
    const {capabilities, session_id, generation, resumed} = message;
    const accepted = Array.isArray(capabilities) ? capabilities : [];
    this.presence = this.wantsPresence && accepted.includes('presence_v1');
    this.resume = this.requested && accepted.includes('resume_v1') && typeof resumed === 'boolean'
      && typeof session_id === 'string' && /^[a-zA-Z0-9_-]{24}$/.test(session_id)
      && typeof generation === 'number' && Number.isSafeInteger(generation) && generation > 0
      ? {session_id, generation} : undefined;
    if (!this.presence || !this.resume || !resumed) this.cursor = undefined;
  }

  replaced(code: number): boolean {
    return this.requested && code === 4010;
  }

  presenceFor(token: string | null): boolean {
    return this.presence && !!token && this.token === token;
  }

  disconnect(): void {
    this.presence = false;
    this.pending = undefined;
    for (const finish of this.listeners) finish();
  }

  clear(): void {
    this.disconnect();
    this.token = this.cursor = this.resume = undefined;
    this.requested = this.wantsPresence = false;
  }

  invalidate(cursor: string): void {
    if (!this.presence || !cursorPattern.test(cursor) || this.cursor === cursor) return;
    this.cursor = cursor;
    if (!this.listeners.size) this.pending = cursor;
    for (const finish of this.listeners) finish(cursor);
  }

  // Coalesce changes between polls. The provider fetches an authorized
  // snapshot and its ordinary visibility timer still refreshes after gaps.
  wait(since: string, signal: AbortSignal): Promise<{cursor: string}> {
    const pending = this.pending;
    this.pending = undefined;
    if (pending && pending !== since) return Promise.resolve({cursor: pending});
    return new Promise(resolve => {
      const finish = (cursor = since) => {
        this.listeners.delete(finish);
        signal.removeEventListener('abort', cancel);
        window.clearTimeout(timer);
        resolve({cursor});
      };
      const cancel = () => finish();
      const timer = window.setTimeout(cancel, 20_000);
      signal.addEventListener('abort', cancel, {once: true});
      this.listeners.add(finish);
    });
  }
}
