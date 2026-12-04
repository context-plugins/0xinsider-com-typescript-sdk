import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dominantSideSchema, type DominantSide } from "./dominant-side.js";
import { gradeFloorSchema, type GradeFloor } from "./grade-floor.js";

/**
 * `sharp_money_flow_detected` data (Pro and Max): ranked-trader net flow on a market crossed the
 * threshold. The deprecated spelling `smart_money_flow_detected` delivers the same object until its
 * sunset on 2027-02-01 (#29352).
 */
export type SharpMoneyFlowDetectedData = {
  /** Polymarket condition id of the market. */
  conditionId: string;
  /**
   * Signed ranked-trader net flow in USD over `window`: positive is net into YES, negative net into
   * NO.
   */
  netFlowUsd: number;
  /** Absolute value of `net_flow_usd`, the magnitude compared with the threshold. */
  absNetFlowUsd: number;
  /** `yes` when `net_flow_usd` is 0 or more, else `no`. */
  dominantSide: DominantSide;
  /** Minimum trader grade included in the flow. */
  gradeFloor: GradeFloor;
  /** Ranked-trader large fills that make up the flow. */
  whaleTradeCount: number;
  /** Window the flow was aggregated over, for example `24h`. */
  window: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sharpMoneyFlowDetectedDataSchema: Schema<SharpMoneyFlowDetectedData> =
  s.object<SharpMoneyFlowDetectedData>(
    {
      conditionId: s.string(),
      netFlowUsd: s.float64(),
      absNetFlowUsd: s.float64(),
      dominantSide: dominantSideSchema,
      gradeFloor: gradeFloorSchema,
      whaleTradeCount: s.int(),
      window: s.string(),
      _keysMap: {
        conditionId: "condition_id",
        netFlowUsd: "net_flow_usd",
        absNetFlowUsd: "abs_net_flow_usd",
        dominantSide: "dominant_side",
        gradeFloor: "grade_floor",
        whaleTradeCount: "whale_trade_count",
      },
    },
    { additionalProperties: s.json() },
  );
