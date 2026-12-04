import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Status0XinsiderComGamesApi = {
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
export type Status0XinsiderComGamesApi =
  | (typeof Status0XinsiderComGamesApi)[keyof typeof Status0XinsiderComGamesApi]
  | (string & {});

export const status0XinsiderComGamesApiSchema: EnumSchema<Status0XinsiderComGamesApi> =
  s.enumOf<Status0XinsiderComGamesApi>(Status0XinsiderComGamesApi);
