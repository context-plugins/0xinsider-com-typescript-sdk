import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Optional full-only lead wallet publication facts. Omitted on legacy picks or when the recorded
 * evidence is unavailable.
 */
export type PickLeadBackerPickOfTheDay = {
  /** Lead trader wallet address. */
  address: string;
  /** Recorded provider display name. */
  name: string | null;
  /** Trader grade recorded at publication. */
  grade: string;
  /** Canonical sport of the recorded directional history. */
  category: string;
  /**
   * Provider-reported position value on the backed outcome at publication, in USD. It is the gross
   * value on that outcome and does not subtract shares the wallet held on the other outcome; see
   * net_position_usd. It is not the entry cost or a live balance.
   */
  positionUsd: number;
  /**
   * Net value of the lead's position toward the backed outcome at publication, in USD: shares held
   * on the backed outcome minus shares held on the other outcome of the same market, valued at the
   * backed outcome's provider price at publication. Present only when the wallet also held the
   * other outcome; absent for a one-sided position, whose net equals position_usd. It is not a live
   * balance.
   */
  netPositionUsd?: number;
  /**
   * Start time of the provider position fetch used at publication. This conservative observation
   * clock precedes completion; the position is not a live balance.
   */
  positionObservedAt: Date;
  /** Distinct directional events in the recorded category history. */
  directionalEventCount: number;
  /**
   * Events with strictly positive native terminal P&L in the same frozen category sample as
   * directional_event_count, realized_pnl_usd and roi. Multiple market positions in one event
   * contribute one combined event result. Zero-profit events remain in directional_event_count but
   * do not increase this count. This is a recorded wallet result, not a market win rate or the
   * pick's win probability.
   */
  profitableEventCount: number;
  /**
   * Realized P&L over the recorded directional category sample, in USD. Excludes open positions and
   * later changes.
   */
  realizedPnlUsd: number;
  /**
   * Recorded entry basis of that directional sample, in USD; not a claim of complete trading costs
   * or fees.
   */
  entryBasisUsd: number;
  /**
   * Realized P&L divided by recorded entry basis, as a fraction: 0.10 means 10%. This is a wallet
   * statistic, not a pick win probability.
   */
  roi: number;
  /**
   * Peak-to-trough realized P&L drawdown after each event result in the recorded sample, in USD.
   * Excludes intragame, unrealized, and account equity drawdown.
   */
  maxRealizedDrawdownUsd: number;
  /**
   * Timestamp when the directional history evidence was recorded, separate from the provider
   * position snapshot clock.
   */
  recordedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const pickLeadBackerPickOfTheDayProperties: s.Shape<PickLeadBackerPickOfTheDay> = {
  address: s.string(),
  name: s.nullable(s.string()),
  grade: s.string(),
  category: s.string(),
  positionUsd: s.float64(),
  netPositionUsd: s.optional(s.float64()),
  positionObservedAt: s.dateTime(),
  directionalEventCount: s.int(),
  profitableEventCount: s.int(),
  realizedPnlUsd: s.float64(),
  entryBasisUsd: s.float64(),
  roi: s.float64(),
  maxRealizedDrawdownUsd: s.float64(),
  recordedAt: s.dateTime(),
  _keysMap: {
    positionUsd: "position_usd",
    netPositionUsd: "net_position_usd",
    positionObservedAt: "position_observed_at",
    directionalEventCount: "directional_event_count",
    profitableEventCount: "profitable_event_count",
    realizedPnlUsd: "realized_pnl_usd",
    entryBasisUsd: "entry_basis_usd",
    maxRealizedDrawdownUsd: "max_realized_drawdown_usd",
    recordedAt: "recorded_at",
  },
};

export const pickLeadBackerPickOfTheDayInternalSchema: Schema<PickLeadBackerPickOfTheDay> =
  s.object<PickLeadBackerPickOfTheDay>(pickLeadBackerPickOfTheDayProperties, {
    additionalProperties: s.json(),
  });

export const pickLeadBackerPickOfTheDaySchema: Schema<PickLeadBackerPickOfTheDay> = s.lazySchema(() =>
  s.object<PickLeadBackerPickOfTheDay>(
    {
      ...pickLeadBackerPickOfTheDayProperties,
      profitableEventCount: s.int().check(s.gte(0), s.lte(4294967295)),
    },
    { additionalProperties: s.json() },
  ),
);
