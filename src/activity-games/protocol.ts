import type { RoomGameId } from './roomGames';


// The games' protocol is notsogames.com-web's (its src/activity-games/protocol.ts, with the games half that plays them).
// The shell only needs which games there are, for the start screen's Join rows and the settings' "Show tips again"
// (./roomGames, the same file in both repos)


// the games rooms can be for (the api's `game`)
export type GameKind = RoomGameId;
