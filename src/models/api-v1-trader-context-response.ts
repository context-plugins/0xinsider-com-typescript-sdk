import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import { traderContextInternalSchema, traderContextSchema, type TraderContext } from "./trader-context.js";

export type ApiV1TraderContextResponse = {
  /** @default "trader_context" */
  object?: "trader_context";
  data: TraderContext;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1TraderContextResponseProperties: s.Shape<ApiV1TraderContextResponse> = {
  object: s.defaulted(s.literal("trader_context"), "trader_context"),
  data: traderContextInternalSchema,
  meta: responseMetaInternalSchema,
};

export const apiV1TraderContextResponseInternalSchema: Schema<ApiV1TraderContextResponse> =
  s.object<ApiV1TraderContextResponse>(apiV1TraderContextResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1TraderContextResponseSchema: Schema<ApiV1TraderContextResponse> = s.lazySchema(() =>
  s.object<ApiV1TraderContextResponse>(
    {
      ...apiV1TraderContextResponseProperties,
      data: traderContextSchema,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
