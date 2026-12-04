import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Drawdown = {
  date: string;
  cumulativeProfit: number;
  drawdown: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const drawdownSchema: Schema<Drawdown> = s.object<Drawdown>(
  {
    date: s.dateOnly(),
    cumulativeProfit: s.float64(),
    drawdown: s.float64(),
    _keysMap: {
      cumulativeProfit: "cumulative_profit",
    },
  },
  { additionalProperties: s.json() },
);
