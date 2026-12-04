import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import {
  webhookEndpointInternalSchema,
  webhookEndpointSchema,
  type WebhookEndpoint,
} from "./webhook-endpoint.js";

export type ApiV1WebhooksRotateSecretRetireResponse = {
  /** @default "webhook" */
  object?: "webhook";
  data: WebhookEndpoint;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1WebhooksRotateSecretRetireResponseProperties: s.Shape<ApiV1WebhooksRotateSecretRetireResponse> = {
  object: s.defaulted(s.literal("webhook"), "webhook"),
  data: webhookEndpointInternalSchema,
  meta: responseMetaInternalSchema,
};

export const apiV1WebhooksRotateSecretRetireResponseInternalSchema: Schema<ApiV1WebhooksRotateSecretRetireResponse> =
  s.object<ApiV1WebhooksRotateSecretRetireResponse>(apiV1WebhooksRotateSecretRetireResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1WebhooksRotateSecretRetireResponseSchema: Schema<ApiV1WebhooksRotateSecretRetireResponse> =
  s.lazySchema(() =>
    s.object<ApiV1WebhooksRotateSecretRetireResponse>(
      {
        ...apiV1WebhooksRotateSecretRetireResponseProperties,
        data: webhookEndpointSchema,
        meta: responseMetaSchema,
      },
      { additionalProperties: s.json() },
    ),
  );
