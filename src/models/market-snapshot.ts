import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { freshnessMarketSnapshotSchema, type FreshnessMarketSnapshot } from "./freshness-market-snapshot.js";
import { liquiditySchema, type Liquidity } from "./liquidity.js";
import { marketMarketSnapshotSchema, type MarketMarketSnapshot } from "./market-market-snapshot.js";
import {
  marketSnapshotTrustMarketSnapshotInternalSchema,
  marketSnapshotTrustMarketSnapshotSchema,
  type MarketSnapshotTrustMarketSnapshot,
} from "./market-snapshot-trust-market-snapshot.js";
import {
  outcomeMarketSnapshotInternalSchema,
  outcomeMarketSnapshotSchema,
  type OutcomeMarketSnapshot,
} from "./outcome-market-snapshot.js";
import { sportsInternalSchema, sportsSchema, type Sports } from "./sports.js";

export type MarketSnapshot = {
  market: MarketMarketSnapshot;
  outcomes: OutcomeMarketSnapshot[];
  liquidity: Liquidity;
  sports: Sports;
  freshness: FreshnessMarketSnapshot;
  /**
   * Price and spread trust metadata. Present only when expand=trust or expand[]=trust is requested.
   */
  trust?: MarketSnapshotTrustMarketSnapshot;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const marketSnapshotProperties: s.Shape<MarketSnapshot> = {
  market: marketMarketSnapshotSchema,
  outcomes: s.array(s.lazy(() => outcomeMarketSnapshotInternalSchema)),
  liquidity: liquiditySchema,
  sports: sportsInternalSchema,
  freshness: freshnessMarketSnapshotSchema,
  trust: s.optional(s.lazy(() => marketSnapshotTrustMarketSnapshotInternalSchema)),
};

export const marketSnapshotInternalSchema: Schema<MarketSnapshot> = s.object<MarketSnapshot>(
  marketSnapshotProperties,
  { additionalProperties: s.json() },
);

export const marketSnapshotSchema: Schema<MarketSnapshot> = s.lazySchema(() =>
  s.object<MarketSnapshot>(
    {
      ...marketSnapshotProperties,
      outcomes: s.array(s.lazy(() => outcomeMarketSnapshotSchema)),
      sports: sportsSchema,
      trust: s.optional(s.lazy(() => marketSnapshotTrustMarketSnapshotSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
