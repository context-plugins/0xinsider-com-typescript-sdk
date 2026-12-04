import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchStatusSchema, type MatchStatus } from "./match-status.js";
import {
  state0XinsiderComGamesApiSchema,
  type State0XinsiderComGamesApi,
} from "./state0-xinsider-com-games-api.js";

/**
 * Where the game is in its own life, as the provider reports it. A postponement, a cancellation and
 * a suspension each keep their own state, so a client can tell a game that will be played later
 * from one that never will be.
 */
export type GameStatus = {
  /**
   * scheduled: kickoff is ahead or the provider still calls it scheduled. live: the provider
   * reports it in play. paused: halftime or a provider-reported break. ended: the provider reported
   * a final, an award or a forfeit. postponed, cancelled, suspended, delayed: the provider's own
   * verdict, kept distinct. A tennis match that the provider still lists in play, with no live
   * score feed and no change of period or score for 3 hours, also reads suspended. unknown: no
   * provider state reached this read. A kickoff in the past is never read as live on its own.
   */
  state: State0XinsiderComGamesApi;
  /**
   * The provider status folded onto one vocabulary across leagues. unknown means the provider sent
   * a value this API has no meaning for; provider_status keeps that value verbatim. Omitted when no
   * live-score frame carries a status.
   */
  matchStatus?: MatchStatus;
  /** The provider's status string, verbatim. Omitted when the provider sent none. */
  providerStatus?: string;
  /**
   * The provider's period label, for example Q3, End Q2 or T5. Omitted when the provider sent none.
   */
  period?: string;
  /**
   * The game clock as the provider spells it, never reformatted. Omitted when the provider sent
   * none.
   */
  clock?: string;
  /**
   * Whether the game is in play. It is the provider's own in-play flag, except that three cases
   * read false: a game the provider reports suspended (period SUS), a game rescheduled to a later
   * kickoff, and a tennis match that the provider still lists in play with no live score feed and
   * no change of period or score for 3 hours. Omitted when no live-score frame exists, which is not
   * the same as false.
   */
  live?: boolean;
  /** Whether the game is over. Always present. */
  ended: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gameStatusSchema: Schema<GameStatus> = s.object<GameStatus>(
  {
    state: state0XinsiderComGamesApiSchema,
    matchStatus: s.optional(s.lazy(() => matchStatusSchema)),
    providerStatus: s.optional(s.string()),
    period: s.optional(s.string()),
    clock: s.optional(s.string()),
    live: s.optional(s.boolean()),
    ended: s.boolean(),
    _keysMap: {
      matchStatus: "match_status",
      providerStatus: "provider_status",
    },
  },
  { additionalProperties: s.json() },
);
