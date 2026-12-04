import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataQualityVariantZujkpsSchema,
  type DataQualityVariantZujkps,
} from "./data-quality-variant-zujkps.js";
import { largeTradeInternalSchema, largeTradeSchema, type LargeTrade } from "./large-trade.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiV1LargeTradesResponse = {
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
  /** Total matching rows when the read model exposes a count; absent (or null) when it does not. */
  total?: number;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1LargeTradesResponseProperties: s.Shape<ApiV1LargeTradesResponse> = {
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

export const apiV1LargeTradesResponseInternalSchema: Schema<ApiV1LargeTradesResponse> =
  s.object<ApiV1LargeTradesResponse>(apiV1LargeTradesResponseProperties, { additionalProperties: s.json() });

export const apiV1LargeTradesResponseSchema: Schema<ApiV1LargeTradesResponse> = s.lazySchema(() =>
  s.object<ApiV1LargeTradesResponse>(
    {
      ...apiV1LargeTradesResponseProperties,
      data: s.array(s.lazy(() => largeTradeSchema)),
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
