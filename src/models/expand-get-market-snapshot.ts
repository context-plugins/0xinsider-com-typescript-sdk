import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ExpandGetMarketSnapshot = {
  Trust: "trust",
} as const;
export type ExpandGetMarketSnapshot =
  | (typeof ExpandGetMarketSnapshot)[keyof typeof ExpandGetMarketSnapshot]
  | (string & {});

export const expandGetMarketSnapshotSchema: EnumSchema<ExpandGetMarketSnapshot> =
  s.enumOf<ExpandGetMarketSnapshot>(ExpandGetMarketSnapshot);
