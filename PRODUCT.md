# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Discord friends and server members/admins using NotSoBot's Discord Activity (`"Mess Around"` in voice channels, text chats, App Channels, and DMs on phones and desktop) and visitors/admins on `notsobot.com`.

## Product Purpose

NotSoBot's web home, command & tag directory, server/account dashboard, real-time multiplayer & solo Studio Editor (NotSoStudio), and the Discord Activity shell uniting Studio Editor with NotSoGames (`/games/`). Success in the Activity is friends opening it and jumping straight into a shared edit or game (or switching modes independently) in seconds.

## Positioning

Stackable live media manipulation (70+ image, GIF, video, and audio effects, generators, and templates with live multiplayer cursors) paired with 30+ original NotSoGames under one Discord Activity and account.

## Operating Context

- Discord Activity `/` shell (`notsobot.com/activity` via Discord's `*.discordsays.com` proxy, `/api`, `/cdn-nsb-gg`, and `/cdn-discord-soundboard-sounds` mappings, no unmapped external URLs, `--discord-safe-area-inset-*` mobile insets, compact PiP corner view when tabbed out), framing `notsogames.com/activity` at `/games/`.
- Shared Activity WebSocket (`EditorRoom`) streaming live `members` (`editing`, `playing`, `screen`) and `lobbies` (`EditorLobby`).
- Languages: English (`en`), Spanish (`es`), Portuguese (`pt`).

## Capabilities and Constraints

- Each participant chooses their own mode independently and can return to Modes at any time without pulling others out.
- Commercial NotSoPremium pages never render inside the Discord Activity; premium links open externally via Discord's `openExternalLink`.
- `Your settings` is available to all signed-in Activity users; `Server settings` appears only in guilds where `guild.editable` has at least one editable permission.

## Brand Commitments

- Names: NotSoBot (`notsobot.com`), NotSoStudio / Studio Editor (`notsostudio.com`, `notso.studio`), NotSoGames (`notsogames.com`).
- Voice: plain, friendly, direct, sentence-case headings and labels (no uppercase tracked kickers or eyebrows).

## Evidence on Hand

- Real NotSoBot effect outputs in `src/assets/logos/effects/*.webp` (static and `-animated.webp` pairs) and `src/assets/logos/NotSoLogo.svg`.
- Real NotSoGames squircle SVG game icons in `../notsogames.com-web/src/assets/game-icons/*.svg`.
- Live Activity socket `room.members` and `setup.lobbies`.

## Product Principles

1. One tap to join or start: active friends' rooms lead when live; starting an edit or game takes one press.
2. Show the craft, never grey boxes: media transformations and tabletop/arcade games are visibly alive at rest.
3. Independent & reversible: everyone in the call picks for themselves and switches freely.
4. Quiet utility: personal, server, and device settings stay one tap away without competing with play and creation.

## Accessibility & Inclusion

Colour never carries meaning alone (paired with icons, avatars, or text); `Less motion` (`html[data-motion='reduce']` and `prefers-reduced-motion`) halts animations including animated WebPs; phone-friendly touch targets (`>= 40px`) inside Discord safe areas.
