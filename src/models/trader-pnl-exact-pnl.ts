import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  exactDecimalTraderPnlExactInternalSchema,
  exactDecimalTraderPnlExactSchema,
  type ExactDecimalTraderPnlExact,
} from "./exact-decimal-trader-pnl-exact.js";

/**
 * Deprecated since 2026-10-27 and never sent: its one member was the lossless counterpart of the
 * retired pnl.realized (#29830).
 */
export type TraderPnlExactPnl = {
  /**
   * Native Polymarket realized P&L plus credited maker and taker rebates, with fees included, from
   * the trusted matching `trader_trading_pnl.net_realized_pnl` snapshot.
   */
  realized: ExactDecimalTraderPnlExact;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const traderPnlExactPnlProperties: s.Shape<TraderPnlExactPnl> = {
  realized: exactDecimalTraderPnlExactInternalSchema,
};

export const traderPnlExactPnlInternalSchema: Schema<TraderPnlExactPnl> = s.object<TraderPnlExactPnl>(
  traderPnlExactPnlProperties,
  { additionalProperties: s.json() },
);

export const traderPnlExactPnlSchema: Schema<TraderPnlExactPnl> = s.lazySchema(() =>
  s.object<TraderPnlExactPnl>(
    {
      ...traderPnlExactPnlProperties,
      realized: exactDecimalTraderPnlExactSchema,
    },
    { additionalProperties: s.json() },
  ),
);
