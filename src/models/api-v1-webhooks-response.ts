import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import {
  webhookEndpointInternalSchema,
  webhookEndpointSchema,
  type WebhookEndpoint,
} from "./webhook-endpoint.js";

export type ApiV1WebhooksResponse = {
  /** @default "list" */
  object?: "list";
  data: WebhookEndpoint[];
  hasMore: boolean;
  nextCursor?: string;
  total?: number;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1WebhooksResponseProperties: s.Shape<ApiV1WebhooksResponse> = {
  object: s.defaulted(s.literal("list"), "list"),
  data: s.array(s.lazy(() => webhookEndpointInternalSchema)),
  hasMore: s.boolean(),
  nextCursor: s.optional(s.string()),
  total: s.optional(s.int()),
  meta: responseMetaInternalSchema,
  _keysMap: {
    hasMore: "has_more",
    nextCursor: "next_cursor",
  },
};

export const apiV1WebhooksResponseInternalSchema: Schema<ApiV1WebhooksResponse> =
  s.object<ApiV1WebhooksResponse>(apiV1WebhooksResponseProperties, { additionalProperties: s.json() });

export const apiV1WebhooksResponseSchema: Schema<ApiV1WebhooksResponse> = s.lazySchema(() =>
  s.object<ApiV1WebhooksResponse>(
    {
      ...apiV1WebhooksResponseProperties,
      data: s.array(s.lazy(() => webhookEndpointSchema)),
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
