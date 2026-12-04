import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import { webhookEventDescriptorSchema, type WebhookEventDescriptor } from "./webhook-event-descriptor.js";

export type ApiV1WebhooksEventsResponse = {
  /** @default "list" */
  object?: "list";
  data: WebhookEventDescriptor[];
  hasMore: boolean;
  nextCursor?: string;
  total?: number;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1WebhooksEventsResponseProperties: s.Shape<ApiV1WebhooksEventsResponse> = {
  object: s.defaulted(s.literal("list"), "list"),
  data: s.array(s.lazy(() => webhookEventDescriptorSchema)),
  hasMore: s.boolean(),
  nextCursor: s.optional(s.string()),
  total: s.optional(s.int()),
  meta: responseMetaInternalSchema,
  _keysMap: {
    hasMore: "has_more",
    nextCursor: "next_cursor",
  },
};

export const apiV1WebhooksEventsResponseInternalSchema: Schema<ApiV1WebhooksEventsResponse> =
  s.object<ApiV1WebhooksEventsResponse>(apiV1WebhooksEventsResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1WebhooksEventsResponseSchema: Schema<ApiV1WebhooksEventsResponse> = s.lazySchema(() =>
  s.object<ApiV1WebhooksEventsResponse>(
    {
      ...apiV1WebhooksEventsResponseProperties,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
