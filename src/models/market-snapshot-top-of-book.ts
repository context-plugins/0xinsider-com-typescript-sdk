import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusMarketSnapshotTopOfBookSchema,
  type StatusMarketSnapshotTopOfBook,
} from "./status-market-snapshot-top-of-book.js";

export type MarketSnapshotTopOfBook = {
  status: StatusMarketSnapshotTopOfBook;
  source: string;
  bestBid?: number;
  bestAsk?: number;
  spreadBps?: number;
  bidDepthUsdc?: number;
  askDepthUsdc?: number;
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const marketSnapshotTopOfBookSchema: Schema<MarketSnapshotTopOfBook> =
  s.object<MarketSnapshotTopOfBook>(
    {
      status: statusMarketSnapshotTopOfBookSchema,
      source: s.string(),
      bestBid: s.optional(s.float64()),
      bestAsk: s.optional(s.float64()),
      spreadBps: s.optional(s.int()),
      bidDepthUsdc: s.optional(s.float64()),
      askDepthUsdc: s.optional(s.float64()),
      reason: s.optional(s.string()),
      _keysMap: {
        bestBid: "best_bid",
        bestAsk: "best_ask",
        spreadBps: "spread_bps",
        bidDepthUsdc: "bid_depth_usdc",
        askDepthUsdc: "ask_depth_usdc",
      },
    },
    { additionalProperties: s.json() },
  );
