import { Play } from 'lucide-react';
import { useState } from 'react';

import { useI18n } from '@/i18n';
import { cn } from '@/lib/utils';


// the player's host, also in the worker's `frame-src` (worker/index.ts `YOUTUBE_EMBED_ORIGIN`). the no-cookie one:
// it sets no cookies until the video plays
const YOUTUBE_EMBED_ORIGIN = 'https://www.youtube-nocookie.com';


// A YouTube video that loads nothing from YouTube until play is pressed: a poster kept on this site with a play
// button, swapped for YouTube's player (already playing) in the same 16:9 box, so nothing around it moves
export function YouTubeVideo({ videoId, title, poster, className }: {
  videoId: string,
  title: string,
  // an image served by this site, never YouTube's thumbnail url
  poster: string,
  className?: string,
}) {
  const { t } = useI18n();
  const [ playing, setPlaying ] = useState(false);

  return (
    <div className={cn('relative aspect-video overflow-hidden rounded-lg border border-line bg-black', className)}>
      {(playing) ? (
        <iframe
          src={`${YOUTUBE_EMBED_ORIGIN}/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`}
          title={title}
          allow='autoplay; encrypted-media; picture-in-picture; fullscreen'
          allowFullScreen
          referrerPolicy='strict-origin-when-cross-origin'
          className='absolute inset-0 size-full border-0'
        />
      ) : (
        <button
          type='button'
          aria-label={t('ui.video.play', {title})}
          onClick={() => setPlaying(true)}
          className='group absolute inset-0 size-full cursor-pointer focus-visible:-outline-offset-2'
        >
          <img src={poster} alt='' loading='lazy' decoding='async' className='absolute inset-0 size-full object-cover'/>
          <span aria-hidden className='absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/10'/>
          <span
            aria-hidden
            className='absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-black shadow-lg shadow-black/40 transition-transform group-hover:scale-105'
          >
            <Play className='ml-0.5 size-6 fill-current'/>
          </span>
        </button>
      )}
    </div>
  );
}
