import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  largeTradeDetailInternalSchema,
  largeTradeDetailSchema,
  type LargeTradeDetail,
} from "./large-trade-detail.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiV1WhaleTradesResponseGetWhaleTrade = {
  /** @default "whale_trade" */
  object?: "whale_trade";
  data: LargeTradeDetail;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1WhaleTradesResponseGetWhaleTradeProperties: s.Shape<ApiV1WhaleTradesResponseGetWhaleTrade> = {
  object: s.defaulted(s.literal("whale_trade"), "whale_trade"),
  data: largeTradeDetailInternalSchema,
  meta: responseMetaInternalSchema,
};

export const apiV1WhaleTradesResponseGetWhaleTradeInternalSchema: Schema<ApiV1WhaleTradesResponseGetWhaleTrade> =
  s.object<ApiV1WhaleTradesResponseGetWhaleTrade>(apiV1WhaleTradesResponseGetWhaleTradeProperties, {
    additionalProperties: s.json(),
  });

export const apiV1WhaleTradesResponseGetWhaleTradeSchema: Schema<ApiV1WhaleTradesResponseGetWhaleTrade> =
  s.lazySchema(() =>
    s.object<ApiV1WhaleTradesResponseGetWhaleTrade>(
      {
        ...apiV1WhaleTradesResponseGetWhaleTradeProperties,
        data: largeTradeDetailSchema,
        meta: responseMetaSchema,
      },
      { additionalProperties: s.json() },
    ),
  );
