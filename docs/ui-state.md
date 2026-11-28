# UI state patterns

Most UI bugs here have come from *implicit state machines*: a handful of `useState` flags plus a mutation that together
encode one flow (confirm → pending → error → done, edit → saving → saved) and drift into combinations nobody meant.
These are the shared pieces and the rules that keep those flows honest. Reach for them before hand-rolling the shape again.

## Shared primitives

| Need | Use | Where |
|---|---|---|
| "Copied" check mark after copying | `CopyButton`, or `useCopied()` for custom UI | `src/components/ui/CopyButton.tsx`, `src/hooks/useCopied.ts` |
| Filters / search / page in the URL | `useSearchParamState()` (+ `LocalSearchParamsContext` inside a modal over a list) | `src/hooks/useSearchParamState.ts` |
| Page left empty after deleting the last row | `useStepBackFromEmptyPage()` | `src/hooks/useSearchParamState.ts` |
| ← / → between items in a browsing modal | `useArrowKeyNavigation()` / `isArrowNavigationTarget()` | `src/hooks/useArrowKeyNavigation.ts` |
| Close a menu/popover on outside click or Escape | `useDismiss(ref, open, close)` | `src/hooks/useDismiss.ts` |
| Form edits over saved server values | `useDraft(saved)`: `values`, `changes`, `dirty`, `set`, `reset`, `commit(sent)`; fields compare by value (`sameValue`), so a list edited back to what's saved is clean | `src/pages/dashboard/settings/useDraft.ts`, `sameValue.ts` |
| Per-row state in an index-keyed list editor | `useReplacedFromOutside(value, onChange, onReplaced)`: clears open panels / row errors when a save or discard replaces the list | `src/pages/dashboard/servers/settingsValue.ts` |
| Loading / error / empty / ready for a list | `listView({pending, steppingBack, failed, count})` | `src/pages/dashboard/files/listView.ts` |
| A polled query that may be stale | `queryViewState(query)` → `loading`, `failed`, `stale`, `refreshing`, `ready` | `src/pages/dashboard/admin/queryState.ts` |
| A long list sent in parts | `sendInChunks` + `keysToSend` (Retry sends only what was refused or never went) | `src/pages/dashboard/admin/bulkSend.ts` |
| A request id that must survive a closed dialog | `grantAttempt(last, user, amount, newId)` | `src/pages/dashboard/admin/creditGrant.ts` |
| Dialog form `data-state` from a mutation | `dialogFormState(mutation)` | `src/pages/dashboard/admin/moderationState.ts` |
| The Activity's api token | `ActivityToken` (`get`, renews once the site drops it; `isRenewing` / `subscribeRenewing` while it does) | `src/editor/hosts/activityToken.ts` |
| Yes/no for destructive actions | `ConfirmDialog` (`pending`, `error`, `confirmPhrase`, `acknowledgement`) | `src/components/ui/ConfirmDialog.tsx` |
| Unsaved edits when leaving a page | `SaveBar` + `UnsavedChangesGuard` (`state.skipUnsavedGuard` to pass a confirmed discard) | `src/pages/dashboard/ui.tsx` |
| Dialogs, scroll lock, focus, Escape | `Modal` (keeps a stack; `openModalCount()`) | `src/components/ui/Modal.tsx` |

## Rules

**One mode, one piece of state.** Dialogs that can't be open together are one union, not several nullables:
`useState<{kind: 'rename', voice: Voice} | {kind: 'delete', voice: Voice} | null>(null)` (see `ApplicationsPage`).

**Don't duplicate mutation status.** `mutation.isPending`, `mutation.error` and `mutation.variables` (which row is busy)
already exist; extra `saving`/`busyKey`/`pendingId` flags drift from them.

**Never `mutation.reset()` while it's pending.** In TanStack Query v5 that detaches the observer: the call's
`onSuccess`/`onError` never fire, `isPending` goes false and Save re-enables mid-request. Guard it:
`if (!mutation.isPending) mutation.reset()`.

**Reset a confirm's mutation when the dialog closes,** or reopening it shows the last attempt's error.

**Per-call callbacks die with the component.** `mutate(v, {onSuccess})` callbacks don't run once the component has
unmounted (a keyed detail modal stepping to the next item, a row removed from the cache before invalidation finishes).
When the feedback must survive, use `mutateAsync` (see `useUndoStatusAction`), or keep the component mounted until it
settles.

**Saves mustn't wipe what was typed meanwhile.** After a save, `draft.commit(sent)` drops only the edits that still equal
what was sent; `reset()` drops everything. Same for plain inputs: clear a message box only if it still holds the text
that was sent.

**Snapshot what a dialog acts on when it opens.** Lists poll and caches update optimistically; a confirm that reads
live data can change its title, phrase or targets under the user (selected ids, `blocked`, pending identities).

**Report "dirty" upward with cleanup.** A child that tells its parent it has unsaved edits must report `false` on
unmount (`useEffect(() => () => onDirtyChange(false), [])`), or the parent keeps prompting after the child is gone.

**A background refetch error never replaces what's on screen.** Show the error panel only when there's no data
(`isError && !data`), and put a "Couldn't refresh" note by data that a poll failed to refresh (`queryViewState`).
Content a page loads after mounting either throws to the route (`throwOnError`, as the docs and guides do) or shows
its own `failed`; it never just waits on `data`.

**A write into a polled query cancels the poll first.** `await queryClient.cancelQueries(key)` before `setQueryData`,
or a refetch already in flight puts the old value back. A `cache.put` with no invalidate needs a non-awaited
`onSettled` invalidate for the same reason.

**Things that vanish by themselves refetch on error.** A delete or edit of a reminder, file or voice that the bot or
another tab already removed answers 404; refetch the list so the row goes instead of failing Retry forever.

**A list modal shows the fetched item once it leaves the list.** `inList ? listedItem : linked.data ?? listedItem`: the
last copy from `useOpenListItem` is only a placeholder while the item is fetched by id.

**Irreversible submits guard with a ref.** A report to an outside body (NCMEC) sets a ref on click; `isPending` renders
a moment too late to stop a fast second click. A request id meant to stop a double send survives the dialog closing
until the request is known to have gone through (`creditGrant.ts`).

**Long lists go a chunk at a time.** Keep each item's answer, show "N of M sent", and Retry only what was refused or
never went (`bulkSend.ts`). Snapshot the rows when the send starts so a poll can't re-derive them mid-send.

**Index-keyed rows reset when the list is replaced.** After a save (the api may sort) or a discard, per-row state (an open
panel, a field error) belongs to another row; `useReplacedFromOutside` clears it.

**Dashboard pages reused outside `RequireAuth`** (the Activity's Your settings) wait for a user and show the session's
failure themselves, with Retry.

**Nested dialogs freeze the one below.** Keyboard shortcuts on a browsing modal check `isArrowNavigationTarget()`, and
per-item bodies are keyed by item id so a nested dialog's state can't carry over to another item.

## The Activity and the editor

`src/editor` and `src/activity-games` run on a websocket next to http, so most of their state machines have a second
writer (the room, the game) and a slower one (an upload, a join). The rules above hold, plus these.

**A late answer asks whether its screen is still there.** A join, create, fork or upload that finishes after the user
moved on must not navigate. The Activity host's `setPhase(to, from)` drops a change whose `from` is no longer the phase
on screen, and `failed` is final. Elsewhere use a token or sequence number (`useRoomPages`, `LobbyList`).

**One action at a time is one piece of state.** A screen that can start several things (join this room, start a new one,
quick play) holds one union for "what is this screen doing" (`RoomsAction` in `GameRooms`, `joining` in `LobbyList`,
`StartState` in `StartScreen`) and disables the rest while it is set. Per-row flags let two run at once.

**Pointer gestures name their pointer.** A gesture's state carries the `pointerId` that started it; other pointers are
ignored, and it ends on `pointerup`, `pointercancel`, `lostpointercapture` or a mouse move with no button down. Letter
Trail's input is a pure reducer (`letterTrailInput.ts`, `trailReduce`) so it can be checked without a browser.

**A field being typed in shows what was typed.** In a room every keystroke is an op the api may refuse, and a refusal
puts the step back. `useFieldDraft` (`ParamControls.tsx`) keeps the text while the field has focus and still forwards
every change; drop the draft when another control changes the same value.

**A failure is its own state, with a way out.** Not "missing", not "up to date", not `null`: `failed` with Retry or
Back. Only a 404 is "doesn't exist".

**Don't lock with `<fieldset disabled>` alone.** It doesn't cover drag-and-drop, portals (colour picker, dialogs) or a
change that finishes after an await. The document hook refuses edits itself while `editLock` is set.

**No answer isn't a failure.** A write the api may still be finishing (Publish to the hub runs a check for up to 90 s)
that times out or loses its connection reads the thing back before saying anything: publishing shows `confirming`
while it rereads the template (`GET /editor/templates/<code>`), then its verdict, or "didn't go through" with Retry
(`src/editor/hub/publishOutcome.ts`). An api error with its own code is the api's verdict and is shown as it is.

**Phase and status switches end in a `never` check,** with no runtime throw when the value comes off the wire.

**One token, one holder.** In the Activity, read the api token from `ActivityToken.get`, never from `tokenStorage` or a
copy. It writes `tokenStorage` for the site's api client, and when the site drops the token (a 401) it signs in again
from the proxy headers: one renewal at a time, 30 s apart, at most 3 per launch. The socket takes a getter, so every
`hello` sends the current token.

**A token renewal isn't a sign-out.** While one is on its way the site's token is gone, which `useAuth` reads as
`anonymous`. The host passes `renewing` (`ActivityToken.isRenewing`) to the Server and Your settings screens, and their
`HeldSession` (`SettingsScreen.tsx`) gives everything below the last authenticated session while the renewal runs and
while the new token's user loads (`holdsSession` in `frameState.ts`): nothing unmounts, unsaved edits stay, the frame
says "Signing you in again…". Only a renewal that failed or wasn't tried shows the signed-out card.

**The games frame is kept, not reloaded.** The games half (`GamesFrame` in `activity.tsx`, the `games_frame` phase)
stays in the page, `hidden`, for 5 minutes after its Back (`GAMES_FRAME_KEEP`); after that it's taken out. Coming back
in time shows the same frame and calls the games half's `onShown` listener (`src/activity/shell.ts`), which renders
its screens again from the new launch. Everything that follows the games half (the profile line, the connection notice,
the small view, `setScreen`) goes by the phase, never by whether the frame is in the page, and the shell's
`setPresence` ignores the games half unless the phase is `games_frame`.

## The worker

**Edge caches keep only good answers.** A worker `fetch` with `cf` caching uses
`cacheTtlByStatus: {'200-299': ttl, '300-599': 0}` (`worker/api.ts`), never a bare `cacheTtl`, which caches errors too.
A non-ok body is cancelled, not left unread. Page matching is the pure `findPage` (`worker/pages.ts`); its test checks
every route resolves to its own key, so reordering `PAGES` can't hand one page another's metadata.

**A path that's no page is a 404, a missing item on a page isn't.** `/wp-admin`, `/x.php` or `/.env` match no route:
a path that looks like a file is served only when static assets has it (`serveFile`, with `not_found_handling: "none"`
in wrangler.jsonc so a missing file is a bare 404, not the shell), anything else gets the app's not-found page with a
404. A tag, template or command page whose item is missing stays a 200 with the generic metadata, since Discord shows
no embed for a 404 link.

### State in the DOM

Screens put their state on their root as `data-*`, so a test or an agent driving a browser reads it without parsing
translated text. Add one when you add a state; keep the values equal to the union's.

| Where | Attributes |
|---|---|
| Activity root | `data-state` (the phase: `loading`, `failed`, `choice`, `lobbies`, `start`, `editor`, `games_frame`, `server_settings`, `user_settings`, or `crashed`), `data-step` while loading, `data-failure` when failed, `data-layout` (`full`, `compact`) |
| Games frame (`GamesFrame`) | `data-frame` (`loading` over a spinner until the games half's page has drawn something, `ready`); `hidden` while kept after leaving it |
| Small view (`PipView`) | `data-state` (`idle`, `editor`, `game`) |
| Mode choice join rows | `data-target` (`editor:<lobby>`, `game:<room>`), `data-state` (`idle`, `joining`) |
| Reconnecting pill | `data-state="reconnecting"` |
| Activity settings | `data-screen`, `data-state` (`loading`, `ready`, `error`), `data-failure` while `error` (`not_found`, `load`, `session`, `signed_out`), `data-renewing="true"` and `aria-busy` while the session is held through a token renewal |
| Editor root | `data-state` (`loading`, `missing`, `failed`, `ready`), `data-edit-lock` (`none`, `watching`, `rendering`), `data-save-state` (`saved`, `saving`, `error`); while the effect catalogue loads or fails (web and Activity) `data-state` is `loading` or `failed` with `data-failure="catalogue"` |
| Preview | `data-preview-state` (`idle`, `updating`, `preparing`, `busy`, `failed`), `data-stage` (`media`, `proxy_failed`, `failed`, `preparing`) |
| Render panel | `data-state` (`idle`, `running`, `done`, `failed`), `data-job-status`, result `data-share-state` |
| Start screen | `data-state` (`idle`, `dragging`, `uploading`, `failed`), `data-blocked` |
| Editor rooms list | `data-state` (`refreshing`, `ready`, `failed`), `data-joining`; cards `data-state` (`idle`, `asking`, `joining`, `refused`), `data-lobby-id` |
| Steps | rows `data-step-id`, `data-state` (`idle`, `selected`, `failed`), `data-locked`; fields `data-state` (`synced`, `typing`, `refused`) |
| On-preview tools | `data-tool` (`point`, `box`, `strokes`), `data-state` (`idle`, `dragging`, `pinching`, `editing`, `drawing`) |
| Hub | root `data-state` (`loading`, `error`, `ready`), cards `data-state` (`idle`, `trying`, `error`), publish `data-hub-status` and `data-state` (`idle`, `publish`, `confirming`, `unpublish`, `error`) |
| Dialog forms | `data-state` (`idle`, `pending`, `error`, and `saved` / `sent` where there is one), from `dialogFormState` in admin; Report flag also `data-reported` |
| Room dialogs | invite `data-state` (`creating`, `idle`, `pending`, `error`, `sent`) + `data-outcome` (`posted`, `sent`, `copied`, `not_posted`); close room `data-state` + `data-pending` (`close`, `delete`); fork and room settings as dialog forms |
| Template share actions | `data-share-state` (`idle`, `sharing`, `posted`, `failed`) |
| Site root (`SiteLayout`) | `data-auth` (`anonymous`, `loading`, `authenticated`, `error`) |
| Full-page messages | `data-state`: handoff `bad_link`, `working`, `failed`; login `checking`, `redirecting`, `disabled`; callback `not_started`, `failed`, `logging_in`; RequireAuth `loading`, `error` |
| Status / Voice status | root `data-state` (`loading`, `failed`, `stale`, `ready`); shards root `data-verdict` (`normal`, `degraded`), cells `data-status`; voice nodes `data-node-id`, `data-status` (`online`, `draining`, `offline`) |
| Tag directory | list `data-state` (`loading`, `error`, `empty`, `ready`), cards `data-tag-id`; modal body `data-state` (`loading`, `error`, `missing`, `ready`), `data-tag-id`, `data-editing` |
| ConfirmDialog | form `data-state` (`idle`, `pending`, `error`) |
| Guide sheet / lobby card | `data-state` (`loading`, `failed`, `ready`), sheet `data-guide` |
| ImageComparison | `data-state` (`idle`, `dragging`) |
| Dashboard lists (files, tags, report tabs, saved fonts, server reports / warnings / reminders / tags) | wrapper `data-state` (`loading`, `error`, `empty`, `ready`); files `data-view` (`list`, `grid`, `table`) |
| Report thread | `data-state` (`loading`, `error`, `empty`, `ready`), reply form `data-state` (`idle`, `pending`) |
| Server report modal | `data-state` (`idle`, `waiting`, `sending`), `data-report-status` |
| Music now-playing card | `data-state` (`playing`, `paused`, `paused_alone`, `not_in_voice`) |
| Admin NCMEC dialog | `data-state` (`idle`, `pending`, `error`, `saved`, `sent`), `data-setup` (`checking`, `failed`, `unconfigured`, `test`, `production`), `data-report-status`; report line `data-state` (`draft`, `finished`, `failed`, `submitting`) |
| Admin flag media / kept frames | `data-state` (`loading`, `error`, `ready`), `data-revealed`; media also `data-job-status` |
| Owner identities | tabpanel `data-state` (`queryViewState`), `data-tab` (`identities`, `proxies`); rows `data-identity-id`, `data-status`, `data-state` (the badge key); proxy rows `data-proxy-id`, `data-status`, `data-down`; upload cookies / add from logins `data-state` (`idle`, `pending`, `error`, `partial`, `done`) with row states (`waiting`, `saved`, `failed`, `unsent` / `ready`, `problem`) |
| Owner credits ledger, stats sections | `data-state` from `queryViewState` |

The dev mocks reach most of these without Discord: `/activity?mockSettings=1`, `/activity?mockUserSettings=1`, and
`/editor` with `VITE_DASHBOARD_MOCKS=true`. The games themselves (game room, flag round, Letter Trail, game rooms), their
`data-*` attributes, `/activity?mockGame=1` and their tests live in notsogames.com-web since 034bc2f.

## Tests

`npm test` (Vitest, under a second). The state machines above that can run without a browser have a test file next to
them, and a change to one should come with a case in it:

| Machine | Source | Tests |
|---|---|---|
| The Activity's phases (`setPhase(to, from)`, `failed` is final) | `src/editor/hosts/activityPhase.ts` | `activityPhase.test.ts` |
| The editor's document: http saves, conflicts, room ops, locks, previews | `src/editor/useEditorDocument.ts` | `useEditorDocument.test.ts` (on real React, `src/test/renderHook.ts`) |
| The Activity's socket: reconnects, pong watchdog, joins, step locks | `src/editor/room.ts` | `room.test.ts` |
| The preview's status line | `src/editor/components/previewBadge.ts` | `previewBadge.test.ts` |
| The Activity's api token: renew when the site drops it | `src/editor/hosts/activityToken.ts` | `activityToken.test.ts` |
| Activity settings frame state, the session held through a token renewal | `src/activity-games/settings/frameState.ts` | `frameState.test.ts` |
| Live counts (editing, in the games) and join targets | `src/activity-games/counts.ts` | `counts.test.ts` |
| The hub panel's Try | `src/editor/hub/HubEntry.tsx` | `HubEntry.test.tsx` (component on happy-dom) |
| Publish when the browser gave up: read back, verdict or Retry | `src/editor/hub/publishOutcome.ts`, `Publish.tsx` | `Publish.test.tsx` (component on happy-dom) |
| The notsogames sign-in handoff | `src/pages/auth/handoffScreen.ts` | `handoffScreen.test.ts` |
| Polled status pages | `src/pages/status/pollState.ts` | `pollState.test.ts` |
| Page preloads | `src/lib/pagePreload.ts` | `pagePreload.test.ts` |
| Drafts and value equality | `src/pages/dashboard/settings/useDraft.ts`, `sameValue.ts` | `useDraft.test.ts` |
| Index-keyed list editors | `src/pages/dashboard/servers/settingsValue.ts` | `settingsValue.test.ts` |
| List views, tag errors | `src/pages/dashboard/files/listView.ts`, `tags/tagErrors.ts` | `listView.test.ts`, `tagErrors.test.ts` |
| Admin moderation dialogs, flag user patch | `admin/moderationState.ts`, `src/lib/api/contentFlagUser.ts` | `moderationState.test.ts`, `contentFlagUser.test.ts` |
| Edit user's PATCH body (`flags_add` / `flags_remove`, never `flags`) | `src/lib/api/userFlagsPatch.ts` | `userFlagsPatch.test.ts` |
| Admin polls, chunked sends, grant ids | `admin/queryState.ts`, `bulkSend.ts`, `creditGrant.ts` | `queryState.test.ts`, `bulkSend.test.ts`, `creditGrant.test.ts` |
| The Activity's settings, shared with the games half (same key, `storage` events) | `src/lib/activityPrefs.ts` | `activityPrefs.test.ts` |
| Worker api reads, page matching, files and 404s | `worker/api.ts`, `worker/pages.ts` | `api.test.ts`, `pages.test.ts` |

How they're written:

- **A pure function gets its own module.** A reducer or a "which screen" function inside a component file can't be
  imported without the whole app, and exporting it from there breaks Fast Refresh for that file. Move it next door
  (`import type` only) and test it as a table, `it.each` over every input where the types allow.
- **Time is faked, never waited for.** `vi.useFakeTimers()` with `Date` and `performance`, `vi.spyOn(Math, 'random')`
  wherever a wait has jitter, a fake `WebSocket` through `vi.stubGlobal`. No sleeps, no network.
- **Fakes are typed against the real thing** (`Pick<EditorApi, …>`, `implements Pick<EditorRoom, …>`), with one cast
  where they go in, so a renamed method fails the type-check before the test runs.
- **A hook runs on real React.** `renderHook` and `advance(ms)` from `src/test/renderHook.ts` keep every render and
  timer step inside `act`; the hook tests fail on any `console.error`, which is how an update that escaped `act` shows.
- **One `it` per behaviour, named as the sentence it proves.** A test for a bug should fail on the code from before the
  fix: check it against `git show HEAD~:<path>` through a throwaway config that aliases the import, not by editing source.
