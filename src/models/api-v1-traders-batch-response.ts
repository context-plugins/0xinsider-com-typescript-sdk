import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchResponseMetaSchema, type BatchResponseMeta } from "./batch-response-meta.js";
import {
  batchTraderItemInternalSchema,
  batchTraderItemSchema,
  type BatchTraderItem,
} from "./batch-trader-item.js";

export type ApiV1TradersBatchResponse = {
  /** @default "trader_batch" */
  object?: "trader_batch";
  data: BatchTraderItem[];
  meta: BatchResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1TradersBatchResponseProperties: s.Shape<ApiV1TradersBatchResponse> = {
  object: s.defaulted(s.literal("trader_batch"), "trader_batch"),
  data: s.array(s.lazy(() => batchTraderItemInternalSchema)),
  meta: batchResponseMetaSchema,
};

export const apiV1TradersBatchResponseInternalSchema: Schema<ApiV1TradersBatchResponse> =
  s.object<ApiV1TradersBatchResponse>(apiV1TradersBatchResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1TradersBatchResponseSchema: Schema<ApiV1TradersBatchResponse> = s.lazySchema(() =>
  s.object<ApiV1TradersBatchResponse>(
    {
      ...apiV1TradersBatchResponseProperties,
      data: s.array(s.lazy(() => batchTraderItemSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
