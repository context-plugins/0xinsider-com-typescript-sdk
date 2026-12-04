import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sideSuspiciousTradeFlaggedDataSchema,
  type SideSuspiciousTradeFlaggedData,
} from "./side-suspicious-trade-flagged-data.js";
import { trackSchema, type Track } from "./track.js";

/**
 * `suspicious_trade_flagged` data (Pro and Max): a trade's suspicion score crossed the flag
 * threshold for the first time. The deprecated spelling `insider_radar_flag_raised` delivers the
 * same object until its sunset on 2027-02-01 (#29352).
 */
export type SuspiciousTradeFlaggedData = {
  /**
   * Numeric id of the flagged trade, a JSON number. It is the `id` that `GET
   * /api/v1/large-trades/{id}` accepts.
   */
  tradeId: number;
  /** Address of the wallet that made the trade. */
  wallet: string;
  /** 0xinsider's numeric id for the wallet. */
  traderId: number;
  /** Polymarket condition id of the market. */
  conditionId: string;
  /** The suspicion score, 0 to 100, that crossed the threshold. */
  suspicionScore: number;
  /** The scoring track that raised the flag. */
  track: Track;
  /** Outcome side the flagged fill took. */
  side: SideSuspiciousTradeFlaggedData;
  /** Share count of the flagged fill. */
  size: number;
  /** Fill price of the flagged trade. */
  price: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const suspiciousTradeFlaggedDataSchema: Schema<SuspiciousTradeFlaggedData> =
  s.object<SuspiciousTradeFlaggedData>(
    {
      tradeId: s.int(),
      wallet: s.string(),
      traderId: s.int(),
      conditionId: s.string(),
      suspicionScore: s.float64(),
      track: trackSchema,
      side: sideSuspiciousTradeFlaggedDataSchema,
      size: s.float64(),
      price: s.float64(),
      _keysMap: {
        tradeId: "trade_id",
        traderId: "trader_id",
        conditionId: "condition_id",
        suspicionScore: "suspicion_score",
      },
    },
    { additionalProperties: s.json() },
  );
