import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import { smartMoneyFlowMarketSchema, type SmartMoneyFlowMarket } from "./smart-money-flow-market.js";

export type ApiV1MarketsSharpMoneyFlowsResponse = {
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

const apiV1MarketsSharpMoneyFlowsResponseProperties: s.Shape<ApiV1MarketsSharpMoneyFlowsResponse> = {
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

export const apiV1MarketsSharpMoneyFlowsResponseInternalSchema: Schema<ApiV1MarketsSharpMoneyFlowsResponse> =
  s.object<ApiV1MarketsSharpMoneyFlowsResponse>(apiV1MarketsSharpMoneyFlowsResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1MarketsSharpMoneyFlowsResponseSchema: Schema<ApiV1MarketsSharpMoneyFlowsResponse> =
  s.lazySchema(() =>
    s.object<ApiV1MarketsSharpMoneyFlowsResponse>(
      {
        ...apiV1MarketsSharpMoneyFlowsResponseProperties,
        meta: responseMetaSchema,
      },
      { additionalProperties: s.json() },
    ),
  );
