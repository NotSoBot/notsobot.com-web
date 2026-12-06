import { shuffle } from '@/lib/utils';

import {
  COMMAND_TEMPLATES,
  COMMANDS_PER_BATCH,
  PRUNE_TEMPLATE,
  type DiscordCommandTemplate,
} from './discordTemplates';


export type ChannelPhase = 'typing' | 'typed-hold' | 'thinking' | 'reading' | 'prune-hold';

export interface RenderedDiscordMessage {
  id: number,
  status: 'thinking' | 'ready',
  template: DiscordCommandTemplate,
  timeLabel: string,
}

export interface LiveDiscordChannelState {
  batch: ReadonlyArray<DiscordCommandTemplate>,
  batchIndex: number,
  completedInBatch: number,
  messages: ReadonlyArray<RenderedDiscordMessage>,
  nextMessageId: number,
  phase: ChannelPhase,
  pruning: boolean,
  typedChars: number,
}

const MAX_VISIBLE_MESSAGES = 3;
// Conservative inner stream height budget (px) across 464px mobile & 484px desktop so upper interaction spines never slice.
const STREAM_HEIGHT_BUDGET = 336;
const MESSAGE_GAP = 12;
const THINKING_HEIGHT = 56;

const CLOCK_MINUTES = ['9:41 PM', '9:42 PM', '9:43 PM', '9:44 PM', '9:45 PM', '9:46 PM'] as const;

function formatClockForId(id: number): string {
  return `Today at ${CLOCK_MINUTES[(id - 1) % CLOCK_MINUTES.length]}`;
}

export function fitVisibleMessages(messages: ReadonlyArray<RenderedDiscordMessage>): Array<RenderedDiscordMessage> {
  const kept: Array<RenderedDiscordMessage> = [];
  let usedHeight = 0;

  for (let i = messages.length - 1; 0 <= i && kept.length < MAX_VISIBLE_MESSAGES; i--) {
    const item = messages[i];
    const itemHeight = (item.status === 'thinking') ? THINKING_HEIGHT : item.template.approxHeight;
    const gap = (kept.length > 0) ? MESSAGE_GAP : 0;
    if (kept.length > 0 && usedHeight + gap + itemHeight > STREAM_HEIGHT_BUDGET) {
      break;
    }
    kept.unshift(item);
    usedHeight += gap + itemHeight;
  }

  return kept;
}

export function pickRandomCommandBatch(
  pool: ReadonlyArray<DiscordCommandTemplate> = COMMAND_TEMPLATES,
  avoidFirstId?: string,
): Array<DiscordCommandTemplate> {
  const picked = shuffle([...pool]).slice(0, COMMANDS_PER_BATCH);
  if (avoidFirstId && picked.length > 1 && picked[0].id === avoidFirstId) {
    picked.push(picked.shift()!);
  }
  return picked;
}

function activeCommand(state: LiveDiscordChannelState): DiscordCommandTemplate {
  return (state.pruning)
    ? PRUNE_TEMPLATE
    : state.batch[state.batchIndex % state.batch.length];
}

// First-paint deterministic snapshot matching Beat 3: settled /tag create + /music play (with cover art) + live /moderation warn typing.
export function createInitialChannelState(): LiveDiscordChannelState {
  const byId = (id: string) => COMMAND_TEMPLATES.find((item) => item.id === id) ?? COMMAND_TEMPLATES[0];
  const initialBatch = [
    byId('tag-create'),
    byId('music-arcade'),
    byId('mod-warn'),
    byId('tts-play'),
    byId('media-rgb-split'),
  ];
  const active = initialBatch[2];
  return {
    batch: initialBatch,
    batchIndex: 2,
    completedInBatch: 2,
    messages: [
      {id: 1, status: 'ready', template: initialBatch[0], timeLabel: formatClockForId(1)},
      {id: 2, status: 'ready', template: initialBatch[1], timeLabel: formatClockForId(2)},
    ],
    nextMessageId: 3,
    phase: 'typing',
    pruning: false,
    typedChars: active.slashCommand.length + Math.min(8, active.optionValue.length),
  };
}

export function activeComposerCommand(state: LiveDiscordChannelState): {
  commandPrefix: string,
  optionKey: string,
  optionValue: string,
  showOptionPill: boolean,
} | null {
  if (state.phase !== 'typing' && state.phase !== 'typed-hold') {
    return null;
  }
  const command = activeCommand(state);
  const slashLen = command.slashCommand.length;
  if (state.typedChars <= slashLen) {
    return {
      commandPrefix: command.slashCommand.slice(0, Math.max(1, state.typedChars)),
      optionKey: command.optionKey,
      optionValue: '',
      showOptionPill: false,
    };
  }
  return {
    commandPrefix: command.slashCommand,
    optionKey: command.optionKey,
    optionValue: command.optionValue.slice(0, state.typedChars - slashLen),
    showOptionPill: true,
  };
}

export function nextPhaseDelayMs(state: LiveDiscordChannelState): number {
  switch (state.phase) {
    case 'typing': return 45;
    case 'typed-hold': return 260;
    case 'thinking': return (state.pruning) ? 520 : 720;
    case 'reading': return 1650;
    case 'prune-hold': return 1450;
  }
}

export function advanceChannelState(
  state: LiveDiscordChannelState,
  selectBatch: (avoidFirstId?: string) => ReadonlyArray<DiscordCommandTemplate> = (avoidId) => pickRandomCommandBatch(COMMAND_TEMPLATES, avoidId),
): LiveDiscordChannelState {
  const command = activeCommand(state);
  const totalChars = command.slashCommand.length + command.optionValue.length;

  switch (state.phase) {
    case 'typing': {
      if (state.typedChars < totalChars) {
        return {...state, typedChars: state.typedChars + 1};
      }
      return {...state, phase: 'typed-hold'};
    }

    case 'typed-hold': {
      const nextMessage: RenderedDiscordMessage = {
        id: state.nextMessageId,
        status: 'thinking',
        template: command,
        timeLabel: formatClockForId(state.nextMessageId),
      };
      return {
        ...state,
        messages: fitVisibleMessages([...state.messages, nextMessage]),
        nextMessageId: state.nextMessageId + 1,
        phase: 'thinking',
        typedChars: 0,
      };
    }

    case 'thinking': {
      if (state.pruning) {
        const pruneId = state.nextMessageId - 1;
        return {
          ...state,
          messages: [{id: pruneId, status: 'ready', template: PRUNE_TEMPLATE, timeLabel: formatClockForId(pruneId)}],
          phase: 'prune-hold',
        };
      }
      const updated = state.messages.map((item, index) => (
        (index === state.messages.length - 1) ? {...item, status: 'ready' as const} : item
      ));
      return {
        ...state,
        completedInBatch: state.completedInBatch + 1,
        messages: fitVisibleMessages(updated),
        phase: 'reading',
      };
    }

    case 'reading': {
      if (state.completedInBatch >= COMMANDS_PER_BATCH) {
        return {
          ...state,
          phase: 'typing',
          pruning: true,
          typedChars: 1,
        };
      }
      return {
        ...state,
        batchIndex: (state.batchIndex + 1) % state.batch.length,
        phase: 'typing',
        pruning: false,
        typedChars: 1,
      };
    }

    case 'prune-hold': {
      const lastBatchId = state.batch[state.batch.length - 1]?.id;
      const nextBatch = selectBatch(lastBatchId);
      return {
        ...state,
        batch: nextBatch,
        batchIndex: 0,
        completedInBatch: 0,
        messages: [],
        phase: 'typing',
        pruning: false,
        typedChars: 1,
      };
    }
  }
}
