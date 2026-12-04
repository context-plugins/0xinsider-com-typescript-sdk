import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * scheduled: kickoff is ahead or the provider still calls it scheduled. live: the provider reports
 * it in play. paused: halftime or a provider-reported break. ended: the provider reported a final,
 * an award or a forfeit. postponed, cancelled, suspended, delayed: the provider's own verdict, kept
 * distinct. A tennis match that the provider still lists in play, with no live score feed and no
 * change of period or score for 3 hours, also reads suspended. unknown: no provider state reached
 * this read. A kickoff in the past is never read as live on its own.
 */
export const State0XinsiderComGamesApi = {
  Scheduled: "scheduled",
  Live: "live",
  Paused: "paused",
  Ended: "ended",
  Postponed: "postponed",
  Cancelled: "cancelled",
  Suspended: "suspended",
  Delayed: "delayed",
  Unknown: "unknown",
} as const;
export type State0XinsiderComGamesApi =
  | (typeof State0XinsiderComGamesApi)[keyof typeof State0XinsiderComGamesApi]
  | (string & {});

export const state0XinsiderComGamesApiSchema: EnumSchema<State0XinsiderComGamesApi> =
  s.enumOf<State0XinsiderComGamesApi>(State0XinsiderComGamesApi);
