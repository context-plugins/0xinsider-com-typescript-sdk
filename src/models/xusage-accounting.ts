import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XUsageAccounting = {
  Persisted: "persisted",
  Failed: "failed",
  Unknown: "unknown",
} as const;
export type XUsageAccounting = (typeof XUsageAccounting)[keyof typeof XUsageAccounting] | (string & {});

export const xUsageAccountingSchema: EnumSchema<XUsageAccounting> =
  s.enumOf<XUsageAccounting>(XUsageAccounting);
