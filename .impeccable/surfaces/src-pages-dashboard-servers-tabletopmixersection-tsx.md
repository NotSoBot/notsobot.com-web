# Surface Brief: D&D / Tabletop Mixer & Saved Audio Library

**File:** `notsobot.com-web/src/pages/dashboard/servers/TabletopMixerSection.tsx`  
**Parent shell:** `notsobot.com-web/src/pages/dashboard/servers/tabs/ServerMusicPage.tsx`  
**Design System:** Charcoal Studio Bench (`DESIGN.md` — Pewter First, Brass Rare)

## Intent & Hierarchy
1. **Unified Command Deck (top card):** Mode toggle (`Enable Tabletop Mode` / `Tabletop Mode Active`), VC collaboration / `DM Lock`, live connection & Account + Server `NotSoCredits` readout (`AudioCreditsBadge`), smooth draft-committed `Master` volume slider, integrated **Scenes** strip (`<Layers>` fallback, `Slots: Server x/max · You y/max`, `+ Save current mix` locked top-right), and server premium upsell (`ServerPremiumNote`) when `!guild_premium`.
2. **Dual-Bus Audio Mixers (2-column grid, `MixerCard` headers with locked top-right `+ Create X` buttons):**
   - **Background Music Well:** `+ Create Music` locked top-right, `Slots: Server x/max · You y/max`, now-playing well containing `Loop`, `Pause/Resume`, `Stop` transport + brand-brass volume slider, split preset chips (VC-load + local `<Headphones/>` preview), and **From Music Queue** quick-loop pills (without local preview).
   - **Ambience Layers Blender:** `+ Create Ambience` locked top-right, `Slots: Server x/max · You y/max`, active simultaneous layer pill (`{count} / {max} active`) with `4 with Premium` link on free servers, individual green-accent layer faders, and split additive soundscape chips (with `#take/total` cue indicator + local `<Headphones/>` cycling preview).
3. **Collaborative SFX & Discord Soundboard Grid:** `+ Create SFX` locked top-right, `Slots: Server x/max · You y/max`, unified filter/search/stop toolbar, recessed studio pads (`border-board-edge bg-board-well`) with `1–9` hotkeys, sibling VC-trigger + local `<Headphones/>` preview button (enabled even when not in VC), exact cued `#take/total` playback, and stationary 6-tab source strip (`All | Pinned | Discord Soundboard | Starter Pack | Server | My Sounds`) with `Pinned` item count badge.
4. **Saved Audio Library & Accessible Modals:** Two-column My Sounds / Server Sounds library (`view === 'library'`) with live `AudioCreditsBadge`, local `<Headphones/>` preview button on each row, and personal/server premium upsell notes; Type-first `AddAudioAssetModal` (`Music | Ambience | SFX` order matching page direction) with recessed Studio Generation Well (`Generator` + live Account/Server NotSoCredits + `Prompt` + `Length`), `[Emoji | Name | Save to (used/max)]` row, studio dashed file dropzone, `text-xs` minimum metadata copy, and full `id`/`htmlFor` label wiring.

## Stability & Invariants
- **Controls Hold Still Rule:** Mode toggle (`min-w-[9.5rem]`), Lock button/pill (`min-w-[10.5rem]`), SFX filter strip, and top-anchored modals (`anchor='top'`) never jump horizontally or vertically across state transitions.
- **Range sliders (`TabletopRangeSlider`):** Keep responsive local draft values synced from props when idle and commit changes on pointer/key release or blur rather than firing mutations on every tick.
