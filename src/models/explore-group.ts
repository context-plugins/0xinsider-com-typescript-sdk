import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exploreMarketInternalSchema, exploreMarketSchema, type ExploreMarket } from "./explore-market.js";

export type ExploreGroup = {
  /** @default "group" */
  type?: "group";
  eventSlug: string;
  parentTitle: string;
  image: string | null;
  /**
   * Provider platform. Always polymarket, or null when the row carries no stored value.
   *
   * @default "polymarket"
   */
  platform?: "polymarket";
  category: string | null;
  /**
   * Markets in the event cluster, ranked by volume with condition_id as the tie-breaker. The
   * selected representative is retained within the 12-market cap.
   */
  markets: ExploreMarket[];
  /**
   * The volume of the group's highest-volume market, which is markets[0]: the same figure as that
   * market's volume, Polymarket's cumulative taker volume in shares rather than cash. Null when
   * unavailable.
   */
  repVolume: number | null;
  /**
   * Canonical key since #16304; rep_whales is its deprecated spelling, emitted beside it with the
   * same value until its sunset on 2027-02-01 (#29352).
   */
  repLargeTrades: number | null;
  /**
   * Deprecated spelling of rep_large_trades, emitted beside it with the same value. Sunset
   * 2027-02-01 (#29352): removed from V1 on that date; read rep_large_trades.
   *
   * @deprecated
   */
  repWhales: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const exploreGroupProperties: s.Shape<ExploreGroup> = {
  type: s.defaulted(s.literal("group"), "group"),
  eventSlug: s.string(),
  parentTitle: s.string(),
  image: s.nullable(s.string()),
  platform: s.defaulted(s.literal("polymarket"), "polymarket"),
  category: s.nullable(s.string()),
  markets: s.array(s.lazy(() => exploreMarketInternalSchema)),
  repVolume: s.nullable(s.float64()),
  repLargeTrades: s.nullable(s.int()),
  repWhales: s.nullable(s.int()),
  _keysMap: {
    eventSlug: "event_slug",
    parentTitle: "parent_title",
    repVolume: "rep_volume",
    repLargeTrades: "rep_large_trades",
    repWhales: "rep_whales",
  },
};

export const exploreGroupInternalSchema: Schema<ExploreGroup> = s.object<ExploreGroup>(
  exploreGroupProperties,
  { additionalProperties: s.json() },
);

export const exploreGroupSchema: Schema<ExploreGroup> = s.lazySchema(() =>
  s.object<ExploreGroup>(
    {
      ...exploreGroupProperties,
      markets: s.array(s.lazy(() => exploreMarketSchema)).check(s.maxLength(12)),
    },
    { additionalProperties: s.json() },
  ),
);
