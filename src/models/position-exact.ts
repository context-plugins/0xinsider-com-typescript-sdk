import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  exactDecimalPositionExactInternalSchema,
  exactDecimalPositionExactSchema,
  type ExactDecimalPositionExact,
} from "./exact-decimal-position-exact.js";
import { exactDecimalInternalSchema, exactDecimalSchema, type ExactDecimal } from "./exact-decimal.js";

/**
 * Lossless position atoms from `wallet_positions`. `shares` and `current_value_usd` are required
 * when this object is present; other source values are omitted when the mirror has no verified
 * value.
 */
export type PositionExact = {
  /**
   * A lossless decimal atom rendered from the canonical NUMERIC or provider value. The value is a
   * decimal string and must be parsed with a decimal library; it is never a display string and must
   * not be converted through a binary float. `scale` is the source decimal scale. The field is
   * omitted when its source is unavailable.
   */
  shares: ExactDecimal;
  /**
   * A lossless decimal atom rendered from the canonical NUMERIC or provider value. The value is a
   * decimal string and must be parsed with a decimal library; it is never a display string and must
   * not be converted through a binary float. `scale` is the source decimal scale. The field is
   * omitted when its source is unavailable.
   */
  costBasisUsd?: ExactDecimal;
  /** Exact derived price: `wallet_positions.cost_basis_usd / wallet_positions.shares`. */
  avgPrice?: ExactDecimalPositionExact;
  /**
   * A lossless decimal atom rendered from the canonical NUMERIC or provider value. The value is a
   * decimal string and must be parsed with a decimal library; it is never a display string and must
   * not be converted through a binary float. `scale` is the source decimal scale. The field is
   * omitted when its source is unavailable.
   */
  currentValueUsd: ExactDecimal;
  /**
   * A lossless decimal atom rendered from the canonical NUMERIC or provider value. The value is a
   * decimal string and must be parsed with a decimal library; it is never a display string and must
   * not be converted through a binary float. `scale` is the source decimal scale. The field is
   * omitted when its source is unavailable.
   */
  initialValueUsd?: ExactDecimal;
  /**
   * A lossless decimal atom rendered from the canonical NUMERIC or provider value. The value is a
   * decimal string and must be parsed with a decimal library; it is never a display string and must
   * not be converted through a binary float. `scale` is the source decimal scale. The field is
   * omitted when its source is unavailable.
   */
  cashPnl?: ExactDecimal;
  /**
   * A lossless decimal atom rendered from the canonical NUMERIC or provider value. The value is a
   * decimal string and must be parsed with a decimal library; it is never a display string and must
   * not be converted through a binary float. `scale` is the source decimal scale. The field is
   * omitted when its source is unavailable.
   */
  realizedPnl?: ExactDecimal;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const positionExactProperties: s.Shape<PositionExact> = {
  shares: exactDecimalInternalSchema,
  costBasisUsd: s.optional(s.lazy(() => exactDecimalInternalSchema)),
  avgPrice: s.optional(s.lazy(() => exactDecimalPositionExactInternalSchema)),
  currentValueUsd: exactDecimalInternalSchema,
  initialValueUsd: s.optional(s.lazy(() => exactDecimalInternalSchema)),
  cashPnl: s.optional(s.lazy(() => exactDecimalInternalSchema)),
  realizedPnl: s.optional(s.lazy(() => exactDecimalInternalSchema)),
  _keysMap: {
    costBasisUsd: "cost_basis_usd",
    avgPrice: "avg_price",
    currentValueUsd: "current_value_usd",
    initialValueUsd: "initial_value_usd",
    cashPnl: "cash_pnl",
    realizedPnl: "realized_pnl",
  },
};

export const positionExactInternalSchema: Schema<PositionExact> = s.object<PositionExact>(
  positionExactProperties,
  { additionalProperties: s.json() },
);

export const positionExactSchema: Schema<PositionExact> = s.lazySchema(() =>
  s.object<PositionExact>(
    {
      ...positionExactProperties,
      shares: exactDecimalSchema,
      costBasisUsd: s.optional(s.lazy(() => exactDecimalSchema)),
      avgPrice: s.optional(s.lazy(() => exactDecimalPositionExactSchema)),
      currentValueUsd: exactDecimalSchema,
      initialValueUsd: s.optional(s.lazy(() => exactDecimalSchema)),
      cashPnl: s.optional(s.lazy(() => exactDecimalSchema)),
      realizedPnl: s.optional(s.lazy(() => exactDecimalSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
