import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { categoryWinRateStatusSchema, type CategoryWinRateStatus } from "./category-win-rate-status.js";
import {
  categoryWinRecordInternalSchema,
  categoryWinRecordSchema,
  type CategoryWinRecord,
} from "./category-win-record.js";
import {
  grade0XinsiderComMarketsApiSchema,
  type Grade0XinsiderComMarketsApi,
} from "./grade0-xinsider-com-markets-api.js";
import {
  holderCategoryEvidenceInternalSchema,
  holderCategoryEvidenceSchema,
  type HolderCategoryEvidence,
} from "./holder-category-evidence.js";
import { sideMarketHolderSchema, type SideMarketHolder } from "./side-market-holder.js";

export type MarketHolder = {
  /**
   * Composite `pos_<wallet>:<condition_id>:<outcome_index>`, the same id `GET /api/v1/positions`
   * gives this leg.
   */
  id: string;
  /** `trd_`-prefixed trader id, accepted by `GET /api/v1/trader/{address}`. */
  traderId: string;
  /** Lowercased proxy wallet. */
  address: string;
  /**
   * Polymarket's public display name from the same holder snapshot; null for a private wallet,
   * which the provider redacts at the source.
   */
  name: string | null;
  /**
   * The outcome this wallet nets to. A wallet holding both outcomes is listed once, on its net
   * side; see `other_outcome_shares`.
   */
  side: SideMarketHolder;
  /**
   * Polymarket CLOB token id (ERC1155 asset id, decimal string) for `side`; null when the market
   * has no stored token id.
   */
  tokenId: string | null;
  /**
   * All-time trader grade. This route lists the S/A/B cohort only, the same cohort a Pick of the
   * Day roster lists.
   */
  grade: Grade0XinsiderComMarketsApi | null;
  /** Shares held on `side`, from the complete provider scan. */
  shares: number;
  /**
   * Polymarket's own currentValue for this leg, in USD. Null when the snapshot predates the value
   * map.
   */
  currentValueUsd: number | null;
  /**
   * Shares on the other outcome when the wallet holds both. Absent when the wallet is one-sided.
   */
  otherOutcomeShares?: number;
  /** The wallet's last recorded trade anywhere, null when unknown. */
  lastTradedAt: Date | null;
  /**
   * This wallet's win rate in the market's canonical category (`market.category`): the share of its
   * resolved markets in that category whose realized P&L closed positive, as a 0..1 fraction.
   * Present only with `category_win_rate_status` = `measured`. The same read `GET
   * /api/v1/trader/{address}/categories` serves per wallet.
   */
  categoryWinRate?: number;
  /**
   * The two counts `category_win_rate` is the ratio of, from the same row: `wins / decided` equals
   * the rate. Every resolved Polymarket market the wallet traded in the market's canonical
   * category, at any position size, rebuilt daily. Present only with `category_win_rate_status` =
   * `measured`.
   */
  categoryWinRecord?: CategoryWinRecord;
  /**
   * The wallet's average entry price in the market's canonical category, as a 0..1 fraction of $1
   * (0.98 is 98 cents). Its sample is the wallet's settled markets in that category of $20 or more
   * where it bought one side at a known price, so it can differ from the `category_win_record`
   * sample. A wallet that buys near-certain outcomes wins almost every time, so read the win rate
   * beside this price. Present only with `category_win_rate_status` = `measured`, and only when
   * that sample has at least 5 markets. When `category_win_rate_game` is present the price is still
   * the whole `category` bucket's: this field has no per-game or per-league price. Absent otherwise
   * and on payloads predating the field.
   */
  categoryAvgPrice?: number;
  /**
   * Where `category_win_rate` and `category_win_record` were measured: for an esports market the
   * game (`LoL`, `CS2`, `Dota 2`, `Valorant`, `Call of Duty`, `Honor of Kings`, `Mobile Legends:
   * Bang Bang`, `Overwatch`, `Rainbow Six Siege`, `Rocket League` or `StarCraft II`), and for a
   * market in a registered league that league, by the name Pick of the Day uses for it (`NBA`,
   * `NFL`, `NHL`, `MLB`, `UFC`, `ATP`, `WTA`, `LaLiga`, `Premier League`, `Serie A`, `UEFA
   * Champions League`, `MLS` and the other registered leagues). Present only when the wallet's
   * record there clears the 5-resolved-market floor, in which case the rate and record are the
   * game's or league's rather than the whole `category` bucket's. Absent when the rate is the
   * bucket's (the wallet's history there is under the floor, or the competition is not a registered
   * league), on every other market, and beside every non-measured status. Label the rate with this
   * when present and with the market's `category` otherwise.
   */
  categoryWinRateGame?: string;
  /**
   * Why `category_win_rate` is present or absent: `measured` (rate present), `not_enough_data`
   * (under the floor of 5 decided markets in the category), or `unavailable` (the market has no
   * canonical category, or the read failed; retry later). Always present on this route.
   */
  categoryWinRateStatus: CategoryWinRateStatus;
  /**
   * Current category evidence, independent of the global grade. Pick of the Day stamps only the
   * served display roster; frozen entry snapshots remain unchanged.
   */
  categoryEvidence?: HolderCategoryEvidence;
  /**
   * Whole days since this wallet's first trade, rounded down (3.6 days reads 3), so it changes once
   * a day, not on every request. The five badge fields are present together, only for a wallet that
   * draws at least one badge.
   */
  walletAgeDays?: number | null;
  /** True when the wallet's first trade was under 30 days ago. */
  isNewWallet?: boolean;
  /** Distinct markets the wallet has traded. */
  marketsTraded?: number | null;
  /** True when the wallet is flagged as automated. */
  isBot?: boolean;
  /** The wallet's X handle without the \@, when linked. */
  xUsername?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const marketHolderProperties: s.Shape<MarketHolder> = {
  id: s.string(),
  traderId: s.string(),
  address: s.string(),
  name: s.nullable(s.string()),
  side: sideMarketHolderSchema,
  tokenId: s.nullable(s.string()),
  grade: s.nullable(s.lazy(() => grade0XinsiderComMarketsApiSchema)),
  shares: s.float64(),
  currentValueUsd: s.nullable(s.float64()),
  otherOutcomeShares: s.optional(s.float64()),
  lastTradedAt: s.nullable(s.dateTime()),
  categoryWinRate: s.optional(s.float64()),
  categoryWinRecord: s.optional(s.lazy(() => categoryWinRecordInternalSchema)),
  categoryAvgPrice: s.optional(s.float64()),
  categoryWinRateGame: s.optional(s.string()),
  categoryWinRateStatus: categoryWinRateStatusSchema,
  categoryEvidence: s.optional(s.lazy(() => holderCategoryEvidenceInternalSchema)),
  walletAgeDays: s.optionalNullable(s.float64()),
  isNewWallet: s.optional(s.boolean()),
  marketsTraded: s.optionalNullable(s.int()),
  isBot: s.optional(s.boolean()),
  xUsername: s.optionalNullable(s.string()),
  _keysMap: {
    traderId: "trader_id",
    tokenId: "token_id",
    currentValueUsd: "current_value_usd",
    otherOutcomeShares: "other_outcome_shares",
    lastTradedAt: "last_traded_at",
    categoryWinRate: "category_win_rate",
    categoryWinRecord: "category_win_record",
    categoryAvgPrice: "category_avg_price",
    categoryWinRateGame: "category_win_rate_game",
    categoryWinRateStatus: "category_win_rate_status",
    categoryEvidence: "category_evidence",
    walletAgeDays: "wallet_age_days",
    isNewWallet: "is_new_wallet",
    marketsTraded: "markets_traded",
    isBot: "is_bot",
    xUsername: "x_username",
  },
};

export const marketHolderInternalSchema: Schema<MarketHolder> = s.object<MarketHolder>(
  marketHolderProperties,
  { additionalProperties: s.json() },
);

export const marketHolderSchema: Schema<MarketHolder> = s.lazySchema(() =>
  s.object<MarketHolder>(
    {
      ...marketHolderProperties,
      categoryWinRate: s.optional(s.float64().check(s.gte(0), s.lte(1))),
      categoryWinRecord: s.optional(s.lazy(() => categoryWinRecordSchema)),
      categoryAvgPrice: s.optional(s.float64().check(s.gte(0), s.lte(1))),
      categoryEvidence: s.optional(s.lazy(() => holderCategoryEvidenceSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
