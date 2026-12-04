import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { holdingSchema, type Holding } from "./holding.js";
import {
  market0XinsiderComLargePositionsApiSchema,
  type Market0XinsiderComLargePositionsApi,
} from "./market0-xinsider-com-large-positions-api.js";
import {
  trader0XinsiderComLargePositionsApiSchema,
  type Trader0XinsiderComLargePositionsApi,
} from "./trader0-xinsider-com-large-positions-api.js";

export type LargePosition = {
  /** Composite prefixed ID `pos_<wallet>:<condition_id>:<outcome_index>`. */
  id: string;
  /** Provider discriminator. Always polymarket. @default "polymarket" */
  platform?: "polymarket";
  /**
   * Provider currentValue in USD for the outcome named by outcome_label / token_id, and for that
   * outcome only. An absent key means the provider supplied no value for this leg, not a zero
   * position. combined_value_usd carries the wallet's whole-market total.
   */
  totalSizeUsd?: number;
  /**
   * Provider unrealized mark-to-market P&L (Polymarket cashPnl) for that same one outcome. An
   * absent key means unavailable, not break-even.
   */
  positionUnrealizedPnl?: number;
  /**
   * The wallet's currentValue across every outcome it holds in this market. Equals total_size_usd
   * unless is_two_sided is true, and is the value the feed ranked this row by.
   */
  combinedValueUsd?: number;
  /**
   * The wallet's unrealized P&L across every outcome it holds in this market. Equals
   * position_unrealized_pnl unless is_two_sided is true.
   */
  combinedUnrealizedPnl?: number;
  /** Whether the wallet holds shares on both outcomes of this market. */
  isTwoSided: boolean;
  /**
   * Every outcome the wallet holds, primary first. holdings[0] restates the top-level per-outcome
   * fields; a further entry is a leg those fields do not describe. No amount here is a
   * share-proportional slice of a both-sides total.
   */
  holdings: Holding[];
  /** Live share count for this position. */
  shareCount: number;
  /** Volume-weighted entry price. */
  avgEntryPrice?: number;
  /** Latest provider mark price for the position's token. */
  currentPrice?: number;
  /** Backend-resolved outcome label (provider outcome, else Yes/No from the binary index). */
  outcomeLabel?: string;
  /**
   * The Polymarket CLOB token id (ERC1155 asset id, decimal string) for this outcome; null when
   * unavailable (e.g. unsynced markets).
   */
  tokenId: string | null;
  /**
   * Legs collapsed into this representative row for one (wallet, event, outcome side) group. 1
   * means standalone.
   */
  eventLegCount: number;
  /**
   * Sum of the collapsed sibling legs' own holding values for this (wallet, event) group; equals
   * total_size_usd when event_leg_count = 1, and omitted when any member's value is unknown.
   */
  eventTotalValueUsd?: number;
  firstSeenAt: Date;
  lastUpdatedAt: Date;
  trader: Trader0XinsiderComLargePositionsApi;
  market: Market0XinsiderComLargePositionsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const largePositionSchema: Schema<LargePosition> = s.object<LargePosition>(
  {
    id: s.string(),
    platform: s.defaulted(s.literal("polymarket"), "polymarket"),
    totalSizeUsd: s.optional(s.float64()),
    positionUnrealizedPnl: s.optional(s.float64()),
    combinedValueUsd: s.optional(s.float64()),
    combinedUnrealizedPnl: s.optional(s.float64()),
    isTwoSided: s.boolean(),
    holdings: s.array(s.lazy(() => holdingSchema)),
    shareCount: s.float64(),
    avgEntryPrice: s.optional(s.float64()),
    currentPrice: s.optional(s.float64()),
    outcomeLabel: s.optional(s.string()),
    tokenId: s.nullable(s.string()),
    eventLegCount: s.int(),
    eventTotalValueUsd: s.optional(s.float64()),
    firstSeenAt: s.dateTime(),
    lastUpdatedAt: s.dateTime(),
    trader: trader0XinsiderComLargePositionsApiSchema,
    market: market0XinsiderComLargePositionsApiSchema,
    _keysMap: {
      totalSizeUsd: "total_size_usd",
      positionUnrealizedPnl: "position_unrealized_pnl",
      combinedValueUsd: "combined_value_usd",
      combinedUnrealizedPnl: "combined_unrealized_pnl",
      isTwoSided: "is_two_sided",
      shareCount: "share_count",
      avgEntryPrice: "avg_entry_price",
      currentPrice: "current_price",
      outcomeLabel: "outcome_label",
      tokenId: "token_id",
      eventLegCount: "event_leg_count",
      eventTotalValueUsd: "event_total_value_usd",
      firstSeenAt: "first_seen_at",
      lastUpdatedAt: "last_updated_at",
    },
  },
  { additionalProperties: s.json() },
);
