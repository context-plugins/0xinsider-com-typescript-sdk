import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { observationSourceSchema, type ObservationSource } from "./observation-source.js";
import {
  gameMarketProviderPricesInternalSchema,
  gameMarketProviderPricesSchema,
  type GameMarketProviderPrices,
} from "./unions/game-market-provider-prices.js";

/**
 * Default provider moneyline state. Omitted when this market has no classified moneyline
 * projection; incomplete and invalid projections remain explicit.
 */
export type GameMarketPricesGameMarket = {
  provider: GameMarketProviderPrices;
  /**
   * Board cache vintage for Gamma or the older CLOB leg clock. Null when no reliable clock is
   * available; never a Gamma-authored timestamp.
   */
  observedAt: Date | null;
  /**
   * The clock used for observed_at. board_snapshot is this service’s cache observation, not a
   * provider source timestamp.
   */
  observationSource: ObservationSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const gameMarketPricesGameMarketProperties: s.Shape<GameMarketPricesGameMarket> = {
  provider: gameMarketProviderPricesInternalSchema,
  observedAt: s.nullable(s.dateTime()),
  observationSource: observationSourceSchema,
  _keysMap: {
    observedAt: "observed_at",
    observationSource: "observation_source",
  },
};

export const gameMarketPricesGameMarketInternalSchema: Schema<GameMarketPricesGameMarket> =
  s.object<GameMarketPricesGameMarket>(gameMarketPricesGameMarketProperties, {
    additionalProperties: s.json(),
  });

export const gameMarketPricesGameMarketSchema: Schema<GameMarketPricesGameMarket> = s.lazySchema(() =>
  s.object<GameMarketPricesGameMarket>(
    {
      ...gameMarketPricesGameMarketProperties,
      provider: gameMarketProviderPricesSchema,
    },
    { additionalProperties: s.json() },
  ),
);
