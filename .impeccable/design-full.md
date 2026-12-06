---
name: NotSoBot
description: Pure Neutral Charcoal studio shell for live media manipulation, bot configuration, and Discord Activity mode switching.
colors:
  bg: "#242427"
  surface: "#1c1c1f"
  surface-2: "#2a2a2f"
  surface-3: "#34343a"
  deep: "#131316"
  board: "#1b1c20"
  board-edge: "#2b2d33"
  board-well: "#111215"
  line: "#131316"
  line-strong: "#3a3a42"
  fg: "#e4e4e7"
  muted: "#aeaeb6"
  subtle: "#909099"
  code: "#7cb8db"
  cta: "#c9c9cf"
  cta-hover: "#dcdce2"
  cta-ink: "#141417"
  brand: "#a38546"
  brand-hover: "#8a6e34"
  brand-ink: "#141417"
  brand-text: "#cfb172"
  blurple: "#5865f2"
  blurple-hover: "#4752c4"
  success: "#2e9e5b"
  success-text: "#6ec98e"
  success-strong: "#1f7a44"
  warning: "#e69f28"
  warning-text: "#f0bc5e"
  danger: "#d94854"
  danger-strong: "#bd3340"
  danger-strong-hover: "#a62a36"
  danger-text: "#f2949c"
  shard-ready: "#2e9e5b"
  shard-resuming: "#e69f28"
  shard-identifying: "#e8723a"
  shard-connecting: "#a38546"
  shard-open: "#f0d259"
  shard-closed: "#d94854"
  shard-dead: "#747882"
typography:
  display:
    fontFamily: "Bricolage Grotesque Variable, Figtree Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.11
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Bricolage Grotesque Variable, Figtree Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.33
  title:
    fontFamily: "Bricolage Grotesque Variable, Figtree Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.4
  body-strong:
    fontFamily: "Figtree Variable, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.43
  body:
    fontFamily: "Figtree Variable, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
  label:
    fontFamily: "Figtree Variable, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.33
  mono:
    fontFamily: "JetBrains Mono Variable, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  xl: "12px"
  2xl: "16px"
  squircle: "22%"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  gutter: "clamp(1rem, 4vw, 3rem)"
components:
  button-primary:
    backgroundColor: "{colors.cta}"
    textColor: "{colors.cta-ink}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.lg}"
    padding: "8px 16px"
  button-primary-hover:
    backgroundColor: "{colors.cta-hover}"
  button-primary-large:
    backgroundColor: "{colors.cta}"
    textColor: "{colors.cta-ink}"
    rounded: "{rounded.lg}"
    padding: "16px 32px"
  button-discord:
    backgroundColor: "{colors.blurple}"
    textColor: "#ffffff"
    typography: "{typography.body-strong}"
    rounded: "{rounded.lg}"
    padding: "8px 16px"
  button-discord-hover:
    backgroundColor: "{colors.blurple-hover}"
  button-secondary:
    backgroundColor: "{colors.surface-3}"
    textColor: "{colors.fg}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.lg}"
    padding: "8px 16px"
  button-secondary-hover:
    backgroundColor: "{colors.line-strong}"
  button-outline-brand:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.fg}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.lg}"
    padding: "8px 16px"
  button-outline-brand-hover:
    backgroundColor: "{colors.surface-3}"
  button-ghost:
    textColor: "{colors.muted}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.lg}"
    padding: "8px 16px"
  button-ghost-hover:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.fg}"
  button-danger:
    backgroundColor: "{colors.danger-strong}"
    textColor: "#ffffff"
    typography: "{typography.body-strong}"
    rounded: "{rounded.lg}"
    padding: "8px 16px"
  button-danger-hover:
    backgroundColor: "{colors.danger-strong-hover}"
  input:
    backgroundColor: "{colors.deep}"
    textColor: "{colors.fg}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "8px 12px"
  search-input:
    backgroundColor: "{colors.surface-3}"
    textColor: "{colors.fg}"
    rounded: "{rounded.lg}"
    height: "48px"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
  portal-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.2xl}"
    padding: "20px"
  showcase-well:
    backgroundColor: "{colors.board-well}"
    rounded: "{rounded.xl}"
    padding: "14px"
  effect-pill:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "4px 10px"
  effect-pill-selected:
    textColor: "{colors.brand-text}"
  chip:
    backgroundColor: "{colors.line-strong}"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "2px 10px"
  segmented-bar:
    backgroundColor: "{colors.deep}"
    rounded: "{rounded.lg}"
    padding: "4px"
  segmented-item-active:
    backgroundColor: "{colors.surface-3}"
    textColor: "#ffffff"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "6px 12px"
  modal:
    backgroundColor: "{colors.bg}"
    rounded: "{rounded.xl}"
---

# Design System: NotSoBot

## Overview

**Creative North Star: "The Studio Bench in Charcoal"**

NotSoBot is a dark studio bench built in Pure Neutral Charcoal so distorted images, animated GIFs, video timelines, and 30+ game icons carry all the visual noise instead of the chrome around them. The web site, server dashboard, and Discord Activity share one quiet charcoal stack (`bg`, `surface`, `deep`) framed by hairline strokes rather than heavy drop shadows, letting real media outputs and live room presence sit forward at rest without grey placeholder boxes.

Primary interactions stay calm and unmistakable: Quiet Pewter buttons lead everyday actions, Antique Brass marks active focus, selections, and craft indicators, and Discord Blurple is strictly reserved for Discord-native entry points (`Add to Discord`, `Log in with Discord`). Typography pairs the characterful geometric curves of Bricolage Grotesque for page and modal headings with Figtree's clean sentence-case prose and JetBrains Mono's crisp command and tag syntax.

Inside Discord's Activity iframe, the bench compresses cleanly around phone thumbs and safe-area insets. Mode portals pair recessed `board-well` media and game showcases with one-tap primary CTAs, live multiplayer room rows elevate active friends at the top, and personal or server settings tuck quietly below without competing with creation or play.

**Key Characteristics:**
- Pure Neutral Charcoal tonal layering (`deep` `#131316`, `surface` `#1c1c1f`, `bg` `#242427`, `surface-2` `#2a2a2f`, `surface-3` `#34343a`) with `1px` hairline borders instead of resting shadows.
- Quiet Pewter primary CTAs (`cta` `#c9c9cf` on `cta-ink` `#141417`) paired with Antique Brass (`brand` `#a38546` / `brand-text` `#cfb172`) for focus, selection, and craft highlights.
- Discord Blurple (`blurple` `#5865f2`) quarantined exclusively to Discord-branded actions.
- Bricolage Grotesque Variable for `h1`–`h2` headings, Figtree Variable for `h3+`, body, and labels, and JetBrains Mono Variable for commands, tagscript, IDs, and tabular counters.
- Sentence-case copy across every heading, label, and button—never uppercase tracked kickers or eyebrows.
- Live media and game craft shown directly in recessed `board-well` frames, honoring `prefers-reduced-motion` and the Activity's `Less motion` mode (`html[data-motion='reduce']`).

## Colors

The palette pairs an achromatic Pure Neutral Charcoal surface hierarchy with Quiet Pewter primary controls, Antique Brass accents, and high-contrast semantic text tints.

### Primary
- **Quiet Pewter** (`cta`, `cta-hover`, `cta-ink`): Primary action fill (`cta`) with a lighter hover step (`cta-hover`) and deep charcoal ink (`cta-ink`) for start, join, save, and confirmation buttons.
- **Antique Brass** (`brand`, `brand-hover`, `brand-ink`, `brand-text`): Warm metallic accent for `:focus-visible` outlines, text selection washes (`40%` mix), active media preview borders, selected effect pills, spinners, and fallback guild avatar fills (`brand` + `brand-ink`). Use `brand-text` for all readable brass text, links, and icons on dark surfaces.

### Secondary
- **Discord Blurple** (`blurple`, `blurple-hover`): Reserved strictly for Discord actions—inviting the bot (`Add to Discord`), signing in with Discord, and Discord-outlined buttons. Never used as body text on dark charcoal or for non-Discord CTAs.
- **Code Sky** (`code`): Cool cyan-blue ink for inline code, command signatures, tagscript syntax, `.code-block` snippets, and disclosure links.

### Tertiary
- **Emerald Success** (`success`, `success-text`, `success-strong`): Live room presence dots (`1.5`px–`6`px indicator beside `success-text` copy), ready shard dots, `20%` tinted success chips, active toggle switches, and confirmation toasts.
- **Amber Warning** (`warning`, `warning-text`): Non-blocking Activity notices (`10%` fill with `40%` border), `90%+` character counters, warning chips, and resuming shard status.
- **Crimson Danger** (`danger`, `danger-strong`, `danger-strong-hover`, `danger-text`): Destructive buttons (`danger-strong`), invalid field borders (`danger`), inline errors, over-limit counters, and error toast icons (`danger-text`).
- **Gateway Shard States** (`shard-ready`, `shard-resuming`, `shard-identifying`, `shard-connecting`, `shard-open`, `shard-closed`, `shard-dead`): Dedicated seven-state indicator dots for the `/status` shard grid, paired with text labels.

### Neutral
- **Charcoal Ground** (`bg`): Primary page canvas and modal dialog background (`#242427`).
- **Panel Charcoal** (`surface`): Primary card, navbar, footer, toast, and portal card fill (`#1c1c1f`).
- **Raised Charcoal** (`surface-2`, `surface-3`): Subtle hover steps, skeleton tiles, active segmented controls, and secondary button fills (`#2a2a2f`, `#34343a`).
- **Charcoal Deep** (`deep`): Recessed input wells, `.code-block` backgrounds, `Segmented` bar tracks, `ColorPicker` popovers, and `activity.html` theme color (`#131316`).
- **Board Slab & Well** (`board`, `board-edge`, `board-well`): Shared recessed showcase framing (`ModeChoice` effect preview and game icon grid) aligning visually with NotSoGames (`#1b1c20`, `#2b2d33`, `#111215`).
- **Hairline Borders** (`line`, `line-strong`): `1px` structural dividers (`line`) and crisp interactive container borders (`line-strong`).
- **Ink Ramp** (`fg`, `muted`, `subtle`): Crisp off-white body text (`fg`), secondary descriptions and nav links (`muted`), and hints, timestamps, and metadata (`subtle`), with pure `#ffffff` used selectively for primary headings and active nav states.

### Named Rules
**The Pewter First, Brass Rare Rule.** Primary actions use Quiet Pewter (`cta` with `cta-ink`); Antique Brass (`brand` / `brand-text`) is reserved for focus rings, active selection states, and small craft accents so it stays scarce and unmistakable.
**The Blurple Means Discord Rule.** `blurple` appears only on Discord-linked entry points (`Add to Discord`, `Log in with Discord`, Discord outline actions). Never borrow blurple for generic primary CTAs or decorative pills.
**The Text Tint Contrast Rule.** Always pair dark surfaces with `brand-text`, `success-text`, `warning-text`, and `danger-text` when rendering readable labels or links; keep `brand`, `success`, `warning`, and `danger` for borders, dots, switches, and fills.
**The Mark Beside the Ink Rule.** Color never carries status, shard state, or presence meaning alone—every indicator dot, chip tone, or validation border is paired with text, an icon, or an avatar.

## Typography

**Display Font:** Bricolage Grotesque Variable (with Figtree Variable, ui-sans-serif, system-ui, sans-serif)
**Body Font:** Figtree Variable (with ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif)
**Label/Mono Font:** JetBrains Mono Variable (with ui-monospace, SFMono-Regular, Menlo, monospace)

**Character:** Self-hosted variable fonts keep third-party requests out of both the site and Discord's proxy. Bricolage Grotesque lends playful editorial weight to `h1` and `h2` landmarks, while Figtree handles dense command docs, dashboard tables, and `h3+` titles cleanly in sentence case and JetBrains Mono locks down tagscript and numeric readouts.

### Hierarchy
- **Display** (700/500, `2.25rem`–`3.75rem`, `line-height: 1.11`, `letter-spacing: -0.025em`): Page hero headlines (`HomePage`, `PageHero`) and Activity `ModeChoice` title (`text-2xl sm:text-4xl`).
- **Headline** (600, `1.5rem`, `line-height: 1.33`): Section headings and `ModeChoice` portal headings (`text-xl sm:text-2xl`).
- **Title** (600, `1.25rem`, `line-height: 1.4`): Modal headers (`ActivitySettings`, `GuideSheet`) and footer wordmark.
- **Body Strong** (600, `0.875rem`, `line-height: 1.43`): Button labels (`.btn`), form labels, usernames, and active tabs.
- **Body** (400, `0.875rem`–`1rem`, `line-height: 1.43`–`1.625`): General descriptions, `.prose-legal` copy, and navigation links, capped at `--max-width-prose: 50ch`.
- **Label** (500, `0.75rem`, `line-height: 1.33`): Chips, hints, presence counts, and helper text (`tabular-nums` on counts).
- **Mono** (400, `0.875rem` / `0.85em` inline, `line-height: 1.43`): `.code-block`, inline `<code>`, command syntax, snowflake IDs, hex inputs, and `lobbyCount` badges.

### Named Rules
**The Sentence Case Rule.** All headings, section labels (`.section-label`), chips, and buttons use sentence case (`font-semibold` or `font-medium`). Never add uppercase tracked kickers or eyebrows above headings, and keep `h3` and smaller titles in Figtree.
**The Narrow Measure Rule.** Body prose caps at `--max-width-prose: 50ch` rather than `65ch`, because Figtree's glyphs run narrower than the `0` character and `50ch` produces the intended ~70-character reading line.

## Layout

NotSoBot operates across two spatial envelopes built on the same CSS tokens:

- **Public Site & Dashboard:** `.container-page` centers content up to `160rem` (`2560px`) with fluid horizontal gutters (`padding-inline: clamp(1rem, 4vw, 3rem)`). A sticky `64px` (`h-16`) `Navbar` sits above full-bleed `PageHero` bands (`py-10 sm:py-12` on `surface` with `border-b border-line`) and responsive grids (`md:grid-cols-2`, `md:grid-cols-4`, and `lg:grid-cols-[minmax(0,1fr)_31.25rem]` on `HomePage`, where `#home-channel` holds a locked `484px` desktop / `464px` mobile Discord `#general` showcase envelope above a 4-card destination strip).
- **Discord Activity Shell (`activity.html` & `ModeChoice.tsx`):** Reads Discord's `--discord-safe-area-inset-*` custom properties (falling back to `env(safe-area-inset-*)`) into `--sait`, `--saib`, `--sail`, and `--sair`, and computes `--editor-height: calc(100dvh - var(--sait) - var(--saib))`. When a mobile keyboard opens (`:root[data-keyboard]`), `--saib` collapses to `0px` and `--editor-height` clamps to `--visible-bottom - --sait` with `overflow: hidden`.
- **ModeChoice Rhythm:** Centered `max-w-4xl` (`896px`) container with `min-h-[var(--editor-height,100dvh)]`, `14px` (`gap-3.5`) mobile / `20px` (`sm:gap-5`) desktop vertical rhythm, 2-column mode portals (`md:grid-cols-2`), and an edge-to-edge `gap-px` live `JoinRows` grid (1 column on phones, 2 columns for 2 targets on `sm+`, 3 columns for 3 targets on `lg+`).
- **Breakpoints:** `sm` (`640px`), `md` (`768px`), `lg` (`1024px`), `xl` (`1280px`), `max` (`2560px`).

### Named Rules
**The Safe-Area Viewport Rule.** Activity screens lay out inside `var(--editor-height, 100dvh)` and pad fixed bottom chrome (such as `ToastProvider`) by `var(--saib, 0px)` so Discord's mobile header, home bar, and soft keyboard never clip controls.
**The Phone Touch & Zoom Floor Rule.** Interactive Activity buttons and `.btn-sm` on mobile maintain a minimum `36px`–`40px` (`max-sm:min-h-9` / `min-h-10`) tap target, and text inputs render at `16px` (`text-base sm:text-sm`) on phones so iOS Safari does not auto-zoom on focus.
**The Controls Hold Still Rule.** Clicking a button, switching tabs or filters, or toggling stateful labels (`Copy` → `Copied`, `Live Crew` ↔ `Bio-Codex`) never shifts that control's position on screen or causes a modal header to jump; anchor variable-height dialogs at the top or lock their height, reserve conditional slots, and size dynamic labels with `min-w-*` / `tabular-nums`.

## Elevation & Depth

Depth is built primarily through tonal charcoal layering (`deep` < `surface` < `bg` < `surface-2` < `surface-3`) and crisp `1px` borders (`border-line` / `border-line-strong`). Resting chrome cards, navbars, chips, and buttons stay completely flat; shadows appear only on recessed media/game showcase wells (`board-well`), floating portals (`Modal`, `Toast`, `ColorPicker`, `Tooltip`, `AuthControls` menu), and interactive drag thumbs.

### Shadow Vocabulary
- **Well Inset** (`box-shadow: inset 0 2px 6px rgb(0 0 0 / 0.6)`): Recessed `board-well` showcase containers in `ModeChoice` so media previews and game tiles sit behind the `surface` card face.
- **Showcase Preview Drop** (`box-shadow: 0 6px 16px rgb(0 0 0 / 0.5)`): Lifts the active transformed logo inside the `ModeChoice` effect well; individual game squircles use `0 2px 6px rgb(0 0 0 / 0.4)`.
- **Floating Modal & Overlay** (`box-shadow: 0 25px 50px -12px rgb(0 0 0 / 0.6)`): Portaled `Modal` dialogs over `bg-black/70` + `backdrop-blur-sm` dimming (`Toast` uses `rgb(0 0 0 / 0.5)`, `Tooltip` and `AuthControls` dropdowns use `rgb(0 0 0 / 0.4)`).
- **Color Popover** (`box-shadow: 0 12px 32px rgba(0, 0, 0, 0.5)`): `ColorPicker` floating panel on `bg-deep`.
- **Active Segment** (`box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05)`): Subtle lift on the selected `Segmented` tab (`bg-surface-3`).

### Named Rules
**The Flat Chrome, Floating Overlay, Recessed Well Rule.** Resting UI cards, toolbars, buttons, and chips never carry drop shadows; reserve shadows strictly for portaled overlays/menus and recessed `board-well` showcase frames.

## Shapes

Corners step systematically by container scale so controls read cleanly at every nesting depth:
- **4px (`rounded`)**: `Chip` badges, `.chip`, `.code-block`, inline `<code>`.
- **6px (`rounded-md`)**: `.input` fields, `select.input`, small search inputs, active `Segmented` segments, `StatTile`, modal close buttons.
- **8px (`rounded-lg`)**: `.btn` family, `.card`, `Segmented` outer track, `SearchInput` (`md`/`lg`), `Toast` cards, `SettingsButton`, `ModeChoice` effect pills.
- **12px (`rounded-xl`)**: `Modal` dialog frame, `ColorPicker` popover, `ModeChoice` `board-well` showcase boxes and bottom settings pills, notice banners.
- **16px (`rounded-2xl`)**: `ModeChoice` mode portal cards, `JoinRows` grouped table container, `GuildIcon` server avatars (`20px` compact / `64px` default).
- **22% (`rounded-[22%]`)**: NotSoGames showcase squircle tiles inside `ModeChoice`.
- **9999px (`rounded-full`)**: Presence pills, `lobbyCount` badges, `Toggle` tracks/thumbs, `Spinner`, live green status dots.

## Components

### Buttons
Tactile, flat-at-rest controls with `150ms` color transitions and `2px` `brand` `:focus-visible` outlines.
- **Shape:** `8px` radius (`rounded-lg`), `font-semibold`, `text-sm` (`14px`), `gap-2`, `select-none`.
- **Primary (`.btn-primary`):** `cta` background (`#c9c9cf`) with `cta-ink` text (`#141417`), `8px 16px` padding (`.btn-lg`: `16px 32px`, `text-lg`, `font-medium`), shifting to `cta-hover` (`#dcdce2`) on hover.
- **Discord (`.btn-discord`, `.btn-outline-discord`):** `blurple` fill with `#ffffff` text (`blurple-hover` on hover) or `surface-2` fill with `1px` `blurple` border.
- **Secondary / Outline / Ghost / Danger:** `.btn-secondary` (`surface-3` → `line-strong` hover), `.btn-outline-brand` (`surface-2` with `1px` `brand` border → `surface-3` hover), `.btn-ghost` (`muted` text → `surface-2` + `fg` hover), `.btn-danger` (`danger-strong` + `#ffffff` text → `#a62a36` hover). Compact `.btn-sm` uses `6px 12px`, `text-xs`, and enforces `min-h-9` (`36px`) below `sm`.

### Chips
Compact status, tag, and filter pills that pair background tint (`20%` opacity on semantic tones) with high-contrast `-text` ink.
- **Style:** `4px` radius (`rounded`), `2px 6px` (`Chip`) or `2px 10px` (`.chip`), `text-xs font-medium` (or `text-sm` on `.chip`), no border.
- **Variants:** `neutral` (`line-strong` / `muted`), `brand`, `success`, `warning`, `danger`, and `fuchsia` (`#eb459e/20` / `#f47fbf`), plus optional `FloatingTooltip` on hover/focus.

### Cards / Containers
Flat `surface` slabs bounded by `1px` `line` or `line-strong` hairlines.
- **Corner Style:** `8px` (`rounded-lg`) for standard `.card` and dashboard panels; `16px` (`rounded-2xl`) for `ModeChoice` portals and `JoinRows`.
- **Background & Border:** `surface` fill with `1px` `line` (hovering to `line-strong` on `.card-hover`) or `line-strong` on Activity portals.
- **Internal Padding:** `14px`–`20px` (`p-3.5 sm:p-5`) on portals; `8px 12px` (`px-3 py-2`) on `StatTile`.

### Inputs / Fields
Recessed dark wells with clear focus transitions to Antique Brass.
- **Style:** `.input` uses `deep` (`#131316`) background, `1px` `line` border, `6px` radius (`rounded-md`), `8px 12px` padding, `fg` text, `subtle` placeholder, and `16px` mobile / `14px` desktop font size. `SearchInput` uses `surface-3` background, `rounded-lg` (`md`/`lg`), leading `Search` icon, and inline clear `X` button.
- **Focus / Error:** Border shifts to `brand` on focus (`outline-none`); `aria-invalid='true'` shifts border to `danger`.
- **Segmented & Toggle:** `Segmented` nests `rounded-md` radio buttons (`surface-3` + `#ffffff` active) inside a `deep` `rounded-lg` track (`p-1`) with arrow-key navigation; `Toggle` renders a `44×24px` (`w-11 h-6`) pill switch (`success` when checked).

### Navigation
- **Navbar:** Sticky `64px` (`h-16`) `surface` header (`border-b border-line`), interactive `NotSoLogo` that swaps through `effects/*.webp` on pointer hover, sentence-case `NavLink` items (`muted` → `#ffffff`), `AuthControls`, and a mobile `fade-in` drawer with full-width `.btn-discord` CTA.
- **PageHero:** Full-width `surface` header band (`border-b border-line`, `py-10 sm:py-12`) anchoring public pages with consistent `h1` (`text-3xl sm:text-4xl font-semibold text-white`), `50ch` `muted` description, and optional `badge`/`aside`/`children` search slot.
- **Footer:** `surface` band (`border-t border-line`) with rotating `FooterQuote`, support/GitHub icon links, `LanguagePicker`, and link column.

### Overlays & Showcase Wells
- **Modal:** Portaled to `document.body`, trapping focus, restoring opener focus, locking body scroll, and animating in via `modal-in` (`200ms cubic-bezier(0.2, 0.9, 0.3, 1.1)`) on `bg` with `border-line-strong` and `rounded-xl`.
- **Toast:** Portaled bottom-right stack (`bottom-0`, `pb-[calc(1rem+var(--saib,0px))]`) lifting automatically above sticky footers via `useToastClearance`, with `surface` fill, `60%` `success`/`danger` border, optional `brand-text` action, and pause-on-hover/focus timer.
- **ModeChoice Showcase Wells:** Recessed `board-well` (`#111215`) boxes inside `surface` mode portals (`border-board-edge`, `rounded-xl`) framing either the live `NotSoLogo → Effect` transformation with interactive `effect-pill` selectors or the 5-column NotSoGames squircle icon showcase (`+N` overflow tile in `Bricolage` `tabular-nums`).

## Do's and Don'ts

### Do:
- **Do** use Quiet Pewter (`cta` / `cta-ink`) for primary non-Discord actions and keep Antique Brass (`brand` / `brand-text`) scarce for focus rings, active selections, and craft highlights.
- **Do** reserve `blurple` (`#5865f2`) strictly for Discord actions (`Add to Discord`, `Log in with Discord`, Discord outline links).
- **Do** pair `brand-text`, `success-text`, `warning-text`, and `danger-text` with dark surfaces whenever color appears as readable text or icons.
- **Do** set `h1` and `h2` in `Bricolage Grotesque Variable`, `h3+` and copy in `Figtree Variable` at `<= 50ch` measure, and commands/tagscript/IDs in `JetBrains Mono Variable`—always in sentence case.
- **Do** keep UI chrome flat (`surface` / `bg` + `1px` `line` / `line-strong` hairlines), reserving shadows for portaled overlays (`Modal`, `Toast`, `ColorPicker`, `Tooltip`) and recessed `board-well` showcase frames.
- **Do** respect Discord Activity safe areas (`--sait`, `--saib`, `--editor-height`, `:root[data-keyboard]`), `>= 36px–40px` touch targets, `16px` mobile input text, and `html[data-motion='reduce']` / `prefers-reduced-motion`.
- **Do** show real media effect previews and game squircle tiles inside showcase wells rather than generic icons or grey placeholders.

### Don't:
- **Don't** set white text on Quiet Pewter (`cta`) or Antique Brass (`brand`) fills; always pair them with `cta-ink` / `brand-ink` (`#141417`).
- **Don't** use `blurple` as readable body text on dark charcoal or for non-Discord buttons.
- **Don't** use uppercase tracked kickers, eyebrow labels above headings, or `Sparkles` icons.
- **Don't** let color alone convey status, shard health, or room presence; always pair with text, icons, or avatars.
- **Don't** render NotSoPremium commercial pages inside the Discord Activity iframe; open external links through Discord's `openExternalLink`.
- **Don't** let animations or animated WebPs continue running when `prefers-reduced-motion: reduce` or `html[data-motion='reduce']` is active.
- **Don't** let clicking a button, tab, filter, or toggle shift that control's position on screen or cause a centered modal to jump vertically when tab content changes height; anchor variable-content modals at the top or lock their height, and stabilize stateful labels with `tabular-nums` / `min-w-*`.
