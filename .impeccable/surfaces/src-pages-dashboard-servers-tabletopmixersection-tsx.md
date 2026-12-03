# Surface Brief: D&D / Tabletop Mixer & Saved Audio Library

**File:** `notsobot.com-web/src/pages/dashboard/servers/TabletopMixerSection.tsx`  
**Parent shell:** `notsobot.com-web/src/pages/dashboard/servers/tabs/ServerMusicPage.tsx`  
**Design System:** Charcoal Studio Bench (`DESIGN.md` — Pewter First, Brass Rare)

## Intent & Hierarchy
1. **Unified Command Deck (top card):** Mode toggle (`Enable D&D Mode` / `D&D Mode Active`), VC collaboration / `DM Lock`, live connection & TTS pause note, smooth draft-committed `Master` volume slider, and an integrated **Scenes** strip (`<Layers>` fallback, `+ Save Scene`) inside one anchored bench panel.
2. **Dual-Bus Audio Mixers (2-column grid):**
   - **Background Music Well:** Now-playing transport (`Loop`, `Pause/Resume`, `Stop`), brand-brass volume slider, preset selector chips (starter, server, personal), and **From Music Queue** quick-loop pills. Displays an explicit `DM Locked` pill when locked by DJs/host.
   - **Ambience Layers Blender:** Active layer counter (`active / max` in tabular-nums), individual green-accent layer faders, and additive soundscape toggles. Also displays the `DM Locked` pill when read-only.
3. **Collaborative SFX & Discord Soundboard Grid:** Recessed studio pads (`border-board-edge bg-board-well`) with `1–9` hotkeys, active `border-brand` + `<Volume2>` indicator (never color-only), search filter, and stationary 6-tab source strip (`All | Pinned | Discord Soundboard | Starter Pack | Server | My Sounds`) with `Pinned` item count badge.
4. **Saved Audio Library & Accessible Modals:** Two-column My Sounds / Server Sounds library (`view === 'library'`), studio dashed file dropzone in `AddAudioAssetModal`, semantic accent tokens (`accent-brand-text`, `accent-success-text`), `text-xs` minimum metadata copy, and full `id`/`htmlFor` label wiring.

## Stability & Invariants
- **Controls Hold Still Rule:** Mode toggle (`min-w-[9.5rem]`), Lock button/pill (`min-w-[10.5rem]`), SFX filter strip, and top-anchored modals (`anchor='top'`) never jump horizontally or vertically across state transitions.
- **Range sliders (`TabletopRangeSlider`):** Keep responsive local draft values synced from props when idle and commit changes on pointer/key release or blur rather than firing mutations on every tick.
