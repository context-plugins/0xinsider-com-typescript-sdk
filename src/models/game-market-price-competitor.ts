import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { priceProvenanceSchema, type PriceProvenance } from "./price-provenance.js";

/** One competitor-bound provider moneyline price. No YES/NO inference is required. */
export type GameMarketPriceCompetitor = {
  /** The provider competitor id when identity is available. */
  providerId?: number;
  /** The provider competitor label. */
  label: string;
  /** Unrounded provider price in [0, 1]. */
  price: number;
  /** Which provider price observation supplies this leg. */
  priceProvenance: PriceProvenance;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const gameMarketPriceCompetitorProperties: s.Shape<GameMarketPriceCompetitor> = {
  providerId: s.optional(s.int()),
  label: s.string(),
  price: s.float64(),
  priceProvenance: priceProvenanceSchema,
  _keysMap: {
    providerId: "provider_id",
    priceProvenance: "price_provenance",
  },
};

export const gameMarketPriceCompetitorInternalSchema: Schema<GameMarketPriceCompetitor> =
  s.object<GameMarketPriceCompetitor>(gameMarketPriceCompetitorProperties, {
    additionalProperties: s.json(),
  });

export const gameMarketPriceCompetitorSchema: Schema<GameMarketPriceCompetitor> = s.lazySchema(() =>
  s.object<GameMarketPriceCompetitor>(
    {
      ...gameMarketPriceCompetitorProperties,
      price: s.float64().check(s.gte(0), s.lte(1)),
    },
    { additionalProperties: s.json() },
  ),
);
