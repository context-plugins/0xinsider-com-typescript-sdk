import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * fresh when every group is fresh, unavailable when every group is unavailable, and partial in
 * every other case.
 */
export const StatusDataQuality = {
  Fresh: "fresh",
  Partial: "partial",
  Unknown: "unknown",
  Untracked: "untracked",
  Unavailable: "unavailable",
} as const;
export type StatusDataQuality = (typeof StatusDataQuality)[keyof typeof StatusDataQuality] | (string & {});

export const statusDataQualitySchema: EnumSchema<StatusDataQuality> =
  s.enumOf<StatusDataQuality>(StatusDataQuality);
