import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { allSchema, type All } from "./all.js";
import { d7Schema, type D7 } from "./d7.js";

/**
 * Pre-derived period stats. Present unless the request's `sections` excluded it. Always the
 * published all/90d/30d/7d windows over the full stored history; `from`/`to` never recompute them
 * over the request's range.
 */
export type StatsTraderPnl = {
  all: All;
  d90: D7;
  d30: D7;
  d7: D7;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statsTraderPnlSchema: Schema<StatsTraderPnl> = s.object<StatsTraderPnl>(
  {
    all: allSchema,
    d90: d7Schema,
    d30: d7Schema,
    d7: d7Schema,
  },
  { additionalProperties: s.json() },
);
