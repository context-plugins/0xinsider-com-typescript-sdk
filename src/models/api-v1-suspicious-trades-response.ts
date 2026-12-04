import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import {
  suspiciousTradeInternalSchema,
  suspiciousTradeSchema,
  type SuspiciousTrade,
} from "./suspicious-trade.js";

export type ApiV1SuspiciousTradesResponse = {
  /** @default "list" */
  object?: "list";
  data: SuspiciousTrade[];
  hasMore: boolean;
  nextCursor?: string;
  /**
   * Total matching rows when the read model exposes a count; the key is absent when it does not.
   */
  total?: number;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1SuspiciousTradesResponseProperties: s.Shape<ApiV1SuspiciousTradesResponse> = {
  object: s.defaulted(s.literal("list"), "list"),
  data: s.array(s.lazy(() => suspiciousTradeInternalSchema)),
  hasMore: s.boolean(),
  nextCursor: s.optional(s.string()),
  total: s.optional(s.int()),
  meta: responseMetaInternalSchema,
  _keysMap: {
    hasMore: "has_more",
    nextCursor: "next_cursor",
  },
};

export const apiV1SuspiciousTradesResponseInternalSchema: Schema<ApiV1SuspiciousTradesResponse> =
  s.object<ApiV1SuspiciousTradesResponse>(apiV1SuspiciousTradesResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1SuspiciousTradesResponseSchema: Schema<ApiV1SuspiciousTradesResponse> = s.lazySchema(() =>
  s.object<ApiV1SuspiciousTradesResponse>(
    {
      ...apiV1SuspiciousTradesResponseProperties,
      data: s.array(s.lazy(() => suspiciousTradeSchema)),
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
