import { describe, expect, it } from 'vitest';

import { EVENT_PATH_LIMIT, EVENT_TEXT_LIMIT, eventPath, eventText } from './analyticsData';


describe('eventText', () => {
  it('trims, lowercases and collapses spaces', () => {
    expect(eventText('  Deep   FRY ')).toBe('deep fry');
  });

  it('takes out ids, emails and ip addresses', () => {
    expect(eventText('ban 123456789012345678')).toBe('ban <id>');
    expect(eventText('me@example.com avatar')).toBe('<email> avatar');
    expect(eventText('ping 192.168.0.1')).toBe('ping <ip>');
    expect(eventText('ping 2001:db8:85a3::8a2e:370:7334')).not.toContain('2001:db8:85a3');
    // short numbers are fine, commands have them
    expect(eventText('b1 8ball')).toBe('b1 8ball');
  });

  it('cuts long text by characters', () => {
    expect(Array.from(eventText('a'.repeat(200)))).toHaveLength(EVENT_TEXT_LIMIT);
    expect(eventText('😀'.repeat(60))).toBe('😀'.repeat(EVENT_TEXT_LIMIT));
  });

  it('is empty for blank text', () => {
    expect(eventText('   ')).toBe('');
  });
});


describe('eventPath', () => {
  it('drops the language prefix', () => {
    expect(eventPath('/es/nope')).toBe('/nope');
    expect(eventPath('/pt/commands/x/y/z')).toBe('/commands/x/y/z');
  });

  it('sends dashboard pages as their route', () => {
    expect(eventPath('/dashboard/communities/123456789012345678/discord/music')).toBe('/dashboard/communities/:communityId/discord/music');
  });

  it('takes ids, emails and ips out of public paths', () => {
    expect(eventPath('/tags/directory/123456789012345678/x')).toBe('/tags/directory/:id/x');
    expect(eventPath('/users/me%40example.com')).toBe('/users/:email');
    expect(eventPath('/Old-Page/10.0.0.1')).toBe('/old-page/:ip');
  });

  it('cuts long paths', () => {
    expect(eventPath(`/${'a'.repeat(300)}`)).toHaveLength(EVENT_PATH_LIMIT);
  });

  it('keeps a malformed escape as it is', () => {
    expect(eventPath('/bad%E0%A4%A')).toBe('/bad%e0%a4%a');
  });
});
