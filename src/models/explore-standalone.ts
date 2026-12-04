import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exploreMarketInternalSchema, exploreMarketSchema, type ExploreMarket } from "./explore-market.js";

export type ExploreStandalone = {
  /** @default "standalone" */
  type?: "standalone";
  market: ExploreMarket;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const exploreStandaloneProperties: s.Shape<ExploreStandalone> = {
  type: s.defaulted(s.literal("standalone"), "standalone"),
  market: exploreMarketInternalSchema,
};

export const exploreStandaloneInternalSchema: Schema<ExploreStandalone> = s.object<ExploreStandalone>(
  exploreStandaloneProperties,
  { additionalProperties: s.json() },
);

export const exploreStandaloneSchema: Schema<ExploreStandalone> = s.lazySchema(() =>
  s.object<ExploreStandalone>(
    {
      ...exploreStandaloneProperties,
      market: exploreMarketSchema,
    },
    { additionalProperties: s.json() },
  ),
);
