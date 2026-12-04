import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { marketSearchResultSchema, type MarketSearchResult } from "./market-search-result.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiV1MarketsSearchResponse = {
  /** @default "list" */
  object?: "list";
  data: MarketSearchResult[];
  hasMore: boolean;
  nextCursor?: string;
  /**
   * Total matching rows when the read model exposes a count; the key is absent when it does not.
   */
  total?: number;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1MarketsSearchResponseProperties: s.Shape<ApiV1MarketsSearchResponse> = {
  object: s.defaulted(s.literal("list"), "list"),
  data: s.array(s.lazy(() => marketSearchResultSchema)),
  hasMore: s.boolean(),
  nextCursor: s.optional(s.string()),
  total: s.optional(s.int()),
  meta: responseMetaInternalSchema,
  _keysMap: {
    hasMore: "has_more",
    nextCursor: "next_cursor",
  },
};

export const apiV1MarketsSearchResponseInternalSchema: Schema<ApiV1MarketsSearchResponse> =
  s.object<ApiV1MarketsSearchResponse>(apiV1MarketsSearchResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1MarketsSearchResponseSchema: Schema<ApiV1MarketsSearchResponse> = s.lazySchema(() =>
  s.object<ApiV1MarketsSearchResponse>(
    {
      ...apiV1MarketsSearchResponseProperties,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
