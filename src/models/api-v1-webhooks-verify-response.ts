import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import {
  webhookEndpointInternalSchema,
  webhookEndpointSchema,
  type WebhookEndpoint,
} from "./webhook-endpoint.js";

export type ApiV1WebhooksVerifyResponse = {
  /** @default "webhook" */
  object?: "webhook";
  data: WebhookEndpoint;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1WebhooksVerifyResponseProperties: s.Shape<ApiV1WebhooksVerifyResponse> = {
  object: s.defaulted(s.literal("webhook"), "webhook"),
  data: webhookEndpointInternalSchema,
  meta: responseMetaInternalSchema,
};

export const apiV1WebhooksVerifyResponseInternalSchema: Schema<ApiV1WebhooksVerifyResponse> =
  s.object<ApiV1WebhooksVerifyResponse>(apiV1WebhooksVerifyResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1WebhooksVerifyResponseSchema: Schema<ApiV1WebhooksVerifyResponse> = s.lazySchema(() =>
  s.object<ApiV1WebhooksVerifyResponse>(
    {
      ...apiV1WebhooksVerifyResponseProperties,
      data: webhookEndpointSchema,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
