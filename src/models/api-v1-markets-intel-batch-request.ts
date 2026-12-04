import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { TimeframeVariantByfwzh, timeframeVariantByfwzhSchema } from "./timeframe-variant-byfwzh.js";

export type ApiV1MarketsIntelBatchRequest = {
  /** Market condition IDs to resolve in input order. */
  conditionIds: string[];
  /** Lookback window used for flow and trade-count context. @default TimeframeVariantByfwzh._24H */
  timeframe?: TimeframeVariantByfwzh;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1MarketsIntelBatchRequestProperties: s.Shape<ApiV1MarketsIntelBatchRequest> = {
  conditionIds: s.array(s.string()),
  timeframe: s.defaulted(timeframeVariantByfwzhSchema, TimeframeVariantByfwzh._24H),
  _keysMap: {
    conditionIds: "condition_ids",
  },
};

export const apiV1MarketsIntelBatchRequestInternalSchema: Schema<ApiV1MarketsIntelBatchRequest> =
  s.object<ApiV1MarketsIntelBatchRequest>(apiV1MarketsIntelBatchRequestProperties, {
    additionalProperties: s.json(),
  });

export const apiV1MarketsIntelBatchRequestSchema: Schema<ApiV1MarketsIntelBatchRequest> = s.lazySchema(() =>
  s.object<ApiV1MarketsIntelBatchRequest>(
    {
      ...apiV1MarketsIntelBatchRequestProperties,
      conditionIds: s.array(s.string()).check(s.minLength(1), s.maxLength(25)),
    },
    { additionalProperties: s.json() },
  ),
);
