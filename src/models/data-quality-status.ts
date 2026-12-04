import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The trader body's whole-response data-quality status. Only fresh can satisfy max_age_s. */
export const DataQualityStatus = {
  Fresh: "fresh",
  Partial: "partial",
  Unknown: "unknown",
  Untracked: "untracked",
  Unavailable: "unavailable",
} as const;
export type DataQualityStatus = (typeof DataQualityStatus)[keyof typeof DataQualityStatus] | (string & {});

export const dataQualityStatusSchema: EnumSchema<DataQualityStatus> =
  s.enumOf<DataQualityStatus>(DataQualityStatus);
