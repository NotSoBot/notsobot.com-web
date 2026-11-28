import { describe, expect, it } from 'vitest';

import { ApiRequestError } from '@/lib/api/client';
import { ApiErrorCodes } from '@/lib/api/types';

import { isTagNotFound } from './tagErrors';


const TABLE: Array<[string, unknown, boolean]> = [
  ['a 404', new ApiRequestError(404, null), true],
  ['an unknown tag code on another status', new ApiRequestError(400, {status: 400, code: ApiErrorCodes.UNKNOWN_TAG, message: 'Unknown Tag'}), true],
  ['a server error', new ApiRequestError(500, null), false],
  ['a 403', new ApiRequestError(403, null), false],
  ['a network failure', new TypeError('Failed to fetch'), false],
  ['no error', null, false],
];

describe('isTagNotFound', () => {
  it.each(TABLE)('%s: %s', (_name, error, expected) => {
    expect(isTagNotFound(error)).toBe(expected);
  });
});
