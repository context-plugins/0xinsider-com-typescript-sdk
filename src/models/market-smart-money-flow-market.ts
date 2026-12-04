import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MarketSmartMoneyFlowMarket = {
  id: string;
  conditionId: string;
  title: string | null;
  slug: string | null;
  category: string | null;
  /**
   * Provider platform. Always polymarket, or null when the row carries no stored value.
   *
   * @default "polymarket"
   */
  platform?: "polymarket";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const marketSmartMoneyFlowMarketSchema: Schema<MarketSmartMoneyFlowMarket> =
  s.object<MarketSmartMoneyFlowMarket>(
    {
      id: s.string(),
      conditionId: s.string(),
      title: s.nullable(s.string()),
      slug: s.nullable(s.string()),
      category: s.nullable(s.string()),
      platform: s.defaulted(s.literal("polymarket"), "polymarket"),
      _keysMap: {
        conditionId: "condition_id",
      },
    },
    { additionalProperties: s.json() },
  );
