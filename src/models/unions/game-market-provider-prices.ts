import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  gameMarketPriceIncompleteSchema,
  type GameMarketPriceIncomplete,
} from "../game-market-price-incomplete.js";
import { gameMarketPriceInvalidSchema, type GameMarketPriceInvalid } from "../game-market-price-invalid.js";
import {
  gameMarketPricePairedInternalSchema,
  gameMarketPricePairedSchema,
  type GameMarketPricePaired,
} from "../game-market-price-paired.js";

export type GameMarketProviderPrices =
  | (GameMarketPricePaired & { state: "paired" })
  | (GameMarketPriceIncomplete & { state: "incomplete" })
  | (GameMarketPriceInvalid & { state: "invalid" });

export const gameMarketProviderPricesInternalSchema: Schema<GameMarketProviderPrices> =
  s.discriminatedUnion<GameMarketProviderPrices>("state", {
    paired: gameMarketPricePairedInternalSchema,
    incomplete: gameMarketPriceIncompleteSchema,
    invalid: gameMarketPriceInvalidSchema,
  });

export const gameMarketProviderPricesSchema: Schema<GameMarketProviderPrices> = s.lazySchema(() =>
  s.discriminatedUnion<GameMarketProviderPrices>("state", {
    paired: gameMarketPricePairedSchema,
    incomplete: gameMarketPriceIncompleteSchema,
    invalid: gameMarketPriceInvalidSchema,
  }),
);
