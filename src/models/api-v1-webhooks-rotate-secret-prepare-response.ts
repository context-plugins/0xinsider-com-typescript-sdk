import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import {
  webhookEndpointInternalSchema,
  webhookEndpointSchema,
  type WebhookEndpoint,
} from "./webhook-endpoint.js";

export type ApiV1WebhooksRotateSecretPrepareResponse = {
  /** @default "webhook" */
  object?: "webhook";
  data: WebhookEndpoint;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1WebhooksRotateSecretPrepareResponseProperties: s.Shape<ApiV1WebhooksRotateSecretPrepareResponse> =
  {
    object: s.defaulted(s.literal("webhook"), "webhook"),
    data: webhookEndpointInternalSchema,
    meta: responseMetaInternalSchema,
  };

export const apiV1WebhooksRotateSecretPrepareResponseInternalSchema: Schema<ApiV1WebhooksRotateSecretPrepareResponse> =
  s.object<ApiV1WebhooksRotateSecretPrepareResponse>(apiV1WebhooksRotateSecretPrepareResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1WebhooksRotateSecretPrepareResponseSchema: Schema<ApiV1WebhooksRotateSecretPrepareResponse> =
  s.lazySchema(() =>
    s.object<ApiV1WebhooksRotateSecretPrepareResponse>(
      {
        ...apiV1WebhooksRotateSecretPrepareResponseProperties,
        data: webhookEndpointSchema,
        meta: responseMetaSchema,
      },
      { additionalProperties: s.json() },
    ),
  );
