import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  largeTradeDetailInternalSchema,
  largeTradeDetailSchema,
  type LargeTradeDetail,
} from "./large-trade-detail.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiV1LargeTradesResponseGetLargeTrade = {
  /** @default "large_trade" */
  object?: "large_trade";
  data: LargeTradeDetail;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1LargeTradesResponseGetLargeTradeProperties: s.Shape<ApiV1LargeTradesResponseGetLargeTrade> = {
  object: s.defaulted(s.literal("large_trade"), "large_trade"),
  data: largeTradeDetailInternalSchema,
  meta: responseMetaInternalSchema,
};

export const apiV1LargeTradesResponseGetLargeTradeInternalSchema: Schema<ApiV1LargeTradesResponseGetLargeTrade> =
  s.object<ApiV1LargeTradesResponseGetLargeTrade>(apiV1LargeTradesResponseGetLargeTradeProperties, {
    additionalProperties: s.json(),
  });

export const apiV1LargeTradesResponseGetLargeTradeSchema: Schema<ApiV1LargeTradesResponseGetLargeTrade> =
  s.lazySchema(() =>
    s.object<ApiV1LargeTradesResponseGetLargeTrade>(
      {
        ...apiV1LargeTradesResponseGetLargeTradeProperties,
        data: largeTradeDetailSchema,
        meta: responseMetaSchema,
      },
      { additionalProperties: s.json() },
    ),
  );
