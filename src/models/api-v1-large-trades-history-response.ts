import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataQualityVariantZujkpsSchema,
  type DataQualityVariantZujkps,
} from "./data-quality-variant-zujkps.js";
import { largeTradeHistoryMetaSchema, type LargeTradeHistoryMeta } from "./large-trade-history-meta.js";
import { largeTradeInternalSchema, largeTradeSchema, type LargeTrade } from "./large-trade.js";

export type ApiV1LargeTradesHistoryResponse = {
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
  meta: LargeTradeHistoryMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1LargeTradesHistoryResponseProperties: s.Shape<ApiV1LargeTradesHistoryResponse> = {
  object: s.defaulted(s.literal("list"), "list"),
  data: s.array(s.lazy(() => largeTradeInternalSchema)),
  dataQuality: dataQualityVariantZujkpsSchema,
  hasMore: s.boolean(),
  nextCursor: s.optional(s.string()),
  total: s.optional(s.int()),
  meta: largeTradeHistoryMetaSchema,
  _keysMap: {
    dataQuality: "data_quality",
    hasMore: "has_more",
    nextCursor: "next_cursor",
  },
};

export const apiV1LargeTradesHistoryResponseInternalSchema: Schema<ApiV1LargeTradesHistoryResponse> =
  s.object<ApiV1LargeTradesHistoryResponse>(apiV1LargeTradesHistoryResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1LargeTradesHistoryResponseSchema: Schema<ApiV1LargeTradesHistoryResponse> = s.lazySchema(
  () =>
    s.object<ApiV1LargeTradesHistoryResponse>(
      {
        ...apiV1LargeTradesHistoryResponseProperties,
        data: s.array(s.lazy(() => largeTradeSchema)),
      },
      { additionalProperties: s.json() },
    ),
);
