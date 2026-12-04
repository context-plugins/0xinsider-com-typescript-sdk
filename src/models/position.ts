import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  freshness0XinsiderComPositionsApiSchema,
  type Freshness0XinsiderComPositionsApi,
} from "./freshness0-xinsider-com-positions-api.js";
import {
  market0XinsiderComPositionsApiSchema,
  type Market0XinsiderComPositionsApi,
} from "./market0-xinsider-com-positions-api.js";
import {
  positionExactPositionInternalSchema,
  positionExactPositionSchema,
  type PositionExactPosition,
} from "./position-exact-position.js";
import {
  side0XinsiderComPositionsApiSchema,
  type Side0XinsiderComPositionsApi,
} from "./side0-xinsider-com-positions-api.js";
import {
  trader0XinsiderComPositionsApiSchema,
  type Trader0XinsiderComPositionsApi,
} from "./trader0-xinsider-com-positions-api.js";

export type Position = {
  /** Composite prefixed ID `pos_<wallet>:<condition_id>:<outcome_index>`. */
  id: string;
  /** Provider discriminator. Polymarket only. @default "polymarket" */
  platform?: "polymarket";
  /** Lowercased proxy wallet address. */
  wallet: string;
  /** Binary outcome side. Non-binary positions are not surfaced on V1. */
  side: Side0XinsiderComPositionsApi;
  /**
   * The Polymarket CLOB token id (ERC1155 asset id, decimal string) for this outcome; null when
   * unavailable (e.g. unsynced markets).
   */
  tokenId: string | null;
  /** Live share count from the wallet_positions mirror. */
  shares: number;
  /** Volume-weighted entry price for this leg. */
  avgPrice?: number;
  /**
   * Current mark-to-market value in USD (always non-null on V1 — pre-reconcile rows are excluded).
   */
  currentValueUsd: number;
  initialValueUsd?: number;
  /** Unrealized P&L for the open position (Polymarket `cashPnl`). */
  cashPnl?: number;
  /** Closed-leg P&L rolled up (Polymarket `realizedPnl`). */
  realizedPnl?: number;
  /**
   * Additive lossless source atoms for the display-safe position fields. Parse every `value` with
   * decimal-safe arithmetic; never recover exact values from the numeric twins.
   */
  exact?: PositionExactPosition;
  /** Max updated_at across mirror legs for this pair. */
  lastReconciledAt?: Date;
  /** Backend-computed staleness bucket derived from last_reconciled_at. */
  freshness: Freshness0XinsiderComPositionsApi;
  trader: Trader0XinsiderComPositionsApi;
  market: Market0XinsiderComPositionsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const positionProperties: s.Shape<Position> = {
  id: s.string(),
  platform: s.defaulted(s.literal("polymarket"), "polymarket"),
  wallet: s.string(),
  side: side0XinsiderComPositionsApiSchema,
  tokenId: s.nullable(s.string()),
  shares: s.float64(),
  avgPrice: s.optional(s.float64()),
  currentValueUsd: s.float64(),
  initialValueUsd: s.optional(s.float64()),
  cashPnl: s.optional(s.float64()),
  realizedPnl: s.optional(s.float64()),
  exact: s.optional(s.lazy(() => positionExactPositionInternalSchema)),
  lastReconciledAt: s.optional(s.dateTime()),
  freshness: freshness0XinsiderComPositionsApiSchema,
  trader: trader0XinsiderComPositionsApiSchema,
  market: market0XinsiderComPositionsApiSchema,
  _keysMap: {
    tokenId: "token_id",
    avgPrice: "avg_price",
    currentValueUsd: "current_value_usd",
    initialValueUsd: "initial_value_usd",
    cashPnl: "cash_pnl",
    realizedPnl: "realized_pnl",
    lastReconciledAt: "last_reconciled_at",
  },
};

export const positionInternalSchema: Schema<Position> = s.object<Position>(positionProperties, {
  additionalProperties: s.json(),
});

export const positionSchema: Schema<Position> = s.lazySchema(() =>
  s.object<Position>(
    {
      ...positionProperties,
      exact: s.optional(s.lazy(() => positionExactPositionSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
