import type { ReactNode } from 'react';


export interface DiscordCommandUser {
  avatarBg: string,
  initial: string,
  name: string,
}

export interface DiscordCommandTemplate {
  // Approximate rendered height (px) inside the mobile 390px stream so batches never half-clip an upper spine.
  approxHeight: number,
  id: string,
  optionKey: string,
  optionValue: string,
  renderBody: () => ReactNode,
  slashCommand: string,
  user: DiscordCommandUser,
}

export const COMMANDS_PER_BATCH = 5;

const USERS = {
  alex: {avatarBg: '#a12d34', initial: 'A', name: 'alex'},
  cake: {avatarBg: '#2d5a7b', initial: 'C', name: 'cake'},
  jules: {avatarBg: '#4752c4', initial: 'J', name: 'jules'},
  kyle: {avatarBg: '#1f6f43', initial: 'K', name: 'kyle'},
  mochi: {avatarBg: '#8f2860', initial: 'M', name: 'mochi'},
  sam: {avatarBg: '#7a4b12', initial: 'S', name: 'sam'},
} as const satisfies Record<string, DiscordCommandUser>;


function DiscordSep() {
  return <hr className='m-0 border-0 border-t border-[#3f4147]'/>;
}

function DiscordTrackProgress({ current, percent, total }: {current: string, percent: number, total: string}) {
  return (
    <div className='mt-1.5 flex items-center gap-1.5 whitespace-nowrap text-xs'>
      <code className='rounded bg-[#1e1f22] px-1 py-0.5 font-mono text-xs text-[#dbdee1]'>{current}</code>
      <div aria-hidden className='relative h-1.5 min-w-[3.25rem] max-w-[7.5rem] flex-1 rounded-full bg-[#4e5058]'>
        <div
          className='h-full rounded-full bg-[#38bdf8]'
          style={{width: `${percent}%`}}
        />
        <span
          className='absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f2f3f5]'
          style={{left: `${percent}%`}}
        />
      </div>
      <code className='rounded bg-[#1e1f22] px-1 py-0.5 font-mono text-xs text-[#dbdee1]'>{total}</code>
    </div>
  );
}

function MusicTransportButtons() {
  return (
    <div className='flex flex-wrap gap-1.5'>
      <span aria-hidden className='inline-flex h-7 items-center justify-center rounded bg-[#4e5058] px-2.5 text-xs font-medium text-[#f2f3f5]'>
        <svg width='14' height='14' viewBox='0 0 24 24' fill='currentColor'>
          <rect x='4' y='5' width='3' height='14' rx='1'/>
          <polygon points='20 5 9 12 20 19 20 5'/>
        </svg>
      </span>
      <span aria-hidden className='inline-flex h-7 items-center justify-center rounded bg-[#4e5058] px-2.5 text-xs font-medium text-[#f2f3f5]'>
        <svg width='14' height='14' viewBox='0 0 24 24' fill='currentColor'>
          <rect x='6' y='5' width='4' height='14' rx='1'/>
          <rect x='14' y='5' width='4' height='14' rx='1'/>
        </svg>
      </span>
      <span aria-hidden className='inline-flex h-7 items-center justify-center rounded bg-[#4e5058] px-2.5 text-xs font-medium text-[#f2f3f5]'>
        <svg width='14' height='14' viewBox='0 0 24 24' fill='currentColor'>
          <polygon points='4 5 15 12 4 19 4 5'/>
          <rect x='17' y='5' width='3' height='14' rx='1'/>
        </svg>
      </span>
    </div>
  );
}


export const PRUNE_TEMPLATE: DiscordCommandTemplate = {
  approxHeight: 74,
  id: 'mod-prune',
  optionKey: 'amount',
  optionValue: '50',
  slashCommand: '/moderation prune',
  user: USERS.alex,
  renderBody: () => (
    <div className='text-sm leading-snug text-[#dbdee1]'>
      Successfully deleted 10 messages
    </div>
  ),
};


export const COMMAND_TEMPLATES: ReadonlyArray<DiscordCommandTemplate> = [
  {
    approxHeight: 192,
    id: 'media-rgb-split',
    optionKey: 'url',
    optionValue: '@kyle',
    slashCommand: '/media-iv-glitch rgb-split',
    user: USERS.kyle,
    renderBody: () => (
      <>
        <svg viewBox='0 0 200 124' role='img' aria-label='RGB split cat illustration' className='block aspect-[200/124] w-[11rem] max-w-full rounded-md bg-[#14141a] sm:w-[12.5rem]'>
          <defs>
            <linearGradient id='nsb-rgb-sky' x1='0' y1='0' x2='0' y2='1'>
              <stop offset='0%' stopColor='#141320'/>
              <stop offset='100%' stopColor='#232038'/>
            </linearGradient>
          </defs>
          <rect width='200' height='124' fill='url(#nsb-rgb-sky)'/>
          <g opacity='0.18' stroke='#80848e' strokeWidth='1'>
            <line x1='0' y1='96' x2='200' y2='96'/>
            <line x1='0' y1='110' x2='200' y2='110'/>
          </g>
          <g transform='translate(-5, -2)' opacity='0.82' fill='#ff3864'>
            <circle cx='152' cy='28' r='14'/>
            <path d='M58 106 C58 76, 74 56, 100 56 C126 56, 142 76, 142 106 Z'/>
            <polygon points='72,62 66,34 90,52'/>
            <polygon points='128,62 134,34 110,52'/>
          </g>
          <g transform='translate(5, 2)' opacity='0.82' fill='#2de2e6'>
            <circle cx='152' cy='28' r='14'/>
            <path d='M58 106 C58 76, 74 56, 100 56 C126 56, 142 76, 142 106 Z'/>
            <polygon points='72,62 66,34 90,52'/>
            <polygon points='128,62 134,34 110,52'/>
          </g>
          <g fill='#f2f3f5'>
            <circle cx='152' cy='28' r='14' opacity='0.92'/>
            <path d='M58 106 C58 76, 74 56, 100 56 C126 56, 142 76, 142 106 Z'/>
            <polygon points='72,62 66,34 90,52'/>
            <polygon points='128,62 134,34 110,52'/>
          </g>
          <g fill='#141320'>
            <ellipse cx='87' cy='76' rx='5.5' ry='7'/>
            <ellipse cx='113' cy='76' rx='5.5' ry='7'/>
            <polygon points='97,85 103,85 100,89'/>
          </g>
          <rect x='0' y='42' width='200' height='2' fill='#2de2e6' opacity='0.28'/>
          <rect x='0' y='84' width='200' height='2' fill='#ff3864' opacity='0.28'/>
        </svg>
        <DiscordSep/>
        <div className='text-xs text-[#a1a8b0]'>640x400, 148.2 KB</div>
      </>
    ),
  },
  {
    approxHeight: 238,
    id: 'mod-warn',
    optionKey: 'users',
    optionValue: '@spammer posting invite links',
    slashCommand: '/moderation warn',
    user: USERS.alex,
    renderBody: () => (
      <>
        <div className='text-sm leading-snug'>
          <div>Warned:</div>
          <div>
            -&gt; <span className='rounded bg-[#5865f2]/30 px-1 font-medium text-[#d7dbff]'>@spammer</span>
          </div>
          <div className='mt-1'>Reason:</div>
          <div className='mt-1 rounded border border-[#232428] bg-[#1e1f22] px-2 py-1 font-mono text-xs text-[#dbdee1]'>
            posting invite links
          </div>
        </div>
        <DiscordSep/>
        <div>
          <div className='text-sm font-bold text-[#f2f3f5]'>Past warnings</div>
          <div className='text-xs text-[#a1a8b0]'>Active: 1 • Total: 1</div>
          <div className='mt-0.5 text-xs text-[#dbdee1] italic'>None, this is their first one</div>
        </div>
        <div className='flex flex-wrap gap-1.5'>
          <span className='inline-flex h-7 items-center rounded bg-[#4e5058] px-2.5 text-xs font-medium text-[#f2f3f5]'>Undo</span>
          <span className='inline-flex h-7 items-center rounded bg-[#4e5058] px-2.5 text-xs font-medium text-[#f2f3f5]'>Prune</span>
          <span className='inline-flex h-7 items-center rounded bg-[#4e5058] px-2.5 text-xs font-medium text-[#f2f3f5]'>Mute</span>
          <span className='inline-flex h-7 items-center rounded bg-[#4e5058] px-2.5 text-xs font-medium text-[#f2f3f5]'>Kick</span>
          <span className='inline-flex h-7 items-center rounded bg-[#da373c] px-2.5 text-xs font-medium text-white'>Ban</span>
        </div>
        <DiscordSep/>
        <div className='text-xs text-[#a1a8b0]'>Active warnings are from the last 30 days</div>
      </>
    ),
  },
  {
    approxHeight: 204,
    id: 'music-arcade',
    optionKey: 'query',
    optionValue: 'velvet static midnight arcade',
    slashCommand: '/music play',
    user: USERS.mochi,
    renderBody: () => (
      <>
        <div className='text-sm leading-tight font-bold text-[#f2f3f5]'>Now Playing</div>
        <DiscordSep/>
        <div className='flex items-start justify-between gap-2 sm:gap-3'>
          <div className='min-w-0 flex-1'>
            <div className='truncate text-sm font-semibold text-[#38bdf8]'>Velvet Static - Midnight Arcade</div>
            <DiscordTrackProgress current='0:42' percent={24} total='3:48'/>
            <div className='mt-1 text-xs text-[#a1a8b0]'>
              playing in <span className='rounded bg-[#5865f2]/30 px-1 font-medium text-[#d7dbff]'>#Lounge</span> • 24ms ping
            </div>
            <div className='text-xs text-[#a1a8b0]'>
              requested by <span className='rounded bg-[#5865f2]/30 px-1 font-medium text-[#d7dbff]'>@mochi</span> • just now
            </div>
          </div>
          <div aria-hidden className='size-14 shrink-0 overflow-hidden rounded-lg border border-[#3f4147] bg-[#1a1433] sm:size-[4.875rem]'>
            <svg viewBox='0 0 80 80' className='block size-full'>
              <defs>
                <linearGradient id='nsb-arcade-sky' x1='0' y1='0' x2='0' y2='1'>
                  <stop offset='0%' stopColor='#1a1433'/>
                  <stop offset='65%' stopColor='#3b1d5e'/>
                  <stop offset='100%' stopColor='#6b2d6d'/>
                </linearGradient>
                <linearGradient id='nsb-arcade-sun' x1='0' y1='0' x2='0' y2='1'>
                  <stop offset='0%' stopColor='#ffd166'/>
                  <stop offset='100%' stopColor='#ff5e78'/>
                </linearGradient>
              </defs>
              <rect width='80' height='80' fill='url(#nsb-arcade-sky)'/>
              <circle cx='40' cy='34' r='18' fill='url(#nsb-arcade-sun)'/>
              <rect x='20' y='31' width='40' height='2' fill='#3b1d5e'/>
              <rect x='20' y='37' width='40' height='2.2' fill='#3b1d5e'/>
              <rect x='20' y='43' width='40' height='2.6' fill='#4f2363'/>
              <rect x='0' y='51' width='80' height='29' fill='#130e24'/>
              <g stroke='#2de2e6' strokeWidth='0.9' opacity='0.65'>
                <line x1='0' y1='51' x2='80' y2='51'/>
                <line x1='0' y1='57' x2='80' y2='57'/>
                <line x1='0' y1='65' x2='80' y2='65'/>
                <line x1='0' y1='75' x2='80' y2='75'/>
                <line x1='40' y1='51' x2='40' y2='80'/>
                <line x1='28' y1='51' x2='10' y2='80'/>
                <line x1='52' y1='51' x2='70' y2='80'/>
              </g>
              <circle cx='67' cy='13' r='6' fill='#130e24' opacity='0.82' stroke='#f2f3f5' strokeOpacity='0.35' strokeWidth='0.8'/>
              <circle cx='67' cy='13' r='1.7' fill='#ffd166'/>
            </svg>
          </div>
        </div>
        <MusicTransportButtons/>
        <DiscordSep/>
        <div className='flex flex-wrap items-center justify-between gap-2'>
          <span className='text-xs text-[#a1a8b0]'>nothing in queue after this</span>
          <span className='inline-flex h-7 items-center rounded bg-[#4e5058] px-2.5 text-xs font-medium text-[#f2f3f5]'>Refresh</span>
        </div>
      </>
    ),
  },
  {
    approxHeight: 204,
    id: 'music-harbor',
    optionKey: 'query',
    optionValue: 'glass harbor low tide radio',
    slashCommand: '/music play',
    user: USERS.jules,
    renderBody: () => (
      <>
        <div className='text-sm leading-tight font-bold text-[#f2f3f5]'>Now Playing</div>
        <DiscordSep/>
        <div className='flex items-start justify-between gap-2 sm:gap-3'>
          <div className='min-w-0 flex-1'>
            <div className='truncate text-sm font-semibold text-[#38bdf8]'>Glass Harbor - Low Tide Radio</div>
            <DiscordTrackProgress current='1:18' percent={38} total='4:12'/>
            <div className='mt-1 text-xs text-[#a1a8b0]'>
              playing in <span className='rounded bg-[#5865f2]/30 px-1 font-medium text-[#d7dbff]'>#Chill Voice</span> • 19ms ping
            </div>
            <div className='text-xs text-[#a1a8b0]'>
              requested by <span className='rounded bg-[#5865f2]/30 px-1 font-medium text-[#d7dbff]'>@jules</span> • just now
            </div>
          </div>
          <div aria-hidden className='size-14 shrink-0 overflow-hidden rounded-lg border border-[#3f4147] bg-[#0b1f2c] sm:size-[4.875rem]'>
            <svg viewBox='0 0 80 80' className='block size-full'>
              <defs>
                <linearGradient id='nsb-harbor-sky' x1='0' y1='0' x2='0' y2='1'>
                  <stop offset='0%' stopColor='#0b1f2c'/>
                  <stop offset='65%' stopColor='#15445a'/>
                  <stop offset='100%' stopColor='#2c6f7e'/>
                </linearGradient>
              </defs>
              <rect width='80' height='80' fill='url(#nsb-harbor-sky)'/>
              <circle cx='56' cy='22' r='10' fill='#e6f4f1' opacity='0.9'/>
              <polygon points='24,28 78,12 78,42' fill='#ffd166' opacity='0.22'/>
              <rect x='18' y='25' width='7' height='27' rx='1' fill='#0f1722'/>
              <rect x='17' y='24' width='9' height='4' fill='#ffd166'/>
              <polygon points='16,24 21.5,17 27,24' fill='#0f1722'/>
              <path d='M0 52 Q20 46 40 52 T80 52 L80 80 L0 80 Z' fill='#0d2a3a'/>
              <path d='M0 60 Q20 55 40 60 T80 60' fill='none' stroke='#6ec9e0' strokeWidth='1.4' opacity='0.5'/>
              <path d='M0 69 Q20 64 40 69 T80 69' fill='none' stroke='#6ec9e0' strokeWidth='1.1' opacity='0.35'/>
            </svg>
          </div>
        </div>
        <MusicTransportButtons/>
        <DiscordSep/>
        <div className='flex flex-wrap items-center justify-between gap-2'>
          <span className='text-xs text-[#a1a8b0]'>Queue #1 of 3 • 7:58 total</span>
          <span className='inline-flex h-7 items-center rounded bg-[#4e5058] px-2.5 text-xs font-medium text-[#f2f3f5]'>Refresh</span>
        </div>
      </>
    ),
  },
  {
    approxHeight: 198,
    id: 'media-magik',
    optionKey: 'url',
    optionValue: 'frog.png',
    slashCommand: '/media-iv-distort magik',
    user: USERS.sam,
    renderBody: () => (
      <>
        <svg viewBox='0 0 200 136' role='img' aria-label='Liquid-warped frog illustration' className='block aspect-[200/136] w-[11rem] max-w-full rounded-md bg-[#233229] sm:w-[12.5rem]'>
          <rect width='200' height='136' fill='#233229'/>
          <ellipse cx='100' cy='78' rx='66' ry='44' fill='#5da65e'/>
          <path d='M40 82 Q100 120 160 72' fill='#a8d88a' opacity='0.65'/>
          <ellipse cx='64' cy='40' rx='22' ry='15' transform='rotate(-14 64 40)' fill='#e8f5df'/>
          <ellipse cx='130' cy='44' rx='16' ry='21' transform='rotate(16 130 44)' fill='#e8f5df'/>
          <circle cx='67' cy='42' r='8' fill='#18201a'/>
          <circle cx='126' cy='42' r='9.5' fill='#18201a'/>
          <circle cx='64' cy='39' r='2.5' fill='#fff'/>
          <circle cx='123' cy='39' r='3' fill='#fff'/>
          <path d='M58 84 Q88 106 112 88 T148 76' fill='none' stroke='#18201a' strokeWidth='4' strokeLinecap='round'/>
        </svg>
        <DiscordSep/>
        <div className='text-xs text-[#a1a8b0]'>512x384, 94.6 KB, took 2.1 seconds</div>
      </>
    ),
  },
  {
    approxHeight: 192,
    id: 'media-vaporwave',
    optionKey: 'text',
    optionValue: 'aesthetic',
    slashCommand: '/media-iv-text vaporwave',
    user: USERS.cake,
    renderBody: () => (
      <>
        <svg viewBox='0 0 200 124' role='img' aria-label='Vaporwave retro sunset illustration' className='block aspect-[200/124] w-[11rem] max-w-full rounded-md bg-[#1f1238] sm:w-[12.5rem]'>
          <defs>
            <linearGradient id='nsb-vw-sky' x1='0' y1='0' x2='0' y2='1'>
              <stop offset='0%' stopColor='#190e36'/>
              <stop offset='68%' stopColor='#622473'/>
              <stop offset='100%' stopColor='#ff5e8a'/>
            </linearGradient>
          </defs>
          <rect width='200' height='124' fill='url(#nsb-vw-sky)'/>
          <circle cx='100' cy='50' r='26' fill='#ffd166'/>
          <rect x='70' y='48' width='60' height='3' fill='#622473'/>
          <rect x='70' y='56' width='60' height='4' fill='#7b2b77'/>
          <rect x='0' y='74' width='200' height='50' fill='#140a29'/>
          <g stroke='#ff70c8' strokeWidth='1' opacity='0.65'>
            <line x1='0' y1='84' x2='200' y2='84'/>
            <line x1='0' y1='98' x2='200' y2='98'/>
            <line x1='100' y1='74' x2='100' y2='124'/>
            <line x1='70' y1='74' x2='30' y2='124'/>
            <line x1='130' y1='74' x2='170' y2='124'/>
          </g>
          <text x='100' y='111' textAnchor='middle' fill='#70f5ff' fontSize='13' fontWeight='700' letterSpacing='2.5'>
            AESTHETIC
          </text>
        </svg>
        <DiscordSep/>
        <div className='text-xs text-[#a1a8b0]'>640x360, 118.4 KB</div>
      </>
    ),
  },
  {
    approxHeight: 268,
    id: 'embed-post',
    optionKey: 'url',
    optionValue: 'youtube.com/watch?v=xK3pQ9v',
    slashCommand: '/embed',
    user: USERS.cake,
    renderBody: () => (
      <>
        <div className='text-sm leading-snug font-bold text-[#38bdf8]'>
          Cat discovers the vacuum cleaner for the first time
        </div>
        <div className='text-xs text-[#a1a8b0]'>
          Uploaded by <span className='font-semibold text-[#38bdf8]'>Pointless Pets</span>
        </div>
        <div className='flex gap-2.5 text-sm text-[#dbdee1]'>
          <span aria-hidden className='w-1 shrink-0 rounded-full bg-[#4e5058]'/>
          <span>He was not ready.</span>
        </div>
        <DiscordSep/>
        <svg viewBox='0 0 220 124' role='img' aria-label='Embedded cat and vacuum video frame' className='block aspect-video w-[12.5rem] max-w-full rounded-md bg-[#2a2433] sm:w-[13.75rem]'>
          <rect width='220' height='124' fill='#2a2433'/>
          <rect x='0' y='88' width='220' height='36' fill='#3b3042'/>
          <ellipse cx='70' cy='86' rx='22' ry='14' fill='#d8925c'/>
          <circle cx='52' cy='70' r='11' fill='#d8925c'/>
          <polygon points='44,62 42,50 51,59' fill='#d8925c'/>
          <polygon points='56,60 61,49 63,62' fill='#d8925c'/>
          <rect x='136' y='42' width='18' height='46' rx='4' fill='#70788a'/>
          <rect x='130' y='84' width='32' height='8' rx='3' fill='#4f5460'/>
          <circle cx='110' cy='62' r='18' fill='#000000' opacity='0.65'/>
          <polygon points='105,53 121,62 105,71' fill='#ffffff'/>
          <rect x='176' y='96' width='34' height='18' rx='4' fill='#000000' opacity='0.78'/>
          <text x='193' y='108' textAnchor='middle' fill='#ffffff' fontSize='11' fontWeight='600'>0:32</text>
        </svg>
        <div className='text-xs text-[#a1a8b0]'>
          <span className='font-semibold text-[#38bdf8]'>YouTube</span> • <span className='rounded bg-[#3f4147] px-1 text-[#dbdee1]'>2 hours ago</span> • 912 likes • 17.5K views
        </div>
        <DiscordSep/>
        <div className='text-xs text-[#a1a8b0]'>1280x720, 3.10 MB</div>
      </>
    ),
  },
  {
    approxHeight: 92,
    id: 'mod-mute',
    optionKey: 'users',
    optionValue: '@raidbot 1h',
    slashCommand: '/moderation mute',
    user: USERS.alex,
    renderBody: () => (
      <div className='text-sm leading-snug text-[#dbdee1]'>
        <div>
          Muted until <span className='rounded bg-[#3f4147] px-1 text-[#f2f3f5]'>Today at 10:45 PM</span>:
        </div>
        <div className='mt-0.5'>
          -&gt; <span className='rounded bg-[#5865f2]/30 px-1 font-medium text-[#d7dbff]'>@raidbot</span>
        </div>
      </div>
    ),
  },
  {
    approxHeight: 162,
    id: 'tools-weather',
    optionKey: 'query',
    optionValue: 'Reykjavik',
    slashCommand: '/tools weather',
    user: USERS.kyle,
    renderBody: () => (
      <>
        <div className='flex items-start justify-between gap-3'>
          <div className='min-w-0 flex-1'>
            <div className='text-sm leading-tight font-bold text-[#38bdf8]'>Reykjavik</div>
            <div className='mt-1 text-sm text-[#dbdee1]'>Currently 8°C with Clear Sky, feels like 5°C</div>
            <div className='mt-1 text-xs text-[#a1a8b0]'>Humidity: 68% • Clouds: 12% • UV Index: 2</div>
            <div className='text-xs text-[#a1a8b0]'>Wind: NNE 3.1 m/s • Light</div>
          </div>
          <div aria-hidden className='size-16 shrink-0 overflow-hidden rounded-lg border border-[#3f4147] bg-[#23486a]'>
            <svg viewBox='0 0 64 64' className='block size-full'>
              <rect width='64' height='64' fill='#23486a'/>
              <circle cx='38' cy='24' r='12' fill='#ffd166'/>
              <path d='M12 45 H46 A9 9 0 0 0 44 27 A12 12 0 0 0 21 31 A8 8 0 0 0 12 45 Z' fill='#e8eff7'/>
            </svg>
          </div>
        </div>
        <DiscordSep/>
        <div className='text-xs text-[#a1a8b0]'>OpenWeather</div>
      </>
    ),
  },
  {
    approxHeight: 80,
    id: 'tts-play',
    optionKey: 'text',
    optionValue: 'raid boss spawning in 2m',
    slashCommand: '/tts play',
    user: USERS.mochi,
    renderBody: () => (
      <div className='flex items-center justify-between gap-3 text-sm text-[#dbdee1]'>
        <span>Saying it now</span>
        <span className='inline-flex h-7 items-center rounded bg-[#4e5058] px-2.5 text-xs font-medium text-[#f2f3f5]'>Stop</span>
      </div>
    ),
  },
  {
    approxHeight: 74,
    id: 'tag-create',
    optionKey: 'tag',
    optionValue: 'welcome',
    slashCommand: '/tag create',
    user: USERS.jules,
    renderBody: () => (
      <div className='text-sm text-[#dbdee1]'>
        Successfully created tag <code className='rounded bg-[#1e1f22] px-1 py-0.5 font-mono text-xs text-[#dbdee1]'>welcome</code>
      </div>
    ),
  },
  {
    approxHeight: 92,
    id: 'ai-prompt',
    optionKey: 'prompt',
    optionValue: 'welcome rule checklist',
    slashCommand: '/ai',
    user: USERS.kyle,
    renderBody: () => (
      <div className='text-sm leading-snug text-[#dbdee1]'>
        Pinned a 3-step welcome checklist for <span className='rounded bg-[#5865f2]/30 px-1 font-medium text-[#d7dbff]'>#general</span> and enabled <span className='rounded bg-[#5865f2]/30 px-1 font-medium text-[#d7dbff]'>@Member</span> auto-role.
      </div>
    ),
  },
];
