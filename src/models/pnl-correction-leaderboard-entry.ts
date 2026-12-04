import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Deprecated since 2026-10-27 and never sent. It was the neg-risk conversion correction to the
 * wallet-wide realized_pnl (#29971). Its sports and esports part is inside in_scope.realized_pnl.
 */
export type PnlCorrectionLeaderboardEntry = {
  /** The correction method. @default "neg_risk_conversion_v1" */
  basis?: "neg_risk_conversion_v1";
  /** The correction in USD. Negative when Polymarket overstates the wallet. */
  amount: number;
  /**
   * Polymarket's net realized P&L plus amount. Since 2026-10-22 the grade reads this figure's
   * sports and esports share. Omitted when Polymarket's figure is.
   */
  realized?: number;
  /**
   * Polymarket's net total P&L over every Polymarket market of the wallet, plus amount. Omitted
   * when Polymarket's figure is, and on leaderboard entries.
   */
  netTotal?: number;
  /** The newest measurement among the measured markets. */
  asOf: Date;
  /** Neg-risk markets whose measurement amount sums. */
  marketsMeasured: number;
  /**
   * Measured neg-risk markets left out because shares moved in or out of the wallet by direct
   * transfer; they keep Polymarket's figure. Omitted when none.
   */
  marketsExcluded?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pnlCorrectionLeaderboardEntrySchema: Schema<PnlCorrectionLeaderboardEntry> =
  s.object<PnlCorrectionLeaderboardEntry>(
    {
      basis: s.defaulted(s.literal("neg_risk_conversion_v1"), "neg_risk_conversion_v1"),
      amount: s.float64(),
      realized: s.optional(s.float64()),
      netTotal: s.optional(s.float64()),
      asOf: s.dateTime(),
      marketsMeasured: s.int(),
      marketsExcluded: s.optional(s.int()),
      _keysMap: {
        netTotal: "net_total",
        asOf: "as_of",
        marketsMeasured: "markets_measured",
        marketsExcluded: "markets_excluded",
      },
    },
    { additionalProperties: s.json() },
  );
