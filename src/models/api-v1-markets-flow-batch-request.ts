import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { TimeframeVariantByfwzh, timeframeVariantByfwzhSchema } from "./timeframe-variant-byfwzh.js";

export type ApiV1MarketsFlowBatchRequest = {
  /** Market condition IDs to resolve in input order. */
  conditionIds: string[];
  /** Lookback window used for flow and trade-count context. @default TimeframeVariantByfwzh._24H */
  timeframe?: TimeframeVariantByfwzh;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1MarketsFlowBatchRequestProperties: s.Shape<ApiV1MarketsFlowBatchRequest> = {
  conditionIds: s.array(s.string()),
  timeframe: s.defaulted(timeframeVariantByfwzhSchema, TimeframeVariantByfwzh._24H),
  _keysMap: {
    conditionIds: "condition_ids",
  },
};

export const apiV1MarketsFlowBatchRequestInternalSchema: Schema<ApiV1MarketsFlowBatchRequest> =
  s.object<ApiV1MarketsFlowBatchRequest>(apiV1MarketsFlowBatchRequestProperties, {
    additionalProperties: s.json(),
  });

export const apiV1MarketsFlowBatchRequestSchema: Schema<ApiV1MarketsFlowBatchRequest> = s.lazySchema(() =>
  s.object<ApiV1MarketsFlowBatchRequest>(
    {
      ...apiV1MarketsFlowBatchRequestProperties,
      conditionIds: s.array(s.string()).check(s.minLength(1), s.maxLength(25)),
    },
    { additionalProperties: s.json() },
  ),
);
