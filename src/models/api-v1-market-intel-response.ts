import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { marketFlowSchema, type MarketFlow } from "./market-flow.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiV1MarketIntelResponse = {
  /** @default "market_intel" */
  object?: "market_intel";
  data: MarketFlow;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1MarketIntelResponseProperties: s.Shape<ApiV1MarketIntelResponse> = {
  object: s.defaulted(s.literal("market_intel"), "market_intel"),
  data: marketFlowSchema,
  meta: responseMetaInternalSchema,
};

export const apiV1MarketIntelResponseInternalSchema: Schema<ApiV1MarketIntelResponse> =
  s.object<ApiV1MarketIntelResponse>(apiV1MarketIntelResponseProperties, { additionalProperties: s.json() });

export const apiV1MarketIntelResponseSchema: Schema<ApiV1MarketIntelResponse> = s.lazySchema(() =>
  s.object<ApiV1MarketIntelResponse>(
    {
      ...apiV1MarketIntelResponseProperties,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
