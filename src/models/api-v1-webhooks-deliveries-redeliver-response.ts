import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import { webhookDeliverySchema, type WebhookDelivery } from "./webhook-delivery.js";

export type ApiV1WebhooksDeliveriesRedeliverResponse = {
  /** @default "webhook_delivery" */
  object?: "webhook_delivery";
  /**
   * Owner-scoped view of one webhook delivery attempt. Deliberately omits the request body and the
   * endpoint signing secret: a delivery log never re-exposes the payload or any secret material.
   */
  data: WebhookDelivery;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1WebhooksDeliveriesRedeliverResponseProperties: s.Shape<ApiV1WebhooksDeliveriesRedeliverResponse> =
  {
    object: s.defaulted(s.literal("webhook_delivery"), "webhook_delivery"),
    data: webhookDeliverySchema,
    meta: responseMetaInternalSchema,
  };

export const apiV1WebhooksDeliveriesRedeliverResponseInternalSchema: Schema<ApiV1WebhooksDeliveriesRedeliverResponse> =
  s.object<ApiV1WebhooksDeliveriesRedeliverResponse>(apiV1WebhooksDeliveriesRedeliverResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1WebhooksDeliveriesRedeliverResponseSchema: Schema<ApiV1WebhooksDeliveriesRedeliverResponse> =
  s.lazySchema(() =>
    s.object<ApiV1WebhooksDeliveriesRedeliverResponse>(
      {
        ...apiV1WebhooksDeliveriesRedeliverResponseProperties,
        meta: responseMetaSchema,
      },
      { additionalProperties: s.json() },
    ),
  );
