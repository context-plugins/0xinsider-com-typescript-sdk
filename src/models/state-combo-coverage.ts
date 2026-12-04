import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StateComboCoverage = {
  Paused: "paused",
  Uninitialized: "uninitialized",
  Stale: "stale",
  Backfilling: "backfilling",
  Live: "live",
} as const;
export type StateComboCoverage = (typeof StateComboCoverage)[keyof typeof StateComboCoverage] | (string & {});

export const stateComboCoverageSchema: EnumSchema<StateComboCoverage> =
  s.enumOf<StateComboCoverage>(StateComboCoverage);
