import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import {
  suspiciousTradeInternalSchema,
  suspiciousTradeSchema,
  type SuspiciousTrade,
} from "./suspicious-trade.js";

export type ApiV1SuspiciousTradesResponseGetSuspiciousTrade = {
  /** @default "suspicious_trade" */
  object?: "suspicious_trade";
  data: SuspiciousTrade;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1SuspiciousTradesResponseGetSuspiciousTradeProperties: s.Shape<ApiV1SuspiciousTradesResponseGetSuspiciousTrade> =
  {
    object: s.defaulted(s.literal("suspicious_trade"), "suspicious_trade"),
    data: suspiciousTradeInternalSchema,
    meta: responseMetaInternalSchema,
  };

export const apiV1SuspiciousTradesResponseGetSuspiciousTradeInternalSchema: Schema<ApiV1SuspiciousTradesResponseGetSuspiciousTrade> =
  s.object<ApiV1SuspiciousTradesResponseGetSuspiciousTrade>(
    apiV1SuspiciousTradesResponseGetSuspiciousTradeProperties,
    { additionalProperties: s.json() },
  );

export const apiV1SuspiciousTradesResponseGetSuspiciousTradeSchema: Schema<ApiV1SuspiciousTradesResponseGetSuspiciousTrade> =
  s.lazySchema(() =>
    s.object<ApiV1SuspiciousTradesResponseGetSuspiciousTrade>(
      {
        ...apiV1SuspiciousTradesResponseGetSuspiciousTradeProperties,
        data: suspiciousTradeSchema,
        meta: responseMetaSchema,
      },
      { additionalProperties: s.json() },
    ),
  );
