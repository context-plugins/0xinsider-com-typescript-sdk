import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import { smartMoneyFlowMarketSchema, type SmartMoneyFlowMarket } from "./smart-money-flow-market.js";

export type ApiV1MarketsSmartMoneyFlowsResponse = {
  /** @default "list" */
  object?: "list";
  data: SmartMoneyFlowMarket[];
  hasMore: boolean;
  nextCursor?: string;
  total?: number;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1MarketsSmartMoneyFlowsResponseProperties: s.Shape<ApiV1MarketsSmartMoneyFlowsResponse> = {
  object: s.defaulted(s.literal("list"), "list"),
  data: s.array(s.lazy(() => smartMoneyFlowMarketSchema)),
  hasMore: s.boolean(),
  nextCursor: s.optional(s.string()),
  total: s.optional(s.int()),
  meta: responseMetaInternalSchema,
  _keysMap: {
    hasMore: "has_more",
    nextCursor: "next_cursor",
  },
};

export const apiV1MarketsSmartMoneyFlowsResponseInternalSchema: Schema<ApiV1MarketsSmartMoneyFlowsResponse> =
  s.object<ApiV1MarketsSmartMoneyFlowsResponse>(apiV1MarketsSmartMoneyFlowsResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1MarketsSmartMoneyFlowsResponseSchema: Schema<ApiV1MarketsSmartMoneyFlowsResponse> =
  s.lazySchema(() =>
    s.object<ApiV1MarketsSmartMoneyFlowsResponse>(
      {
        ...apiV1MarketsSmartMoneyFlowsResponseProperties,
        meta: responseMetaSchema,
      },
      { additionalProperties: s.json() },
    ),
  );
