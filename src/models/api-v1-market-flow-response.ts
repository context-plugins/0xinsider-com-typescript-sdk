import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { marketFlowSchema, type MarketFlow } from "./market-flow.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiV1MarketFlowResponse = {
  /** @default "market_flow" */
  object?: "market_flow";
  data: MarketFlow;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1MarketFlowResponseProperties: s.Shape<ApiV1MarketFlowResponse> = {
  object: s.defaulted(s.literal("market_flow"), "market_flow"),
  data: marketFlowSchema,
  meta: responseMetaInternalSchema,
};

export const apiV1MarketFlowResponseInternalSchema: Schema<ApiV1MarketFlowResponse> =
  s.object<ApiV1MarketFlowResponse>(apiV1MarketFlowResponseProperties, { additionalProperties: s.json() });

export const apiV1MarketFlowResponseSchema: Schema<ApiV1MarketFlowResponse> = s.lazySchema(() =>
  s.object<ApiV1MarketFlowResponse>(
    {
      ...apiV1MarketFlowResponseProperties,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
