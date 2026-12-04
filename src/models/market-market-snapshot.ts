import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusActiveSchema, type StatusActive } from "./status-active.js";

export type MarketMarketSnapshot = {
  id: string;
  conditionId: string;
  provider: string;
  title: string | null;
  slug: string | null;
  pageSlug: string | null;
  eventSlug: string | null;
  category: string | null;
  /**
   * closed once Polymarket has closed trading or the market has resolved; active otherwise. The
   * same rule labels a market on markets/search, markets/explore and
   * market/{condition_id}/snapshot.
   */
  status: StatusActive;
  description: string | null;
  image: string | null;
  /**
   * Polymarket series slug from the canonical identity row, null when unavailable. A sports series
   * identifies a league and must not be used as a per-matchup grouping key.
   */
  seriesSlug: string | null;
  /**
   * Always null. Deprecated (#24169): 0xinsider has never stored a value for this field. The key
   * stays on the wire until its sunset on 2027-02-01 (#29352), when it is removed; do not read it.
   *
   * @deprecated
   */
  marketType: string | null;
  /**
   * Always null. Deprecated (#24169): 0xinsider stores no value for this field on a Polymarket
   * market. The key stays on the wire until its sunset on 2027-02-01 (#29352), when it is removed;
   * do not read it. market.status and market.resolved_at say whether the market has closed or
   * resolved.
   *
   * @deprecated
   */
  marketResult: string | null;
  createdAt: Date | null;
  endDate: Date | null;
  resolvedAt: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const marketMarketSnapshotSchema: Schema<MarketMarketSnapshot> = s.object<MarketMarketSnapshot>(
  {
    id: s.string(),
    conditionId: s.string(),
    provider: s.string(),
    title: s.nullable(s.string()),
    slug: s.nullable(s.string()),
    pageSlug: s.nullable(s.string()),
    eventSlug: s.nullable(s.string()),
    category: s.nullable(s.string()),
    status: statusActiveSchema,
    description: s.nullable(s.string()),
    image: s.nullable(s.string()),
    seriesSlug: s.nullable(s.string()),
    marketType: s.nullable(s.string()),
    marketResult: s.nullable(s.string()),
    createdAt: s.nullable(s.dateTime()),
    endDate: s.nullable(s.dateTime()),
    resolvedAt: s.nullable(s.dateTime()),
    _keysMap: {
      conditionId: "condition_id",
      pageSlug: "page_slug",
      eventSlug: "event_slug",
      seriesSlug: "series_slug",
      marketType: "market_type",
      marketResult: "market_result",
      createdAt: "created_at",
      endDate: "end_date",
      resolvedAt: "resolved_at",
    },
  },
  { additionalProperties: s.json() },
);
