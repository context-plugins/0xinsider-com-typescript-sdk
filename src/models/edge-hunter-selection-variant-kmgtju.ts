import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { kindSportsSchema, type KindSports } from "./kind-sports.js";

/** Normalized axes requested with a selector or category; omitted on an unselected default read. */
export type EdgeHunterSelectionVariantKmgtju = {
  kind?: KindSports;
  /** Resolved legacy canonical bucket or non_sport for an unmappable category. */
  category?: string;
  /**
   * Canonical sport buckets, including Esports and Table Tennis, matched case-insensitively.
   * Unknown names and league aliases such as NFL are rejected in sports; use category for legacy
   * bucket aliases or leagues for exact league selection. Omission covers every sport admitted by
   * the selected view.
   */
  sports?: string[];
  /**
   * Normalized machine/provider league identities, such as nfl, cfb, nba, epl, cs2, lol, dota2 or
   * valorant. Known wire/tag aliases normalize; other provider keys match exact lowercase identity.
   * This is separate from category: category=NFL selects Football, while leagues=nfl selects NFL
   * only. Read market_context.league for authoritative values.
   */
  leagues?: string[];
  /**
   * Exact provider sports_market_type values. This is an open provider taxonomy, distinct from
   * exact market IDs. Read market_context.market_type; missing selected metadata excludes the row.
   */
  marketTypes?: string[];
  /**
   * Exact market selections. Raw provider condition IDs and the existing mkt_-prefixed aliases
   * normalize to raw IDs. Unknown well-formed IDs return an empty result.
   */
  conditionIds?: string[];
  /**
   * Exact provider event slugs. Use event_slug returned on the row; no title or slug-prefix
   * guessing.
   */
  eventSlugs?: string[];
  /**
   * Exact provider series slugs. Read market_context.series_slug; a missing selected series
   * excludes the row.
   */
  seriesSlugs?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const edgeHunterSelectionVariantKmgtjuProperties: s.Shape<EdgeHunterSelectionVariantKmgtju> = {
  kind: s.optional(s.lazy(() => kindSportsSchema)),
  category: s.optional(s.string()),
  sports: s.optional(s.array(s.string())),
  leagues: s.optional(s.array(s.string())),
  marketTypes: s.optional(s.array(s.string())),
  conditionIds: s.optional(s.array(s.string())),
  eventSlugs: s.optional(s.array(s.string())),
  seriesSlugs: s.optional(s.array(s.string())),
  _keysMap: {
    marketTypes: "market_types",
    conditionIds: "condition_ids",
    eventSlugs: "event_slugs",
    seriesSlugs: "series_slugs",
  },
};

export const edgeHunterSelectionVariantKmgtjuInternalSchema: Schema<EdgeHunterSelectionVariantKmgtju> =
  s.object<EdgeHunterSelectionVariantKmgtju>(edgeHunterSelectionVariantKmgtjuProperties, {
    additionalProperties: s.json(),
  });

export const edgeHunterSelectionVariantKmgtjuSchema: Schema<EdgeHunterSelectionVariantKmgtju> = s.lazySchema(
  () =>
    s.object<EdgeHunterSelectionVariantKmgtju>(
      {
        ...edgeHunterSelectionVariantKmgtjuProperties,
        sports: s.optional(s.array(s.string()).check(s.minLength(1), s.maxLength(100))),
        leagues: s.optional(s.array(s.string()).check(s.minLength(1), s.maxLength(100))),
        marketTypes: s.optional(s.array(s.string()).check(s.minLength(1), s.maxLength(100))),
        conditionIds: s.optional(s.array(s.string()).check(s.minLength(1), s.maxLength(100))),
        eventSlugs: s.optional(s.array(s.string()).check(s.minLength(1), s.maxLength(100))),
        seriesSlugs: s.optional(s.array(s.string()).check(s.minLength(1), s.maxLength(100))),
      },
      { additionalProperties: s.json() },
    ),
);
