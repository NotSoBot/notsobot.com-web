import { ApiRequestError } from '@/lib/api/client';
import { ApiErrorCodes } from '@/lib/api/types';


// the tag isn't there (deleted, or someone else's): "Tag not found" with no Retry. Anything else failed to load and can be
// tried again
export function isTagNotFound(error: unknown): boolean {
  return error instanceof ApiRequestError && (error.status === 404 || error.code === ApiErrorCodes.UNKNOWN_TAG);
}
