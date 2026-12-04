import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusMarketSnapshotFreshness = {
  Fresh: "fresh",
  Stale: "stale",
  Available: "available",
  NotLive: "not_live",
  Unavailable: "unavailable",
} as const;
export type StatusMarketSnapshotFreshness =
  | (typeof StatusMarketSnapshotFreshness)[keyof typeof StatusMarketSnapshotFreshness]
  | (string & {});

export const statusMarketSnapshotFreshnessSchema: EnumSchema<StatusMarketSnapshotFreshness> =
  s.enumOf<StatusMarketSnapshotFreshness>(StatusMarketSnapshotFreshness);
