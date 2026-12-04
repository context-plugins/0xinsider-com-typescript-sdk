import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  marketSnapshotFreshnessFreshnessSchema,
  type MarketSnapshotFreshnessFreshness,
} from "./market-snapshot-freshness-freshness.js";
import { marketSnapshotFreshnessSchema, type MarketSnapshotFreshness } from "./market-snapshot-freshness.js";

export type FreshnessMarketSnapshot = {
  marketData: MarketSnapshotFreshness;
  topOfBook: MarketSnapshotFreshness;
  /**
   * Freshness requires the dedicated two-second post-publication marker to match the retained
   * vintage and non-invalidated data timestamp; timestamp presence alone is insufficient. as_of
   * records compute start, so stale_after_s is omitted rather than implying as_of plus two seconds.
   * Missing membership is not_live only in a fresh source; stale membership remains stale and
   * unreadable source data is unavailable. Repeated lookups reuse the shared payload and typed
   * index for an unchanged generation.
   */
  liveSports: MarketSnapshotFreshnessFreshness;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const freshnessMarketSnapshotSchema: Schema<FreshnessMarketSnapshot> =
  s.object<FreshnessMarketSnapshot>(
    {
      marketData: marketSnapshotFreshnessSchema,
      topOfBook: marketSnapshotFreshnessSchema,
      liveSports: marketSnapshotFreshnessFreshnessSchema,
      _keysMap: {
        marketData: "market_data",
        topOfBook: "top_of_book",
        liveSports: "live_sports",
      },
    },
    { additionalProperties: s.json() },
  );
