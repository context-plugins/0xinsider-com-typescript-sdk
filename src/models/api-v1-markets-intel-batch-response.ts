import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchMarketFlowItemInternalSchema,
  batchMarketFlowItemSchema,
  type BatchMarketFlowItem,
} from "./batch-market-flow-item.js";
import { batchResponseMetaSchema, type BatchResponseMeta } from "./batch-response-meta.js";

export type ApiV1MarketsIntelBatchResponse = {
  /** @default "market_intel_batch" */
  object?: "market_intel_batch";
  data: BatchMarketFlowItem[];
  meta: BatchResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1MarketsIntelBatchResponseProperties: s.Shape<ApiV1MarketsIntelBatchResponse> = {
  object: s.defaulted(s.literal("market_intel_batch"), "market_intel_batch"),
  data: s.array(s.lazy(() => batchMarketFlowItemInternalSchema)),
  meta: batchResponseMetaSchema,
};

export const apiV1MarketsIntelBatchResponseInternalSchema: Schema<ApiV1MarketsIntelBatchResponse> =
  s.object<ApiV1MarketsIntelBatchResponse>(apiV1MarketsIntelBatchResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1MarketsIntelBatchResponseSchema: Schema<ApiV1MarketsIntelBatchResponse> = s.lazySchema(() =>
  s.object<ApiV1MarketsIntelBatchResponse>(
    {
      ...apiV1MarketsIntelBatchResponseProperties,
      data: s.array(s.lazy(() => batchMarketFlowItemSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
