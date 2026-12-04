import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import {
  webhookEndpointInternalSchema,
  webhookEndpointSchema,
  type WebhookEndpoint,
} from "./webhook-endpoint.js";

export type ApiV1WebhooksRotateSecretResponse = {
  /** @default "webhook" */
  object?: "webhook";
  data: WebhookEndpoint;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1WebhooksRotateSecretResponseProperties: s.Shape<ApiV1WebhooksRotateSecretResponse> = {
  object: s.defaulted(s.literal("webhook"), "webhook"),
  data: webhookEndpointInternalSchema,
  meta: responseMetaInternalSchema,
};

export const apiV1WebhooksRotateSecretResponseInternalSchema: Schema<ApiV1WebhooksRotateSecretResponse> =
  s.object<ApiV1WebhooksRotateSecretResponse>(apiV1WebhooksRotateSecretResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1WebhooksRotateSecretResponseSchema: Schema<ApiV1WebhooksRotateSecretResponse> =
  s.lazySchema(() =>
    s.object<ApiV1WebhooksRotateSecretResponse>(
      {
        ...apiV1WebhooksRotateSecretResponseProperties,
        data: webhookEndpointSchema,
        meta: responseMetaSchema,
      },
      { additionalProperties: s.json() },
    ),
  );
