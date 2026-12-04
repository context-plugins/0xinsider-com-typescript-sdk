import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchMarketFlowItemInternalSchema,
  batchMarketFlowItemSchema,
  type BatchMarketFlowItem,
} from "./batch-market-flow-item.js";
import { batchResponseMetaSchema, type BatchResponseMeta } from "./batch-response-meta.js";

export type ApiV1MarketsFlowBatchResponse = {
  /** @default "market_flow_batch" */
  object?: "market_flow_batch";
  data: BatchMarketFlowItem[];
  meta: BatchResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1MarketsFlowBatchResponseProperties: s.Shape<ApiV1MarketsFlowBatchResponse> = {
  object: s.defaulted(s.literal("market_flow_batch"), "market_flow_batch"),
  data: s.array(s.lazy(() => batchMarketFlowItemInternalSchema)),
  meta: batchResponseMetaSchema,
};

export const apiV1MarketsFlowBatchResponseInternalSchema: Schema<ApiV1MarketsFlowBatchResponse> =
  s.object<ApiV1MarketsFlowBatchResponse>(apiV1MarketsFlowBatchResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1MarketsFlowBatchResponseSchema: Schema<ApiV1MarketsFlowBatchResponse> = s.lazySchema(() =>
  s.object<ApiV1MarketsFlowBatchResponse>(
    {
      ...apiV1MarketsFlowBatchResponseProperties,
      data: s.array(s.lazy(() => batchMarketFlowItemSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
