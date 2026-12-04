import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Backend-computed staleness bucket derived from last_reconciled_at. */
export const Freshness0XinsiderComPositionsApi = {
  Fresh: "fresh",
  Refreshing: "refreshing",
  Stale: "stale",
  Unknown: "unknown",
} as const;
export type Freshness0XinsiderComPositionsApi =
  | (typeof Freshness0XinsiderComPositionsApi)[keyof typeof Freshness0XinsiderComPositionsApi]
  | (string & {});

export const freshness0XinsiderComPositionsApiSchema: EnumSchema<Freshness0XinsiderComPositionsApi> =
  s.enumOf<Freshness0XinsiderComPositionsApi>(Freshness0XinsiderComPositionsApi);
