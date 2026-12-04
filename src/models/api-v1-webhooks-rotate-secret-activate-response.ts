import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import {
  webhookEndpointInternalSchema,
  webhookEndpointSchema,
  type WebhookEndpoint,
} from "./webhook-endpoint.js";

export type ApiV1WebhooksRotateSecretActivateResponse = {
  /** @default "webhook" */
  object?: "webhook";
  data: WebhookEndpoint;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1WebhooksRotateSecretActivateResponseProperties: s.Shape<ApiV1WebhooksRotateSecretActivateResponse> =
  {
    object: s.defaulted(s.literal("webhook"), "webhook"),
    data: webhookEndpointInternalSchema,
    meta: responseMetaInternalSchema,
  };

export const apiV1WebhooksRotateSecretActivateResponseInternalSchema: Schema<ApiV1WebhooksRotateSecretActivateResponse> =
  s.object<ApiV1WebhooksRotateSecretActivateResponse>(apiV1WebhooksRotateSecretActivateResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1WebhooksRotateSecretActivateResponseSchema: Schema<ApiV1WebhooksRotateSecretActivateResponse> =
  s.lazySchema(() =>
    s.object<ApiV1WebhooksRotateSecretActivateResponse>(
      {
        ...apiV1WebhooksRotateSecretActivateResponseProperties,
        data: webhookEndpointSchema,
        meta: responseMetaSchema,
      },
      { additionalProperties: s.json() },
    ),
  );
