import type { DiceTheme } from '@/lib/api/characters';
import { DICE_THEMES } from './characterClientRules';


function ClassSigil({ classId }: {classId: string}) {
  switch (classId) {
    case 'fighter':
    case 'barbarian':
      return (
        <g stroke='currentColor' strokeWidth='2.2' strokeLinecap='round' strokeLinejoin='round' fill='none'>
          <path d='M22 42 L42 22 M36 20 L44 20 L44 28'/>
          <path d='M42 42 L22 22 M20 28 L20 20 L28 20'/>
          <circle cx='32' cy='32' r='3' fill='currentColor'/>
        </g>
      );
    case 'cleric':
    case 'paladin':
      return (
        <g stroke='currentColor' strokeWidth='2.1' strokeLinecap='round' strokeLinejoin='round' fill='none'>
          <path d='M32 16 L32 48 M21 27 L43 27'/>
          <path d='M24 20 L40 36 M40 20 L24 36' opacity='0.55'/>
        </g>
      );
    case 'druid':
    case 'ranger':
      return (
        <g stroke='currentColor' strokeWidth='2.1' strokeLinecap='round' strokeLinejoin='round' fill='none'>
          <path d='M32 46 C23 41 21 30 32 18 C43 30 41 41 32 46 Z'/>
          <path d='M32 24 L32 45 M32 33 L37 29 M32 37 L27 33'/>
        </g>
      );
    case 'wizard':
    case 'sorcerer':
    case 'warlock':
      return (
        <g stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' fill='none'>
          <polygon points='32,16 44,32 32,48 20,32'/>
          <circle cx='32' cy='32' r='5'/>
          <line x1='18' y1='32' x2='46' y2='32' opacity='0.6'/>
        </g>
      );
    case 'rogue':
    case 'monk':
      return (
        <g stroke='currentColor' strokeWidth='2.1' strokeLinecap='round' strokeLinejoin='round' fill='none'>
          <path d='M21 43 L43 21'/>
          <path d='M36 19 L45 19 L45 28'/>
          <circle cx='25' cy='39' r='4'/>
        </g>
      );
    case 'bard':
    default:
      return (
        <g stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' fill='none'>
          <path d='M28 43 L28 21 L42 18 L42 38'/>
          <circle cx='24' cy='43' r='4'/>
          <circle cx='38' cy='38' r='4'/>
        </g>
      );
  }
}


export function HeroMedallion({
  classId,
  level,
  diceTheme = 'obsidian',
  hpRatio = 1,
  size = 56,
  active = false,
}: {
  classId: string,
  level: number,
  diceTheme?: DiceTheme,
  hpRatio?: number,
  size?: number,
  active?: boolean,
}) {
  const palette = DICE_THEMES.find((t) => t.id === diceTheme) ?? DICE_THEMES[0];
  const clampedHp = Math.max(0, Math.min(1, hpRatio));
  const radius = 29;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - clampedHp);

  return (
    <div
      className='relative inline-flex shrink-0 items-center justify-center'
      style={{width: size, height: size}}
    >
      <svg
        viewBox='0 0 64 64'
        className='size-full'
        role='img'
        aria-label={`${classId} level ${level} medallion`}
      >
        <defs>
          <radialGradient id={`med-core-${classId}-${diceTheme}`} cx='35%' cy='30%' r='70%'>
            <stop offset='0%' stopColor='#34343a'/>
            <stop offset='100%' stopColor={palette.fill}/>
          </radialGradient>
        </defs>

        {/* Outer bevel */}
        <circle
          cx='32'
          cy='32'
          r='30.5'
          fill='#141417'
          stroke={active ? '#cfb172' : '#3a3a42'}
          strokeWidth='1.5'
        />

        {/* HP vitality arc */}
        <circle
          cx='32'
          cy='32'
          r={radius}
          fill='none'
          stroke='#2a2a2f'
          strokeWidth='2'
        />
        <circle
          cx='32'
          cy='32'
          r={radius}
          fill='none'
          stroke={clampedHp > 0.35 ? '#2e9e5b' : '#d94854'}
          strokeWidth='2'
          strokeLinecap='round'
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          transform='rotate(-90 32 32)'
        />

        {/* Inner brushed medallion field */}
        <circle
          cx='32'
          cy='32'
          r='24.5'
          fill={`url(#med-core-${classId}-${diceTheme})`}
          stroke={palette.rim}
          strokeWidth='1.2'
        />

        {/* Compass tick marks */}
        <g stroke={active ? '#cfb172' : '#747882'} strokeWidth='1' opacity='0.75'>
          <line x1='32' y1='9' x2='32' y2='12'/>
          <line x1='32' y1='52' x2='32' y2='55'/>
          <line x1='9' y1='32' x2='12' y2='32'/>
          <line x1='52' y1='32' x2='55' y2='32'/>
        </g>

        {/* Engraved class crest */}
        <g style={{color: active ? '#e4e4e7' : '#c9c9cf'}}>
          <ClassSigil classId={classId}/>
        </g>
      </svg>

      {/* Level coin pip */}
      <span
        className='font-mono text-xs font-semibold tabular-nums leading-none px-1.5 py-0.5 rounded-full border border-line-strong bg-deep text-fg shadow'
        style={{position: 'absolute', bottom: -3, right: -3}}
      >
        {level}
      </span>
    </div>
  );
}
