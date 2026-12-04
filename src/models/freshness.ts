import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { enrichmentStatusSchema, type EnrichmentStatus } from "./enrichment-status.js";
import { priceStatusSchema, type PriceStatus } from "./price-status.js";

export type Freshness = {
  enrichmentStatus: EnrichmentStatus;
  priceStatus: PriceStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const freshnessSchema: Schema<Freshness> = s.object<Freshness>(
  {
    enrichmentStatus: enrichmentStatusSchema,
    priceStatus: priceStatusSchema,
    _keysMap: {
      enrichmentStatus: "enrichment_status",
      priceStatus: "price_status",
    },
  },
  { additionalProperties: s.json() },
);
