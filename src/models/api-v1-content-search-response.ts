import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contentSearchResultSchema, type ContentSearchResult } from "./content-search-result.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiV1ContentSearchResponse = {
  /** @default "list" */
  object?: "list";
  data: ContentSearchResult[];
  /** @default false */
  hasMore?: false;
  /** Omitted because content search is a bounded one-page result. */
  nextCursor?: string;
  /** Absent because content search is a bounded relevance result and does not run a count query. */
  total?: number;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1ContentSearchResponseProperties: s.Shape<ApiV1ContentSearchResponse> = {
  object: s.defaulted(s.literal("list"), "list"),
  data: s.array(s.lazy(() => contentSearchResultSchema)),
  hasMore: s.defaulted(s.literal(false), false),
  nextCursor: s.optional(s.string()),
  total: s.optional(s.int()),
  meta: responseMetaInternalSchema,
  _keysMap: {
    hasMore: "has_more",
    nextCursor: "next_cursor",
  },
};

export const apiV1ContentSearchResponseInternalSchema: Schema<ApiV1ContentSearchResponse> =
  s.object<ApiV1ContentSearchResponse>(apiV1ContentSearchResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1ContentSearchResponseSchema: Schema<ApiV1ContentSearchResponse> = s.lazySchema(() =>
  s.object<ApiV1ContentSearchResponse>(
    {
      ...apiV1ContentSearchResponseProperties,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
