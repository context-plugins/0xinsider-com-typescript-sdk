import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * provider_ids when every side carries a provider id, labels when only the provider's names
 * identify them, unavailable when neither exists. Do not join on names when this reads labels.
 */
export const Competitors = {
  ProviderIds: "provider_ids",
  Labels: "labels",
  Unavailable: "unavailable",
} as const;
export type Competitors = (typeof Competitors)[keyof typeof Competitors] | (string & {});

export const competitorsSchema: EnumSchema<Competitors> = s.enumOf<Competitors>(Competitors);
