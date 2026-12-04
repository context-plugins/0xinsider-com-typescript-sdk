import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gradeAtTradeStatusSchema, type GradeAtTradeStatus } from "./grade-at-trade-status.js";
import { gradeAtTradeSchema, type GradeAtTrade } from "./grade-at-trade.js";

export type Trader = {
  id: string;
  address: string;
  username?: string;
  /**
   * The trader's grade today, on every row however old. For what the grade was when the trade
   * happened, read grade_at_trade.
   */
  grade?: string;
  /**
   * The grade the trader held when the trade happened, from recorded grade history (recorded from
   * 2026-09-19T23:00Z). Null unless grade_at_trade_status is graded. Never today's grade projected
   * backward.
   */
  gradeAtTrade: GradeAtTrade | null;
  /**
   * graded: grade_at_trade holds the recorded grade. ungraded: the trader was recorded without a
   * grade at that moment. unknown: no record covers the moment, which is every trade before
   * 2026-09-19T23:00Z and a trade that fell between a grade change and its confirmation. unknown
   * never means ungraded.
   */
  gradeAtTradeStatus: GradeAtTradeStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const traderSchema: Schema<Trader> = s.object<Trader>(
  {
    id: s.string(),
    address: s.string(),
    username: s.optional(s.string()),
    grade: s.optional(s.string()),
    gradeAtTrade: s.nullable(s.lazy(() => gradeAtTradeSchema)),
    gradeAtTradeStatus: gradeAtTradeStatusSchema,
    _keysMap: {
      gradeAtTrade: "grade_at_trade",
      gradeAtTradeStatus: "grade_at_trade_status",
    },
  },
  { additionalProperties: s.json() },
);
