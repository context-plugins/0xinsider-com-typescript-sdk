import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Metadata frozen with the read generation. Values are nullable when the provider/canonical source
 * has no value; no title-based inference or current-clock fallback.
 */
export type EdgeHunterMarketContext = {
  /**
   * Normalized machine/provider league identity. Known wire/tag aliases normalize; other provider
   * identities match exact lowercase keys.
   */
  league: string | null;
  /** Exact provider series slug, usable in series_slugs selection. */
  seriesSlug: string | null;
  /** Exact provider sports_market_type, usable in market_types selection. */
  marketType: string | null;
  /**
   * Exact local canonical metadata writer market_canonical.updated_at. This is not a provider
   * observation clock; null means unavailable.
   */
  metadataUpdatedAt: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const edgeHunterMarketContextSchema: Schema<EdgeHunterMarketContext> =
  s.object<EdgeHunterMarketContext>(
    {
      league: s.nullable(s.string()),
      seriesSlug: s.nullable(s.string()),
      marketType: s.nullable(s.string()),
      metadataUpdatedAt: s.nullable(s.dateTime()),
      _keysMap: {
        seriesSlug: "series_slug",
        marketType: "market_type",
        metadataUpdatedAt: "metadata_updated_at",
      },
    },
    { additionalProperties: s.json() },
  );
