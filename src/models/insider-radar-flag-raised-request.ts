import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  suspiciousTradeFlaggedDataSchema,
  type SuspiciousTradeFlaggedData,
} from "./suspicious-trade-flagged-data.js";

export type InsiderRadarFlagRaisedRequest = {
  /** Stable event id, identical across retries of the same logical event. */
  id: string;
  /** @default "insider_radar_flag_raised" */
  type?: "insider_radar_flag_raised";
  /**
   * When the producer recorded the event; for a trade event, the fill time. Retries resend the same
   * body, so it is not the time of the attempt.
   */
  createdAt: Date;
  /**
   * `suspicious_trade_flagged` data (Pro and Max): a trade's suspicion score crossed the flag
   * threshold for the first time. The deprecated spelling `insider_radar_flag_raised` delivers the
   * same object until its sunset on 2027-02-01 (#29352).
   */
  data: SuspiciousTradeFlaggedData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const insiderRadarFlagRaisedRequestSchema: Schema<InsiderRadarFlagRaisedRequest> =
  s.object<InsiderRadarFlagRaisedRequest>(
    {
      id: s.string(),
      type: s.defaulted(s.literal("insider_radar_flag_raised"), "insider_radar_flag_raised"),
      createdAt: s.dateTime(),
      data: suspiciousTradeFlaggedDataSchema,
      _keysMap: {
        createdAt: "created_at",
      },
    },
    { additionalProperties: s.json() },
  );
