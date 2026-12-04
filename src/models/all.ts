import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type All = {
  current: number;
  change: number;
  changePct: number;
  bestDay: number;
  bestDayDate?: string;
  worstDay: number;
  worstDayDate?: string;
  winDays: number;
  lossDays: number;
  avgDay: number;
  rebaseAnchor: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const allSchema: Schema<All> = s.object<All>(
  {
    current: s.float64(),
    change: s.float64(),
    changePct: s.float64(),
    bestDay: s.float64(),
    bestDayDate: s.optional(s.dateOnly()),
    worstDay: s.float64(),
    worstDayDate: s.optional(s.dateOnly()),
    winDays: s.int(),
    lossDays: s.int(),
    avgDay: s.float64(),
    rebaseAnchor: s.float64(),
    _keysMap: {
      changePct: "change_pct",
      bestDay: "best_day",
      bestDayDate: "best_day_date",
      worstDay: "worst_day",
      worstDayDate: "worst_day_date",
      winDays: "win_days",
      lossDays: "loss_days",
      avgDay: "avg_day",
      rebaseAnchor: "rebase_anchor",
    },
  },
  { additionalProperties: s.json() },
);
