import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusSports = {
  Fresh: "fresh",
  Stale: "stale",
  NotLive: "not_live",
  Unavailable: "unavailable",
} as const;
export type StatusSports = (typeof StatusSports)[keyof typeof StatusSports] | (string & {});

export const statusSportsSchema: EnumSchema<StatusSports> = s.enumOf<StatusSports>(StatusSports);
