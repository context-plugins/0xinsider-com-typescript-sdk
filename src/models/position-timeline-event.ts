import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  action0XinsiderComTradersApiSchema,
  type Action0XinsiderComTradersApi,
} from "./action0-xinsider-com-traders-api.js";
import { outcomeSideSchema, type OutcomeSide } from "./outcome-side.js";

export type PositionTimelineEvent = {
  /** Prefixed ID (pe_...). */
  id: string;
  /** ISO 8601 timestamp of the on-chain fill. */
  eventTimestamp: Date;
  /** The wallet's own side of this fill: buy or sell. */
  action: Action0XinsiderComTradersApi;
  outcomeSide: OutcomeSide;
  /**
   * The Polymarket CLOB token id (ERC1155 asset id, decimal string) for this outcome; null when
   * unavailable (e.g. unsynced markets).
   */
  tokenId: string | null;
  /** Signed share delta (+ on buy, − on sell). */
  amountDelta: number;
  /** Fill price in USDC per share, in [0,1]. */
  price: number;
  /** Positive USDC notional of the fill. */
  usdcNotional: number;
  /** Polygon transaction hash of the fill. */
  txHash: string;
  /**
   * Cumulative signed stored-fill amount for this outcome after this fill, including older pages.
   * Stable across limits/cursors for unchanged source history. Excludes split, merge, redemption
   * and neg-risk activity; not complete holdings. Incomplete fill history can also leave a negative
   * amount.
   */
  runningAmount: number;
  /**
   * Cumulative buy-weighted average of stored fills for this outcome, including older pages; not
   * provider current-position avgPrice. Sells do not change this value. 0 when no stored buys have
   * occurred yet.
   */
  runningAvgPrice: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const positionTimelineEventSchema: Schema<PositionTimelineEvent> = s.object<PositionTimelineEvent>(
  {
    id: s.string(),
    eventTimestamp: s.dateTime(),
    action: action0XinsiderComTradersApiSchema,
    outcomeSide: outcomeSideSchema,
    tokenId: s.nullable(s.string()),
    amountDelta: s.float64(),
    price: s.float64(),
    usdcNotional: s.float64(),
    txHash: s.string(),
    runningAmount: s.float64(),
    runningAvgPrice: s.float64(),
    _keysMap: {
      eventTimestamp: "event_timestamp",
      outcomeSide: "outcome_side",
      tokenId: "token_id",
      amountDelta: "amount_delta",
      usdcNotional: "usdc_notional",
      txHash: "tx_hash",
      runningAmount: "running_amount",
      runningAvgPrice: "running_avg_price",
    },
  },
  { additionalProperties: s.json() },
);
