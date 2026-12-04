import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Expand0XinsiderComTradersApi = {
  Strategy: "strategy",
  Categories: "categories",
  QuantMetrics: "quant_metrics",
  Trust: "trust",
} as const;
export type Expand0XinsiderComTradersApi =
  | (typeof Expand0XinsiderComTradersApi)[keyof typeof Expand0XinsiderComTradersApi]
  | (string & {});

export const expand0XinsiderComTradersApiSchema: EnumSchema<Expand0XinsiderComTradersApi> =
  s.enumOf<Expand0XinsiderComTradersApi>(Expand0XinsiderComTradersApi);
