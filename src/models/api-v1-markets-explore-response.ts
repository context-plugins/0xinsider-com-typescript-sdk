import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exploreFacetsSchema, type ExploreFacets } from "./explore-facets.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import { exploreEntryInternalSchema, exploreEntrySchema, type ExploreEntry } from "./unions/explore-entry.js";

export type ApiV1MarketsExploreResponse = {
  /** @default "list" */
  object?: "list";
  data: ExploreEntry[];
  hasMore: boolean;
  nextCursor?: string;
  /**
   * Total matching visible entries after grouping. Present on the first page and omitted on cursor
   * pages.
   */
  total?: number;
  facets: ExploreFacets;
  meta: ResponseMeta;
  /**
   * When this response body was computed. Present whenever the body came from, or was just written
   * to, the 60s explore cache. Pair it with fresh_for_seconds to derive how much longer the body
   * may be reused: fresh_for_seconds - age(computed_at). Excluded from the ETag validator, so a
   * body recomputed with identical data keeps its validator.
   */
  computedAt?: Date;
  /**
   * How long the body computed at computed_at is good for, in seconds. Deliberately not
   * pre-subtracted: a cached body cannot carry a number that changes while it sits in the cache.
   * Excluded from the ETag validator.
   */
  freshForSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1MarketsExploreResponseProperties: s.Shape<ApiV1MarketsExploreResponse> = {
  object: s.defaulted(s.literal("list"), "list"),
  data: s.array(s.lazy(() => exploreEntryInternalSchema)),
  hasMore: s.boolean(),
  nextCursor: s.optional(s.string()),
  total: s.optional(s.int()),
  facets: exploreFacetsSchema,
  meta: responseMetaInternalSchema,
  computedAt: s.optional(s.dateTime()),
  freshForSeconds: s.optional(s.int()),
  _keysMap: {
    hasMore: "has_more",
    nextCursor: "next_cursor",
    computedAt: "computed_at",
    freshForSeconds: "fresh_for_seconds",
  },
};

export const apiV1MarketsExploreResponseInternalSchema: Schema<ApiV1MarketsExploreResponse> =
  s.object<ApiV1MarketsExploreResponse>(apiV1MarketsExploreResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1MarketsExploreResponseSchema: Schema<ApiV1MarketsExploreResponse> = s.lazySchema(() =>
  s.object<ApiV1MarketsExploreResponse>(
    {
      ...apiV1MarketsExploreResponseProperties,
      data: s.array(s.lazy(() => exploreEntrySchema)),
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
