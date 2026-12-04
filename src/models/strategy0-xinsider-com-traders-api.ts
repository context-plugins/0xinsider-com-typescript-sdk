import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Strategy0XinsiderComTradersApi = {
  /**
   * Observed trading style identifier. New rows use two_sided, category_focused, high_activity,
   * diversified, mixed, or unclassified, counted over the wallet's sports and esports markets only.
   * Historical identifiers remain readable during normal reclassification; style does not predict
   * skill or intent.
   */
  strategyType: string;
  description?: string;
  confidence?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const strategy0XinsiderComTradersApiSchema: Schema<Strategy0XinsiderComTradersApi> =
  s.object<Strategy0XinsiderComTradersApi>(
    {
      strategyType: s.string(),
      description: s.optional(s.string()),
      confidence: s.optional(s.float64()),
      _keysMap: {
        strategyType: "strategy_type",
      },
    },
    { additionalProperties: s.json() },
  );
