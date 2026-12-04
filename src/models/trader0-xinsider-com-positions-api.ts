import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gradeSchema, type Grade } from "./grade.js";

export type Trader0XinsiderComPositionsApi = {
  /** Prefixed ID (`trd_...`). */
  id: string;
  address: string;
  username?: string;
  grade?: Grade;
  /**
   * Sports and esports win rate as a ratio from 0 to 1 (0.62 means 62%): wins over the decided
   * sports and esports markets on the wallet's record, the same figure as pnl.in_scope.win_rate and
   * stats.win_rate on GET /api/v1/trader/{address}. Since 2026-10-27 it no longer counts other
   * markets (#29953). Absent when the wallet has no record or no decided market.
   */
  winRate?: number;
  /**
   * Deprecated since 2026-10-27 and never sent. It was Polymarket's net total P&L over every
   * Polymarket market of the wallet, and wallet figures cover sports and esports markets only
   * (#29953). Read trader.in_scope_realized_pnl.
   *
   * @deprecated
   */
  pnl?: number;
  /**
   * The wallet's realized P&L in USD on sports and esports markets, the figure the 0xinsider
   * profile shows: the record behind pnl.in_scope.realized_pnl on GET /api/v1/trader/{address}, to
   * cents. For a graded wallet it is read from the latest grading pass, so it can trail that figure
   * until the next pass. Omitted until 0xinsider has computed the wallet's record (#29953).
   */
  inScopeRealizedPnl?: number;
  /**
   * Sports and esports markets on the wallet's record, pnl.in_scope.markets on GET
   * /api/v1/trader/{address}. Since 2026-10-27 it no longer counts other markets (#29953). Absent
   * when the wallet has no record.
   */
  markets?: number;
  /**
   * Days since the wallet's first-seen time. For a wallet 0xinsider first recorded on or after
   * March 21, 2026, that is when 0xinsider recorded it. For a wallet recorded earlier, it is
   * usually the wallet's first Polymarket activity, so the age can run to years. It is not the
   * wallet's on-chain age or the time of its first trade. Absent when the first-seen time is
   * unknown.
   */
  walletAgeDays?: number;
  /**
   * True when wallet_age_days is under the new-wallet threshold (30 days), which means 0xinsider
   * first recorded the wallet in the last 30 days. False when wallet_age_days is absent. This
   * public V1 field is first-seen recency, not the wallet's on-chain age.
   */
  isNewWallet: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trader0XinsiderComPositionsApiSchema: Schema<Trader0XinsiderComPositionsApi> =
  s.object<Trader0XinsiderComPositionsApi>(
    {
      id: s.string(),
      address: s.string(),
      username: s.optional(s.string()),
      grade: s.optional(s.lazy(() => gradeSchema)),
      winRate: s.optional(s.float64()),
      pnl: s.optional(s.float64()),
      inScopeRealizedPnl: s.optional(s.float64()),
      markets: s.optional(s.int()),
      walletAgeDays: s.optional(s.float64()),
      isNewWallet: s.boolean(),
      _keysMap: {
        winRate: "win_rate",
        inScopeRealizedPnl: "in_scope_realized_pnl",
        walletAgeDays: "wallet_age_days",
        isNewWallet: "is_new_wallet",
      },
    },
    { additionalProperties: s.json() },
  );
