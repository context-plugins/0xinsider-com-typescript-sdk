import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { marketCandlesSchema, type MarketCandles } from "./market-candles.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiV1MarketCandlesResponse = {
  /** @default "market_candles" */
  object?: "market_candles";
  /**
   * Provider-first bucketed OHLC price candles for a market's outcome tokens, derived from our
   * stored copy of the Polymarket CLOB prices-history series (covers open and resolved markets).
   */
  data: MarketCandles;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1MarketCandlesResponseProperties: s.Shape<ApiV1MarketCandlesResponse> = {
  object: s.defaulted(s.literal("market_candles"), "market_candles"),
  data: marketCandlesSchema,
  meta: responseMetaInternalSchema,
};

export const apiV1MarketCandlesResponseInternalSchema: Schema<ApiV1MarketCandlesResponse> =
  s.object<ApiV1MarketCandlesResponse>(apiV1MarketCandlesResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1MarketCandlesResponseSchema: Schema<ApiV1MarketCandlesResponse> = s.lazySchema(() =>
  s.object<ApiV1MarketCandlesResponse>(
    {
      ...apiV1MarketCandlesResponseProperties,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
