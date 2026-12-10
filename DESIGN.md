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

<!-- impeccable:design-map -->
Name: NotSoBot
Colors: primary: cta #c9c9cf; secondary: code #7cb8db; tertiary: success #2e9e5b; neutral: bg #242427; primary: cta-hover #dcdce2; primary: cta-ink #141417; primary: brand #a38546 (+32 more in the sidecar)
Fonts: Bricolage Grotesque Variable (display, headline, title); Figtree Variable (body-strong, body, label); JetBrains Mono Variable (mono)
Spacing: xs 4px, sm 8px, md 12px, lg 16px, xl 24px, gutter clamp(1rem, 4vw, 3rem)
Radius: sm 4px, md 6px, lg 8px, xl 12px, 2xl 16px, squircle 22%, full 9999px
North Star: "The Studio Bench in Charcoal"
Rules:
- The Pewter First, Brass Rare Rule. Primary actions use Quiet Pewter (`cta` with `cta-ink`); Antique Brass (`brand` / `brand-text`) is reserved for focus rings, active selection states, and small craft accents so it stays scarce and unmistakable.
- The Platform Wears Its Own Color Rule. `blurple` appears only on Discord-linked entry points (`Add to Discord`, `Log in with Discord`, Discord outline actions) and Discord marks; `telegram` (`#2aabee` / hover `#5bbdf2`, paired with `cta-ink`) appears only on Telegram-linked entry points (`Link Telegram`, `Add to a Telegram group`) and Telegram marks. Never use a platform color for status or unrelated buttons.
- Field Border Contrast Rule. Form fields (`.input`, `select`, `textarea`) use `border-field-border` (`#74747e`) so borders keep >=3:1 contrast against both `surface` and `deep`.
- (+8 more)
Elevation:
- Well Inset: inset 0 2px 6px rgb(0 0 0 / 0.6)
- Showcase Preview Drop: 0 6px 16px rgb(0 0 0 / 0.5)
- Floating Modal & Overlay: 0 25px 50px -12px rgb(0 0 0 / 0.6)
- Color Popover: 0 12px 32px rgba(0, 0, 0, 0.5)
- Active Segment: 0 1px 2px 0 rgb(0 0 0 / 0.05)
Don't:
- Don't set white text on Quiet Pewter (`cta`) or Antique Brass (`brand`) fills; always pair them with `cta-ink` / `brand-ink` (`#141417`).
- Don't use `blurple` as readable body text on dark charcoal or for non-Discord buttons.
- Don't use uppercase tracked kickers, eyebrow labels above headings, or `Sparkles` icons.
- Don't let color alone convey status, shard health, or room presence; always pair with text, icons, or avatars.
- Don't render NotSoPremium commercial pages inside the Discord Activity iframe; open external links through Discord's `openExternalLink`.
- Don't let animations or animated WebPs continue running when `prefers-reduced-motion: reduce` or `html[data-motion='reduce']` is active.
- Don't let clicking a button, tab, filter, or toggle shift that control's position on screen or cause a centered modal to jump vertically when tab content changes height; anchor variable-content modals at the top or lock their height, and stabilize stateful labels with `tabul...
Map: activity.html
Full: .impeccable/design-full.md (read a section when you need its detail)
