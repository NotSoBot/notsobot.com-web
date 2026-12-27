import type { GuideBlock, GuideSection } from '../types';


export interface Wave2Guide<SectionId extends string = string> {
  title: string,
  summary: string,
  quick: ReadonlyArray<string>,
  sections: ReadonlyArray<GuideSection<SectionId>>,
  ruleSets?: Record<string, ReadonlyArray<string>>,
}

export type Wave2GuideLocaleMap<SectionId extends string = string> = {
  en: Wave2Guide<SectionId>,
  es: Wave2Guide<SectionId>,
  pt: Wave2Guide<SectionId>,
};

export type { GuideBlock, GuideSection };

export interface Wave2GuideSectionIds {
  'backgammon': 'starting' | 'moving' | 'hitting-and-bar' | 'bearing-off' | 'cube-and-matches' | 'variants' | 'dice-check' | 'clock' | 'solo' | 'settings' | 'rooms' | 'keys',
  'go': 'starting' | 'placing' | 'capturing-and-ko' | 'counting' | 'capture-go' | 'clock' | 'solo' | 'settings' | 'rooms' | 'keys',
  'bridge': 'starting' | 'auction' | 'house-system' | 'dummy-and-play' | 'scoring' | 'keys' | 'settings' | 'solo' | 'rooms',
  'hanafuda': 'starting' | 'deck' | 'playing' | 'koikoi' | 'gostop' | 'keys' | 'settings' | 'solo' | 'rooms',
  'air-hockey': 'starting' | 'playing' | 'doubles-and-pucks' | 'views' | 'controls' | 'solo' | 'settings' | 'rooms',
  'die-toss': 'starting' | 'tossing' | 'catching' | 'scoring' | 'doubles' | 'controls' | 'wind' | 'clock' | 'solo' | 'rooms',
  'four-square': 'starting' | 'court-and-queue' | 'serving-and-volleys' | 'kings-rules' | 'formats' | 'controls' | 'solo' | 'rooms',
  'roundnet': 'starting' | 'serving' | 'three-touches' | 'rim-and-pockets' | 'scoring' | 'controls' | 'wind' | 'solo' | 'rooms',
  'tetherball': 'starting' | 'serving' | 'striking' | 'wraps-and-fouls' | 'controls' | 'clock' | 'solo' | 'rooms',
  'speed': 'starting' | 'playing' | 'refilling' | 'contested' | 'keys' | 'settings' | 'solo' | 'rooms',
  'slap-stack': 'starting' | 'slapjack' | 'face-off' | 'slapping' | 'keys' | 'settings' | 'solo' | 'rooms',
  'gate-rush': 'starting' | 'shooting' | 'rounds-and-gates' | 'controls' | 'settings' | 'solo' | 'rooms',
  'stump': 'starting' | 'flipping' | 'striking' | 'nails' | 'controls' | 'settings' | 'solo' | 'rooms',
  'snap-ring': 'starting' | 'poses' | 'cord' | 'snaps' | 'controls' | 'settings' | 'solo',
  'tippy-tower': 'starting' | 'pull' | 'place' | 'wild' | 'controls' | 'solo',
  'briscola': 'starting' | 'playing' | 'card-values' | 'scoring' | 'keys' | 'settings' | 'solo' | 'rooms',
  'sueca': 'starting' | 'playing' | 'card-values' | 'scoring' | 'keys' | 'settings' | 'solo' | 'rooms',
  'tute': 'starting' | 'playing' | 'cantes' | 'scoring' | 'keys' | 'settings' | 'solo' | 'rooms',
  'twenty-nine': 'starting' | 'auction' | 'trump-and-pair' | 'playing' | 'scoring' | 'keys' | 'settings' | 'solo' | 'rooms',
  'tarneeb': 'starting' | 'auction' | 'playing' | 'scoring' | 'keys' | 'settings' | 'solo' | 'rooms',
  'belote': 'starting' | 'belote-and-coinche' | 'announcements' | 'playing' | 'scoring' | 'keys' | 'settings' | 'solo' | 'rooms',
  'skat': 'starting' | 'auction' | 'games-and-skat' | 'playing' | 'scoring' | 'keys' | 'settings' | 'solo' | 'rooms',
  'trix': 'starting' | 'kingdoms' | 'penalties' | 'trix-layout' | 'keys' | 'settings' | 'solo' | 'rooms',
}
