import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DailyPnlSeries = {
  date: string;
  pnlUsd: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dailyPnlSeriesSchema: Schema<DailyPnlSeries> = s.object<DailyPnlSeries>(
  {
    date: s.dateOnly(),
    pnlUsd: s.float64(),
    _keysMap: {
      pnlUsd: "pnl_usd",
    },
  },
  { additionalProperties: s.json() },
);
