// The games' protocol is notsogames.com-web's (its src/activity-games/protocol.ts, with the games half that plays them).
// The shell only needs which games there are, for the start screen's Join rows (./catalog, ./counts)


// the games rooms can be for (the api's `game`)
export type GameKind = 'flag_guesser' | 'letter_trail';
