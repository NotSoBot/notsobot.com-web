import { describe, expect, it, vi } from 'vitest';

import { activityContextQuery, createEditorApi } from './api';


describe('activityContextQuery', () => {
  it('omits empty, null, undefined, and malformed referrer_id values', () => {
    expect(activityContextQuery()).toEqual({referrer_id: undefined, custom_id: undefined});
    expect(activityContextQuery({referrerId: null, customId: null})).toEqual({referrer_id: undefined, custom_id: undefined});
    expect(activityContextQuery({referrerId: '', customId: ''})).toEqual({referrer_id: undefined, custom_id: undefined});
    expect(activityContextQuery({referrerId: '   ', customId: '   '})).toEqual({referrer_id: undefined, custom_id: undefined});
    expect(activityContextQuery({referrerId: 'null'})).toEqual({referrer_id: undefined, custom_id: undefined});
    expect(activityContextQuery({referrerId: 'undefined'})).toEqual({referrer_id: undefined, custom_id: undefined});
    expect(activityContextQuery({referrerId: 'app_launcher'})).toEqual({referrer_id: undefined, custom_id: undefined});
    expect(activityContextQuery({referrerId: '123456789012345678901'})).toEqual({referrer_id: undefined, custom_id: undefined});
  });

  it('keeps valid 1-20 digit snowflakes (trimmed) and trims/caps custom_id to 128 chars', () => {
    expect(activityContextQuery({referrerId: ' 123456789012345678 ', customId: '  promo:discord_play  '}))
      .toEqual({referrer_id: '123456789012345678', custom_id: 'promo:discord_play'});
    expect(activityContextQuery({referrerId: '1', customId: 'a'.repeat(200)}))
      .toEqual({referrer_id: '1', custom_id: 'a'.repeat(128)});
  });

  it('forwards sanitized query options in api.activity and api.appChannel', async () => {
    const request = vi.fn(async () => ({}) as never);
    const api = createEditorApi(request);

    await api.activity('i-123', {referrerId: 'null', customId: ' invite:abc '});
    expect(request).toHaveBeenLastCalledWith('/activity/instances/i-123', {
      query: {referrer_id: undefined, custom_id: 'invite:abc'},
    });

    await api.appChannel({referrerId: ' 9876543210 ', customId: '   '});
    expect(request).toHaveBeenLastCalledWith('/activity/app-channel', {
      query: {referrer_id: '9876543210', custom_id: undefined},
    });
  });
});
