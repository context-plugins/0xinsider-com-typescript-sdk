import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** How the existing sports-board writer bound prices to competitors. */
export const GameMarketPriceBindingProvenance = {
  ProviderIds: "provider_ids",
  ExactLabels: "exact_labels",
  ContainmentLabels: "containment_labels",
  Elimination: "elimination",
} as const;
export type GameMarketPriceBindingProvenance =
  | (typeof GameMarketPriceBindingProvenance)[keyof typeof GameMarketPriceBindingProvenance]
  | (string & {});

export const gameMarketPriceBindingProvenanceSchema: EnumSchema<GameMarketPriceBindingProvenance> =
  s.enumOf<GameMarketPriceBindingProvenance>(GameMarketPriceBindingProvenance);
