import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusActiveSchema, type StatusActive } from "./status-active.js";

export type MarketSearchResult = {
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
  /**
   * closed once Polymarket has closed trading or the market has resolved; active otherwise. The
   * same rule labels a market on markets/search, markets/explore and
   * market/{condition_id}/snapshot.
   */
  status: StatusActive;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const marketSearchResultSchema: Schema<MarketSearchResult> = s.object<MarketSearchResult>(
  {
    id: s.string(),
    conditionId: s.string(),
    title: s.string(),
    slug: s.nullable(s.string()),
    category: s.nullable(s.string()),
    platform: s.defaulted(s.literal("polymarket"), "polymarket"),
    status: statusActiveSchema,
    _keysMap: {
      conditionId: "condition_id",
    },
  },
  { additionalProperties: s.json() },
);
