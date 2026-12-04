import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sharpMoneyFlowDetectedDataSchema,
  type SharpMoneyFlowDetectedData,
} from "./sharp-money-flow-detected-data.js";

export type SharpMoneyFlowDetectedRequest = {
  /** Stable event id, identical across retries of the same logical event. */
  id: string;
  /** @default "sharp_money_flow_detected" */
  type?: "sharp_money_flow_detected";
  /**
   * When the producer recorded the event; for a trade event, the fill time. Retries resend the same
   * body, so it is not the time of the attempt.
   */
  createdAt: Date;
  /**
   * `sharp_money_flow_detected` data (Pro and Max): ranked-trader net flow on a market crossed the
   * threshold. The deprecated spelling `smart_money_flow_detected` delivers the same object until
   * its sunset on 2027-02-01 (#29352).
   */
  data: SharpMoneyFlowDetectedData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sharpMoneyFlowDetectedRequestSchema: Schema<SharpMoneyFlowDetectedRequest> =
  s.object<SharpMoneyFlowDetectedRequest>(
    {
      id: s.string(),
      type: s.defaulted(s.literal("sharp_money_flow_detected"), "sharp_money_flow_detected"),
      createdAt: s.dateTime(),
      data: sharpMoneyFlowDetectedDataSchema,
      _keysMap: {
        createdAt: "created_at",
      },
    },
    { additionalProperties: s.json() },
  );
