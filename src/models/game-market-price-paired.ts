import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  gameMarketPriceBindingProvenanceSchema,
  type GameMarketPriceBindingProvenance,
} from "./game-market-price-binding-provenance.js";
import {
  gameMarketPriceCompetitorInternalSchema,
  gameMarketPriceCompetitorSchema,
  type GameMarketPriceCompetitor,
} from "./game-market-price-competitor.js";

/** A validated provider moneyline pair bound to the two competitors. */
export type GameMarketPricePaired = {
  /** @default "paired" */
  state?: "paired";
  /** One competitor-bound provider moneyline price. No YES/NO inference is required. */
  competitorA: GameMarketPriceCompetitor;
  /** One competitor-bound provider moneyline price. No YES/NO inference is required. */
  competitorB: GameMarketPriceCompetitor;
  /** Whether competitor A is the provider YES leg. */
  competitorAIsYes: boolean;
  /** How the existing sports-board writer bound prices to competitors. */
  bindingProvenance: GameMarketPriceBindingProvenance;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const gameMarketPricePairedProperties: s.Shape<GameMarketPricePaired> = {
  state: s.defaulted(s.literal("paired"), "paired"),
  competitorA: gameMarketPriceCompetitorInternalSchema,
  competitorB: gameMarketPriceCompetitorInternalSchema,
  competitorAIsYes: s.boolean(),
  bindingProvenance: gameMarketPriceBindingProvenanceSchema,
  _keysMap: {
    competitorA: "competitor_a",
    competitorB: "competitor_b",
    competitorAIsYes: "competitor_a_is_yes",
    bindingProvenance: "binding_provenance",
  },
};

export const gameMarketPricePairedInternalSchema: Schema<GameMarketPricePaired> =
  s.object<GameMarketPricePaired>(gameMarketPricePairedProperties, { additionalProperties: s.json() });

export const gameMarketPricePairedSchema: Schema<GameMarketPricePaired> = s.lazySchema(() =>
  s.object<GameMarketPricePaired>(
    {
      ...gameMarketPricePairedProperties,
      competitorA: gameMarketPriceCompetitorSchema,
      competitorB: gameMarketPriceCompetitorSchema,
    },
    { additionalProperties: s.json() },
  ),
);
