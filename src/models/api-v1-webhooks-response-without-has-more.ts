import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import {
  webhookEndpointInternalSchema,
  webhookEndpointSchema,
  type WebhookEndpoint,
} from "./webhook-endpoint.js";

export type ApiV1WebhooksResponseWithoutHasMore = {
  /** @default "webhook" */
  object?: "webhook";
  data: WebhookEndpoint;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1WebhooksResponseWithoutHasMoreProperties: s.Shape<ApiV1WebhooksResponseWithoutHasMore> = {
  object: s.defaulted(s.literal("webhook"), "webhook"),
  data: webhookEndpointInternalSchema,
  meta: responseMetaInternalSchema,
};

export const apiV1WebhooksResponseWithoutHasMoreInternalSchema: Schema<ApiV1WebhooksResponseWithoutHasMore> =
  s.object<ApiV1WebhooksResponseWithoutHasMore>(apiV1WebhooksResponseWithoutHasMoreProperties, {
    additionalProperties: s.json(),
  });

export const apiV1WebhooksResponseWithoutHasMoreSchema: Schema<ApiV1WebhooksResponseWithoutHasMore> =
  s.lazySchema(() =>
    s.object<ApiV1WebhooksResponseWithoutHasMore>(
      {
        ...apiV1WebhooksResponseWithoutHasMoreProperties,
        data: webhookEndpointSchema,
        meta: responseMetaSchema,
      },
      { additionalProperties: s.json() },
    ),
  );
