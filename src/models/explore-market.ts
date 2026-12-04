import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { freshnessSchema, type Freshness } from "./freshness.js";
import { scoreComponentsSchema, type ScoreComponents } from "./score-components.js";
import { statusActiveSchema, type StatusActive } from "./status-active.js";

export type ExploreMarket = {
  id: string;
  conditionId: string;
  /** Non-empty market title. */
  title: string;
  /** Provider-native market slug. */
  slug: string | null;
  /** First-party market page slug used for internal links. */
  urlSlug: string | null;
  image: string | null;
  icon: string | null;
  category: string | null;
  /**
   * Provider platform. Always polymarket, or null when the row carries no stored value.
   *
   * @default "polymarket"
   */
  platform?: "polymarket";
  /**
   * closed once Polymarket has closed trading or the market has resolved; active otherwise. The
   * same rule labels a market on markets/search, markets/explore and
   * market/{condition_id}/snapshot.
   */
  status: StatusActive;
  /**
   * Polymarket's traded-volume figure for the market, as last stored: cumulative taker volume in
   * shares, each counted at its $1 settlement value, not the cash that changed hands (100 shares
   * bought at $0.40 add 100, not 40). It can lag Polymarket's current figure. sort=volume orders by
   * it. Null when unavailable.
   */
  volume: number | null;
  liquidity: number | null;
  /**
   * Canonical key since #16304 (Polymarket's noun is large trade); whale_trade_count is its
   * deprecated spelling, emitted beside it with the same value until its sunset on 2027-02-01
   * (#29352).
   */
  largeTradeCount: number | null;
  /**
   * Deprecated spelling of large_trade_count, emitted beside it with the same value. Sunset
   * 2027-02-01 (#29352): removed from V1 on that date; read large_trade_count.
   *
   * @deprecated
   */
  whaleTradeCount: number | null;
  /**
   * Canonical key since #16304; whale_distinct_wallets is its deprecated spelling, emitted beside
   * it with the same value until its sunset on 2027-02-01 (#29352).
   */
  largeTradeDistinctWallets: number | null;
  /**
   * Deprecated spelling of large_trade_distinct_wallets, emitted beside it with the same value.
   * Sunset 2027-02-01 (#29352): removed from V1 on that date; read large_trade_distinct_wallets.
   *
   * @deprecated
   */
  whaleDistinctWallets: number | null;
  /**
   * Canonical key since #16304; whale_total_usd is its deprecated spelling, emitted beside it with
   * the same value until its sunset on 2027-02-01 (#29352).
   */
  largeTradeTotalUsd: number | null;
  /**
   * Deprecated spelling of large_trade_total_usd, emitted beside it with the same value. Sunset
   * 2027-02-01 (#29352): removed from V1 on that date; read large_trade_total_usd.
   *
   * @deprecated
   */
  whaleTotalUsd: number | null;
  /**
   * Canonical key since #16304; whale_last_trade_at is its deprecated spelling, emitted beside it
   * with the same value until its sunset on 2027-02-01 (#29352).
   */
  largeTradeLastAt: Date | null;
  /**
   * Deprecated spelling of large_trade_last_at, emitted beside it with the same value. Sunset
   * 2027-02-01 (#29352): removed from V1 on that date; read large_trade_last_at.
   *
   * @deprecated
   */
  whaleLastTradeAt: Date | null;
  endDate: Date | null;
  createdAt: Date | null;
  outcomeYes: string | null;
  /**
   * The Polymarket CLOB token id (ERC1155 asset id, decimal string) for the YES outcome; null when
   * unavailable (e.g. unsynced markets).
   */
  tokenIdYes: string | null;
  outcomeNo: string | null;
  /**
   * The Polymarket CLOB token id (ERC1155 asset id, decimal string) for the NO outcome; null when
   * unavailable (e.g. unsynced markets).
   */
  tokenIdNo: string | null;
  eventSlug: string | null;
  smartScore: number | null;
  smartCount: number | null;
  /**
   * The outcome graded money leans toward RELATIVE TO THE PRICE: named only when the graded money's
   * share of a side diverges from that side's price-implied share by at least 10 points, with at
   * least $500 on the leaning side and outside the crowded-side guard. Null when the money sits
   * with the price (no lean), when there is no graded money, or when the price is unavailable. The
   * same rule as the market page.
   */
  smartLabel: string | null;
  /**
   * When the oldest stored smart-money wallet behind this split (smart_score, smart_count and
   * smart_label) last finished syncing. Graded wallets sync on different schedules, so this is
   * often hours or days ago. Some holdings in the split can come from a Polymarket holder read
   * cached for up to 3 minutes, which this time does not describe. Null when there is no split or a
   * wallet's sync time is unknown.
   */
  sharpMoneyAsOf: Date | null;
  /**
   * Display label for the YES/outcome_index=0 side, enriched from provider outcome metadata when
   * available.
   */
  outcomeYesLabel: string | null;
  /**
   * Display label for the NO/outcome_index=1 side, enriched from provider outcome metadata when
   * available.
   */
  outcomeNoLabel: string | null;
  /** Provider-owned YES/outcome_index=0 identifier when available for trade-ticket wiring. */
  outcomeYesProviderId: number | null;
  /** Provider-owned NO/outcome_index=1 identifier when available for trade-ticket wiring. */
  outcomeNoProviderId: number | null;
  openInterest: number | null;
  oiChangePct: number | null;
  pricePoints: number[][] | null;
  noPricePoints: number[][] | null;
  lastPrice: number | null;
  noLastPrice: number | null;
  changePct24H: number | null;
  noChangePct24H: number | null;
  /** Backend-owned deterministic market discovery score used by the hot sort. */
  discoverScore: number | null;
  scoreComponents: ScoreComponents;
  freshness: Freshness;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const exploreMarketProperties: s.Shape<ExploreMarket> = {
  id: s.string(),
  conditionId: s.string(),
  title: s.string(),
  slug: s.nullable(s.string()),
  urlSlug: s.nullable(s.string()),
  image: s.nullable(s.string()),
  icon: s.nullable(s.string()),
  category: s.nullable(s.string()),
  platform: s.defaulted(s.literal("polymarket"), "polymarket"),
  status: statusActiveSchema,
  volume: s.nullable(s.float64()),
  liquidity: s.nullable(s.float64()),
  largeTradeCount: s.nullable(s.int()),
  whaleTradeCount: s.nullable(s.int()),
  largeTradeDistinctWallets: s.nullable(s.int()),
  whaleDistinctWallets: s.nullable(s.int()),
  largeTradeTotalUsd: s.nullable(s.float64()),
  whaleTotalUsd: s.nullable(s.float64()),
  largeTradeLastAt: s.nullable(s.dateTime()),
  whaleLastTradeAt: s.nullable(s.dateTime()),
  endDate: s.nullable(s.dateTime()),
  createdAt: s.nullable(s.dateTime()),
  outcomeYes: s.nullable(s.string()),
  tokenIdYes: s.nullable(s.string()),
  outcomeNo: s.nullable(s.string()),
  tokenIdNo: s.nullable(s.string()),
  eventSlug: s.nullable(s.string()),
  smartScore: s.nullable(s.float64()),
  smartCount: s.nullable(s.int()),
  smartLabel: s.nullable(s.string()),
  sharpMoneyAsOf: s.nullable(s.dateTime()),
  outcomeYesLabel: s.nullable(s.string()),
  outcomeNoLabel: s.nullable(s.string()),
  outcomeYesProviderId: s.nullable(s.int()),
  outcomeNoProviderId: s.nullable(s.int()),
  openInterest: s.nullable(s.float64()),
  oiChangePct: s.nullable(s.float64()),
  pricePoints: s.nullable(s.array(s.array(s.float64()))),
  noPricePoints: s.nullable(s.array(s.array(s.float64()))),
  lastPrice: s.nullable(s.float64()),
  noLastPrice: s.nullable(s.float64()),
  changePct24H: s.nullable(s.float64()),
  noChangePct24H: s.nullable(s.float64()),
  discoverScore: s.nullable(s.float64()),
  scoreComponents: scoreComponentsSchema,
  freshness: freshnessSchema,
  _keysMap: {
    conditionId: "condition_id",
    urlSlug: "url_slug",
    largeTradeCount: "large_trade_count",
    whaleTradeCount: "whale_trade_count",
    largeTradeDistinctWallets: "large_trade_distinct_wallets",
    whaleDistinctWallets: "whale_distinct_wallets",
    largeTradeTotalUsd: "large_trade_total_usd",
    whaleTotalUsd: "whale_total_usd",
    largeTradeLastAt: "large_trade_last_at",
    whaleLastTradeAt: "whale_last_trade_at",
    endDate: "end_date",
    createdAt: "created_at",
    outcomeYes: "outcome_yes",
    tokenIdYes: "token_id_yes",
    outcomeNo: "outcome_no",
    tokenIdNo: "token_id_no",
    eventSlug: "event_slug",
    smartScore: "smart_score",
    smartCount: "smart_count",
    smartLabel: "smart_label",
    sharpMoneyAsOf: "sharp_money_as_of",
    outcomeYesLabel: "outcome_yes_label",
    outcomeNoLabel: "outcome_no_label",
    outcomeYesProviderId: "outcome_yes_provider_id",
    outcomeNoProviderId: "outcome_no_provider_id",
    openInterest: "open_interest",
    oiChangePct: "oi_change_pct",
    pricePoints: "price_points",
    noPricePoints: "no_price_points",
    lastPrice: "last_price",
    noLastPrice: "no_last_price",
    changePct24H: "change_pct_24h",
    noChangePct24H: "no_change_pct_24h",
    discoverScore: "discover_score",
    scoreComponents: "score_components",
  },
};

export const exploreMarketInternalSchema: Schema<ExploreMarket> = s.object<ExploreMarket>(
  exploreMarketProperties,
  { additionalProperties: s.json() },
);

export const exploreMarketSchema: Schema<ExploreMarket> = s.lazySchema(() =>
  s.object<ExploreMarket>(
    {
      ...exploreMarketProperties,
      title: s.string().check(s.minLength(1)),
    },
    { additionalProperties: s.json() },
  ),
);
