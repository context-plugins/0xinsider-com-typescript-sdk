import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ExpandVariantKiupkc = {
  Strategy: "strategy",
  Categories: "categories",
  QuantMetrics: "quant_metrics",
  Trust: "trust",
} as const;
export type ExpandVariantKiupkc =
  | (typeof ExpandVariantKiupkc)[keyof typeof ExpandVariantKiupkc]
  | (string & {});

export const expandVariantKiupkcSchema: EnumSchema<ExpandVariantKiupkc> =
  s.enumOf<ExpandVariantKiupkc>(ExpandVariantKiupkc);
