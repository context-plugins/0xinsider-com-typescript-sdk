import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Freshness of the cached source body, never inferred from the response clock or the row count. */
export const SourceFreshness = {
  Fresh: "fresh",
  Stale: "stale",
  Unknown: "unknown",
  NotApplicable: "not_applicable",
} as const;
export type SourceFreshness = (typeof SourceFreshness)[keyof typeof SourceFreshness] | (string & {});

export const sourceFreshnessSchema: EnumSchema<SourceFreshness> = s.enumOf<SourceFreshness>(SourceFreshness);
