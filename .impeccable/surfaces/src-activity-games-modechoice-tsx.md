---
version: 1
slug: "src-activity-games-modechoice-tsx"
primary_target: "src/activity-games/ModeChoice.tsx"
related_targets: ["src/activity-games/counts.ts","src/editor/hosts/activity.tsx","src/i18n/locales/en/games.ts"]
---

# Discord Activity Home (`ModeChoice.tsx`)

Scope: Primary Activity home launcher inside Discord (`notsobot.com-web/src/activity-games/ModeChoice.tsx`, wired by `src/editor/hosts/activity.tsx`, `src/activity-games/counts.ts`, and `src/i18n/locales/{en,es,pt}/games.ts`).
Mode: **Operate** — code-led build inside NotSoBot & NotSoGames' established dark charcoal & brass visual system (`#242427` / `#1c1c1f` / `#131316`).

## Confirmed Constraints

- Fold `Editor rooms` and `Game rooms` inside their respective Edit media and Games portals (no separate 2-row `Rooms` section).
- Elevate live call presence (`Jump in with someone` + who is in the Activity right now), replace negative empty-state copy with inviting capability text, and tuck `Your settings` / `Server settings` into a compact utility strip.
- When the caller is in a voice channel (`voiceMusic` prop), surface a prominent `VoiceMusicDeck` above the Edit media / Games bento portals with voice channel badge, live playing/paused/idle status, track progress bar, stationary Pause/Resume & Skip controls for music editors, and a primary `Manage music` / `View music` button straight into the server's Music tab.
- Preserve existing `ActivityFeed` / `JoinTarget` hooks (`counts.ts`), `data-target` / `data-state` attributes on `JoinRows`, and `games.choice.back` translations across EN/ES/PT.
- Respect `Less motion` (`useActivityPrefs().lessMotion` + `prefers-reduced-motion`) by swapping animated WebPs (`magik-animated.webp`) to static frames (`magik.webp`).

## Direction contract

THESIS: Replace flat grey mode boxes and redundant room rows with a live Discord call deck where active friends lead above interactive Edit media and Games visual stages, each folding its room browser inside its own footer rail.

OWN-WORLD: Pure Neutral Charcoal (`#242427` ground, `#1c1c1f` surface, `#131316` recessed stage wells, `#3a3a42` hairlines), Bricolage Grotesque display, Figtree UI body, JetBrains Mono counts, Quiet Pewter (`#c9c9cf` / `#141417`) primary CTAs, Antique Brass (`#a38546` / `#cfb172`) active effect selection, and `#6ec98e` live presence indicators; signature move is a live NotSoLogo WebP effect-stage switcher paired opposite a recessed NotSoGames SVG squircle tray.

STORY: Friends opening the Activity immediately see who is in the call and join active rooms in one tap, or explore real media effects and game tiles before launching straight into editing, games, or room lists, with personal and server settings tucked quietly below.

FIRST VIEWPORT: Header (`h1` title + subtitle on left, active call `MemberFaces` pill + `SettingsButton` on right); full-width elevated `Jump in with someone` session deck when friends are in rooms; equal 2-column Bento portals (`Edit media` interactive effect stage + `Start editing` + `Editor rooms` left; `Games` carved 8-icon squircle tray + `Browse games` + `Game rooms` right); compact bottom utility bar (`Your settings` + `Server settings`).

FORM: Bento Hub Deck (5th on ordered candidate list; `seed:b75ca222c2878f7f`).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
