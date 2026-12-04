import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusTrustFreshness = {
  Fresh: "fresh",
  Refreshing: "refreshing",
  Stale: "stale",
  NotLive: "not_live",
  Unknown: "unknown",
  Unavailable: "unavailable",
} as const;
export type StatusTrustFreshness =
  | (typeof StatusTrustFreshness)[keyof typeof StatusTrustFreshness]
  | (string & {});

export const statusTrustFreshnessSchema: EnumSchema<StatusTrustFreshness> =
  s.enumOf<StatusTrustFreshness>(StatusTrustFreshness);
