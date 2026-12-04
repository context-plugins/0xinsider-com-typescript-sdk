import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusMarketHoldersMarketSchema,
  type StatusMarketHoldersMarket,
} from "./status-market-holders-market.js";

export type MarketHoldersMarket = {
  /** `mkt_`-prefixed market id. */
  id: string;
  conditionId: string;
  title: string | null;
  slug?: string;
  eventSlug?: string;
  /** The canonical category bucket `category_win_rate` is measured in. */
  category: string | null;
  outcomeYes: string | null;
  outcomeNo: string | null;
  tokenIdYes: string | null;
  tokenIdNo: string | null;
  endDate?: Date;
  /**
   * A settled market's roster is whatever the provider still lists as open; it empties as holders
   * redeem.
   */
  status: StatusMarketHoldersMarket;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const marketHoldersMarketSchema: Schema<MarketHoldersMarket> = s.object<MarketHoldersMarket>(
  {
    id: s.string(),
    conditionId: s.string(),
    title: s.nullable(s.string()),
    slug: s.optional(s.string()),
    eventSlug: s.optional(s.string()),
    category: s.nullable(s.string()),
    outcomeYes: s.nullable(s.string()),
    outcomeNo: s.nullable(s.string()),
    tokenIdYes: s.nullable(s.string()),
    tokenIdNo: s.nullable(s.string()),
    endDate: s.optional(s.dateTime()),
    status: statusMarketHoldersMarketSchema,
    _keysMap: {
      conditionId: "condition_id",
      eventSlug: "event_slug",
      outcomeYes: "outcome_yes",
      outcomeNo: "outcome_no",
      tokenIdYes: "token_id_yes",
      tokenIdNo: "token_id_no",
      endDate: "end_date",
    },
  },
  { additionalProperties: s.json() },
);
