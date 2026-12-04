import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  gameMarketPriceBindingProvenanceSchema,
  type GameMarketPriceBindingProvenance,
} from "./game-market-price-binding-provenance.js";
import {
  reasonGameMarketPriceInvalidSchema,
  type ReasonGameMarketPriceInvalid,
} from "./reason-game-market-price-invalid.js";

/** The provider moneyline pair is invalid; no numeric pair is invented. */
export type GameMarketPriceInvalid = {
  /** @default "invalid" */
  state?: "invalid";
  reason: ReasonGameMarketPriceInvalid;
  /** Whether competitor A is the provider YES leg. */
  competitorAIsYes?: boolean;
  /** The provider competitor id when identity is available. */
  competitorAProviderId?: number;
  /** The provider competitor id when identity is available. */
  competitorBProviderId?: number;
  /** How the existing sports-board writer bound prices to competitors. */
  bindingProvenance?: GameMarketPriceBindingProvenance;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gameMarketPriceInvalidSchema: Schema<GameMarketPriceInvalid> = s.object<GameMarketPriceInvalid>(
  {
    state: s.defaulted(s.literal("invalid"), "invalid"),
    reason: reasonGameMarketPriceInvalidSchema,
    competitorAIsYes: s.optional(s.boolean()),
    competitorAProviderId: s.optional(s.int()),
    competitorBProviderId: s.optional(s.int()),
    bindingProvenance: s.optional(s.lazy(() => gameMarketPriceBindingProvenanceSchema)),
    _keysMap: {
      competitorAIsYes: "competitor_a_is_yes",
      competitorAProviderId: "competitor_a_provider_id",
      competitorBProviderId: "competitor_b_provider_id",
      bindingProvenance: "binding_provenance",
    },
  },
  { additionalProperties: s.json() },
);
