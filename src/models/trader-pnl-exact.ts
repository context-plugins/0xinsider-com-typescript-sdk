import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  exactDecimalTraderPnlExactInternalSchema,
  exactDecimalTraderPnlExactSchema,
  type ExactDecimalTraderPnlExact,
} from "./exact-decimal-trader-pnl-exact.js";

/**
 * Deprecated since 2026-10-27 and never sent: pnl.exact held the lossless counterpart of the
 * retired wallet-wide pnl.realized (#29830). The member shape below is what the object held before;
 * it is kept so existing type declarations still compile.
 */
export type TraderPnlExact = {
  /**
   * Native Polymarket realized P&L plus credited maker and taker rebates, with fees included, from
   * the trusted matching `trader_trading_pnl.net_realized_pnl` snapshot.
   */
  realized: ExactDecimalTraderPnlExact;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const traderPnlExactProperties: s.Shape<TraderPnlExact> = {
  realized: exactDecimalTraderPnlExactInternalSchema,
};

export const traderPnlExactInternalSchema: Schema<TraderPnlExact> = s.object<TraderPnlExact>(
  traderPnlExactProperties,
  { additionalProperties: s.json() },
);

export const traderPnlExactSchema: Schema<TraderPnlExact> = s.lazySchema(() =>
  s.object<TraderPnlExact>(
    {
      ...traderPnlExactProperties,
      realized: exactDecimalTraderPnlExactSchema,
    },
    { additionalProperties: s.json() },
  ),
);
