import { describe, expect, it } from 'vitest';

import { missingHalfMapping } from './missingHalf';


describe('missingHalfMapping', () => {
  it('identifies the studio half for /studio paths', () => {
    for (const pathname of ['/studio/', '/studio', '/studio/editor']) {
      expect(missingHalfMapping(pathname)).toEqual({
        half: 'studio',
        mapping: '/studio → notsostudio.com/activity',
        title: 'The editor couldn’t load.',
      });
    }
  });

  it('identifies the fish half for /fish paths', () => {
    for (const pathname of ['/fish/', '/fish', '/fish/cove']) {
      expect(missingHalfMapping(pathname)).toEqual({
        half: 'fish',
        mapping: '/fish → notsofish.com/activity',
        title: 'Fishing couldn’t load.',
      });
    }
  });

  it('identifies the games half for /games paths and unknown fallbacks', () => {
    for (const pathname of ['/games/', '/games', '/unknown']) {
      expect(missingHalfMapping(pathname)).toEqual({
        half: 'games',
        mapping: '/games → notsogames.com/activity',
        title: 'The games couldn’t load.',
      });
    }
  });
});
