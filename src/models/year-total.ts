import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type YearTotal = {
  year: number;
  pnl: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const yearTotalSchema: Schema<YearTotal> = s.object<YearTotal>(
  {
    year: s.int(),
    pnl: s.float64(),
  },
  { additionalProperties: s.json() },
);
