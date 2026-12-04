import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MarketHoldersSideGrades = {
  s: number;
  a: number;
  b: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const marketHoldersSideGradesSchema: Schema<MarketHoldersSideGrades> =
  s.object<MarketHoldersSideGrades>(
    {
      s: s.int(),
      a: s.int(),
      b: s.int(),
    },
    { additionalProperties: s.json() },
  );
