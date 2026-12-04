import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EnrichmentStatus = {
  Available: "available",
  Unavailable: "unavailable",
} as const;
export type EnrichmentStatus = (typeof EnrichmentStatus)[keyof typeof EnrichmentStatus] | (string & {});

export const enrichmentStatusSchema: EnumSchema<EnrichmentStatus> =
  s.enumOf<EnrichmentStatus>(EnrichmentStatus);
