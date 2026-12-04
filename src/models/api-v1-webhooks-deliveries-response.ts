import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import { webhookDeliverySchema, type WebhookDelivery } from "./webhook-delivery.js";

export type ApiV1WebhooksDeliveriesResponse = {
  /** @default "list" */
  object?: "list";
  data: WebhookDelivery[];
  hasMore: boolean;
  nextCursor?: string;
  total?: number;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1WebhooksDeliveriesResponseProperties: s.Shape<ApiV1WebhooksDeliveriesResponse> = {
  object: s.defaulted(s.literal("list"), "list"),
  data: s.array(s.lazy(() => webhookDeliverySchema)),
  hasMore: s.boolean(),
  nextCursor: s.optional(s.string()),
  total: s.optional(s.int()),
  meta: responseMetaInternalSchema,
  _keysMap: {
    hasMore: "has_more",
    nextCursor: "next_cursor",
  },
};

export const apiV1WebhooksDeliveriesResponseInternalSchema: Schema<ApiV1WebhooksDeliveriesResponse> =
  s.object<ApiV1WebhooksDeliveriesResponse>(apiV1WebhooksDeliveriesResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1WebhooksDeliveriesResponseSchema: Schema<ApiV1WebhooksDeliveriesResponse> = s.lazySchema(
  () =>
    s.object<ApiV1WebhooksDeliveriesResponse>(
      {
        ...apiV1WebhooksDeliveriesResponseProperties,
        meta: responseMetaSchema,
      },
      { additionalProperties: s.json() },
    ),
);
