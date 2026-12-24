import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';

(globalThis as {IS_REACT_ACT_ENVIRONMENT?: boolean}).IS_REACT_ACT_ENVIRONMENT = true;

import { LiveDiscordChannel } from './LiveDiscordChannel';
import { COMMAND_TEMPLATES, COMMANDS_PER_BATCH, PRUNE_TEMPLATE } from './discordTemplates';
import {
  activeComposerCommand,
  advanceChannelState,
  createInitialChannelState,
  fitVisibleMessages,
  pickRandomCommandBatch,
} from './liveDiscordLoop';


function runUntilNextPhase(
  state: ReturnType<typeof createInitialChannelState>,
  selectBatch?: (avoidFirstId?: string) => typeof state.batch,
) {
  let next = state;
  const startPhase = state.phase;
  for (let i = 0; i < 200; i++) {
    next = advanceChannelState(next, selectBatch);
    if (next.phase !== startPhase) {
      return next;
    }
  }
  return next;
}


describe('liveDiscordLoop', () => {
  it('starts in a deterministic SSR snapshot with visual replies and an active option pill typing', () => {
    const initial = createInitialChannelState();
    expect(initial.messages).toHaveLength(2);
    expect(initial.messages.map((item) => item.template.id)).toEqual(['tag-create', 'media-rgb-split']);

    const composer = activeComposerCommand(initial);
    expect(composer?.commandPrefix).toBe('/moderation warn');
    expect(composer?.optionKey).toBe('users');
    expect(composer?.optionValue).toBe('@spammer');
  });

  it('drops the older message when adding a tall reply would slice an upper interaction spine', () => {
    const tag = COMMAND_TEMPLATES.find((item) => item.id === 'tag-create')!;
    const arcade = COMMAND_TEMPLATES.find((item) => item.id === 'music-arcade')!;
    const warn = COMMAND_TEMPLATES.find((item) => item.id === 'mod-warn')!;

    const kept = fitVisibleMessages([
      {id: 1, status: 'ready', template: tag, timeLabel: 'Today at 9:41 PM'},
      {id: 2, status: 'ready', template: arcade, timeLabel: 'Today at 9:42 PM'},
      {id: 3, status: 'ready', template: warn, timeLabel: 'Today at 9:43 PM'},
    ]);
    expect(kept.map((item) => item.template.id)).toEqual(['mod-warn']);
  });

  it('cycles through 5 commands, runs /moderation prune to clear chat, and starts over with a new batch', () => {
    let state = createInitialChannelState();
    while (state.completedInBatch < COMMANDS_PER_BATCH || state.phase !== 'reading') {
      state = advanceChannelState(state);
    }

    // After reading the 5th command, it begins typing /moderation prune
    state = advanceChannelState(state);
    expect(state.pruning).toBe(true);
    expect(state.phase).toBe('typing');

    state = runUntilNextPhase(state);
    expect(state.phase).toBe('typed-hold');
    expect(activeComposerCommand(state)?.commandPrefix).toBe(PRUNE_TEMPLATE.slashCommand);

    // Dispatch -> thinking
    state = advanceChannelState(state);
    expect(state.phase).toBe('thinking');

    // Thinking finishes -> prune wipes all prior messages, leaving only the prune confirmation
    state = advanceChannelState(state);
    expect(state.phase).toBe('prune-hold');
    expect(state.messages).toHaveLength(1);
    expect(state.messages[0].template.id).toBe('mod-prune');

    // Hold ends -> chat clears and starts typing a fresh 5-command batch
    const freshBatch = COMMAND_TEMPLATES.slice(4, 9);
    state = advanceChannelState(state, () => freshBatch);
    expect(state.messages).toHaveLength(0);
    expect(state.completedInBatch).toBe(0);
    expect(state.pruning).toBe(false);
    expect(state.phase).toBe('typing');
    expect(state.batch).toEqual(freshBatch);
  });

  it('picks 5 distinct templates and avoids starting with the previous batch last command', () => {
    const first = pickRandomCommandBatch(COMMAND_TEMPLATES, 'media-rgb-split');
    expect(first).toHaveLength(COMMANDS_PER_BATCH);
    expect(new Set(first.map((item) => item.id)).size).toBe(COMMANDS_PER_BATCH);
    expect(first[0].id).not.toBe('media-rgb-split');
  });
});


describe('LiveDiscordChannel', () => {
  afterEach(() => {
    delete document.documentElement.dataset.motion;
    vi.useRealTimers();
  });

  it('renders the media command, its result and the active typing prompt in SSR', () => {
    const html = renderToStaticMarkup(<LiveDiscordChannel/>);
    expect(html).toContain('general');
    expect(html).toContain('NotSoBot');
    expect(html).toContain('APP');
    expect(html).toContain('/media-iv-glitch rgb-split');
    expect(html).toContain('RGB split cat illustration');
    expect(html).toContain('/moderation warn');
    expect(html).toContain('@spammer');
  });

  it('halts timer progression when Activity reduced motion is enabled', async () => {
    vi.useFakeTimers();
    document.documentElement.dataset.motion = 'reduce';

    const container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);

    await act(async () => {
      root.render(<LiveDiscordChannel/>);
    });

    const before = container.textContent;
    await act(async () => {
      vi.advanceTimersByTime(5000);
    });
    expect(container.textContent).toBe(before);

    await act(async () => {
      root.unmount();
    });
    container.remove();
  });
});
