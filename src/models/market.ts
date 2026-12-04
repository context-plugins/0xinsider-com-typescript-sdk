import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Market = {
  id: string;
  conditionId: string;
  title: string;
  slug?: string;
  /** Provider-backed market_canonical category. */
  category?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const marketSchema: Schema<Market> = s.object<Market>(
  {
    id: s.string(),
    conditionId: s.string(),
    title: s.string(),
    slug: s.optional(s.string()),
    category: s.optional(s.string()),
    _keysMap: {
      conditionId: "condition_id",
    },
  },
  { additionalProperties: s.json() },
);
