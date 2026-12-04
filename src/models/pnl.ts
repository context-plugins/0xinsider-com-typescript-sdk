import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pnlCorrectionPnlSchema, type PnlCorrectionPnl } from "./pnl-correction-pnl.js";
import {
  traderPnlExactPnlInternalSchema,
  traderPnlExactPnlSchema,
  type TraderPnlExactPnl,
} from "./trader-pnl-exact-pnl.js";
import { traderPnlInScopePnlSchema, type TraderPnlInScopePnl } from "./trader-pnl-in-scope-pnl.js";

export type Pnl = {
  /**
   * Deprecated since 2026-10-27 and never sent. It was Polymarket's all-time leaderboard P&L, which
   * covered every Polymarket market of the wallet, and wallet figures cover sports and esports
   * markets only (#29830). Read pnl.in_scope.realized_pnl.
   *
   * @deprecated
   */
  total?: number;
  /**
   * Deprecated since 2026-10-27 and never sent. It was Polymarket's net total P&L over every
   * Polymarket market of the wallet, and wallet figures cover sports and esports markets only
   * (#29830). Read pnl.in_scope.realized_pnl.
   *
   * @deprecated
   */
  netTotal?: number;
  /**
   * Deprecated since 2026-10-27 and never sent. It was the neg-risk conversion correction to the
   * wallet-wide pnl.net_total and pnl.realized (#29830). Its sports and esports part is inside
   * pnl.in_scope.realized_pnl.
   */
  correction?: PnlCorrectionPnl;
  /**
   * true while 0xinsider is still checking some of the wallet's converted neg-risk markets with a
   * sports or esports event (not yet measured, measured and not yet checked for transfers, or its
   * latest reads keep failing), so the correction's part inside pnl.in_scope.realized_pnl may
   * change, or arrive where none is published yet. Omitted otherwise.
   */
  correctionPending?: boolean;
  /**
   * Deprecated since 2026-10-27 and never sent. It was native Polymarket realized P&L over every
   * Polymarket market of the wallet, and wallet figures cover sports and esports markets only
   * (#29830). Read pnl.in_scope.realized_pnl.
   *
   * @deprecated
   */
  realized?: number;
  /**
   * Unrealized P&L in USD of the wallet's open positions on its synced markets, from the
   * open-position aggregate (dated by the positions data_quality group). Since 2026-10-27 (#29366)
   * a wallet that holds a sports or esports market has only sports and esports markets synced, so
   * this covers those positions; before, it covered every Polymarket market. A wallet with no
   * sports or esports market can still carry older markets of other categories until they are
   * deleted.
   */
  unrealized?: number;
  /**
   * Deprecated since 2026-10-27 and never sent: its one member was the lossless counterpart of the
   * retired pnl.realized (#29830).
   *
   * @deprecated
   */
  exact?: TraderPnlExactPnl;
  /**
   * Additive (#27311): the wallet's sports and esports record, the figure the 0xinsider profile
   * headlines, dated by the sports_record data_quality group. Omitted until 0xinsider has computed
   * the wallet's record; absent means not computed yet, never zero. Also omitted for a wallet that
   * traded no sports or esports market, which never gets a record: then stats.markets_traded is 0
   * and the sports_record group is partial with owner traders.last_synced (since 2026-10-29,
   * #30589, #30657). Also omitted for a wallet that trades only combos and holds no single sports
   * or esports market: the record counts single markets, so it has none, stats.markets_traded and
   * stats.win_rate are omitted, and the sports_record group is partial with owner
   * traders.last_synced (since 2026-10-29, #30637). Since 2026-10-27 it is the wallet's only P&L
   * figure besides pnl.unrealized (#29830).
   */
  inScope?: TraderPnlInScopePnl;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const pnlProperties: s.Shape<Pnl> = {
  total: s.optional(s.float64()),
  netTotal: s.optional(s.float64()),
  correction: s.optional(s.lazy(() => pnlCorrectionPnlSchema)),
  correctionPending: s.optional(s.boolean()),
  realized: s.optional(s.float64()),
  unrealized: s.optional(s.float64()),
  exact: s.optional(s.lazy(() => traderPnlExactPnlInternalSchema)),
  inScope: s.optional(s.lazy(() => traderPnlInScopePnlSchema)),
  _keysMap: {
    netTotal: "net_total",
    correctionPending: "correction_pending",
    inScope: "in_scope",
  },
};

export const pnlInternalSchema: Schema<Pnl> = s.object<Pnl>(pnlProperties, {
  additionalProperties: s.json(),
});

export const pnlSchema: Schema<Pnl> = s.lazySchema(() =>
  s.object<Pnl>(
    {
      ...pnlProperties,
      exact: s.optional(s.lazy(() => traderPnlExactPnlSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
