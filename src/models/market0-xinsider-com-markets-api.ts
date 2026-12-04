import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Market0XinsiderComMarketsApi = {
  id: string;
  conditionId: string;
  title: string;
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

export const market0XinsiderComMarketsApiSchema: Schema<Market0XinsiderComMarketsApi> =
  s.object<Market0XinsiderComMarketsApi>(
    {
      id: s.string(),
      conditionId: s.string(),
      title: s.string(),
      slug: s.nullable(s.string()),
      category: s.nullable(s.string()),
      platform: s.defaulted(s.literal("polymarket"), "polymarket"),
      _keysMap: {
        conditionId: "condition_id",
      },
    },
    { additionalProperties: s.json() },
  );
