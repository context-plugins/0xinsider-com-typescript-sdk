import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataQualityVariantZujkpsSchema,
  type DataQualityVariantZujkps,
} from "./data-quality-variant-zujkps.js";
import { largeTradeInternalSchema, largeTradeSchema, type LargeTrade } from "./large-trade.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiV1WhaleTradesResponse = {
  /** @default "list" */
  object?: "list";
  data: LargeTrade[];
  /**
   * Writer-backed age and coverage for this page; it is part of the representation and the ETag,
   * while transport cache facts remain in meta.
   */
  dataQuality: DataQualityVariantZujkps;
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

const apiV1WhaleTradesResponseProperties: s.Shape<ApiV1WhaleTradesResponse> = {
  object: s.defaulted(s.literal("list"), "list"),
  data: s.array(s.lazy(() => largeTradeInternalSchema)),
  dataQuality: dataQualityVariantZujkpsSchema,
  hasMore: s.boolean(),
  nextCursor: s.optional(s.string()),
  total: s.optional(s.int()),
  meta: responseMetaInternalSchema,
  _keysMap: {
    dataQuality: "data_quality",
    hasMore: "has_more",
    nextCursor: "next_cursor",
  },
};

export const apiV1WhaleTradesResponseInternalSchema: Schema<ApiV1WhaleTradesResponse> =
  s.object<ApiV1WhaleTradesResponse>(apiV1WhaleTradesResponseProperties, { additionalProperties: s.json() });

export const apiV1WhaleTradesResponseSchema: Schema<ApiV1WhaleTradesResponse> = s.lazySchema(() =>
  s.object<ApiV1WhaleTradesResponse>(
    {
      ...apiV1WhaleTradesResponseProperties,
      data: s.array(s.lazy(() => largeTradeSchema)),
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
