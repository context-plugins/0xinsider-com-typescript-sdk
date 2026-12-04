import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Holding = {
  /** 0 = Yes, 1 = No. */
  outcomeIndex: number;
  /** The market's label for this outcome. */
  outcomeLabel?: string;
  /** Polymarket CLOB token id for this outcome; null for an unsynced market. */
  tokenId: string | null;
  /** Shares held on this outcome. */
  shareCount: number;
  /** Provider average entry price for this outcome. */
  avgEntryPrice?: number;
  /** Provider mark price for this outcome. */
  currentPrice?: number;
  /** Provider currentValue for this outcome. An absent key means unavailable, not zero. */
  valueUsd?: number;
  /** Provider unrealized P&L for this outcome. An absent key means unavailable, not break-even. */
  unrealizedPnl?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const holdingSchema: Schema<Holding> = s.object<Holding>(
  {
    outcomeIndex: s.int(),
    outcomeLabel: s.optional(s.string()),
    tokenId: s.nullable(s.string()),
    shareCount: s.float64(),
    avgEntryPrice: s.optional(s.float64()),
    currentPrice: s.optional(s.float64()),
    valueUsd: s.optional(s.float64()),
    unrealizedPnl: s.optional(s.float64()),
    _keysMap: {
      outcomeIndex: "outcome_index",
      outcomeLabel: "outcome_label",
      tokenId: "token_id",
      shareCount: "share_count",
      avgEntryPrice: "avg_entry_price",
      currentPrice: "current_price",
      valueUsd: "value_usd",
      unrealizedPnl: "unrealized_pnl",
    },
  },
  { additionalProperties: s.json() },
);
