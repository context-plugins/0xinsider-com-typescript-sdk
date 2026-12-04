import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  gameMarketPricesGameMarketInternalSchema,
  gameMarketPricesGameMarketSchema,
  type GameMarketPricesGameMarket,
} from "./game-market-prices-game-market.js";
import {
  side0XinsiderComGamesApiSchema,
  type Side0XinsiderComGamesApi,
} from "./side0-xinsider-com-games-api.js";

/** One Polymarket market linked to this game. */
export type GameMarket = {
  /** The mkt_-prefixed market id every other V1 response uses. */
  id: string;
  /** The raw provider condition id. */
  conditionId: string;
  /** Always polymarket. @default "polymarket" */
  platform?: "polymarket";
  /** The provider's market slug. Omitted when the provider sent none. */
  slug?: string;
  /**
   * The provider's own market type, for example moneyline or spread. Omitted when the provider sent
   * none. Not an enum: the provider owns this vocabulary and adds to it.
   */
  sportsMarketType?: string;
  /**
   * Which side of the game this market's YES leg pays. Soccer 1X2 legs are explicitly classified as
   * home, draw or away by the provider projection. draw is a real value, not a competitor. Omitted
   * when the provider projection cannot classify the leg, which is not the same as other.
   */
  side?: Side0XinsiderComGamesApi;
  /** The provider's label for the YES outcome. Omitted when the provider sent none. */
  outcomeYes?: string;
  /** The provider's label for the NO outcome. Omitted when the provider sent none. */
  outcomeNo?: string;
  /**
   * Polymarket CLOB token ids in the provider's own outcome-index order. Omitted when the provider
   * has published none for this market.
   */
  outcomeTokenIds?: string[];
  /**
   * Default provider moneyline state. Omitted when this market has no classified moneyline
   * projection; incomplete and invalid projections remain explicit.
   */
  prices?: GameMarketPricesGameMarket;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const gameMarketProperties: s.Shape<GameMarket> = {
  id: s.string(),
  conditionId: s.string(),
  platform: s.defaulted(s.literal("polymarket"), "polymarket"),
  slug: s.optional(s.string()),
  sportsMarketType: s.optional(s.string()),
  side: s.optional(s.lazy(() => side0XinsiderComGamesApiSchema)),
  outcomeYes: s.optional(s.string()),
  outcomeNo: s.optional(s.string()),
  outcomeTokenIds: s.optional(s.array(s.string())),
  prices: s.optional(s.lazy(() => gameMarketPricesGameMarketInternalSchema)),
  _keysMap: {
    conditionId: "condition_id",
    sportsMarketType: "sports_market_type",
    outcomeYes: "outcome_yes",
    outcomeNo: "outcome_no",
    outcomeTokenIds: "outcome_token_ids",
  },
};

export const gameMarketInternalSchema: Schema<GameMarket> = s.object<GameMarket>(gameMarketProperties, {
  additionalProperties: s.json(),
});

export const gameMarketSchema: Schema<GameMarket> = s.lazySchema(() =>
  s.object<GameMarket>(
    {
      ...gameMarketProperties,
      prices: s.optional(s.lazy(() => gameMarketPricesGameMarketSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
