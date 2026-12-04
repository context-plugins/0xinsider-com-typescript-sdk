import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  largeTradeSubscriptionFiltersInternalSchema,
  largeTradeSubscriptionFiltersSchema,
  type LargeTradeSubscriptionFilters,
} from "./large-trade-subscription-filters.js";
import { webhookEventTypeSchema, type WebhookEventType } from "./webhook-event-type.js";

export type CreateWebhookRequest = {
  name: string;
  /**
   * Public HTTPS callback URL on the default port 443. Local, private, and internal targets are
   * rejected, as is any explicit port other than 443 and any URL carrying credentials. Each user's
   * URLs are unique after normalizing HTTPS scheme/host case, trailing DNS dots and port 443;
   * path/query case is preserved. Pending verification and PATCH-disabled endpoints still reserve
   * their stored URL. The destination must answer the signed webhook.verification challenge with a
   * 2xx before POST /api/v1/webhooks/{id}/verify can activate the endpoint.
   */
  url: string;
  eventTypes: WebhookEventType[];
  /**
   * All present fields narrow large_trade_inserted_v2 delivery. Grade is observed at publication;
   * ungraded trades do not match min_grade. An empty object matches every large trade.
   */
  tradeFilters?: LargeTradeSubscriptionFilters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createWebhookRequestProperties: s.Shape<CreateWebhookRequest> = {
  name: s.string(),
  url: s.string(),
  eventTypes: s.array(s.lazy(() => webhookEventTypeSchema)),
  tradeFilters: s.optional(s.lazy(() => largeTradeSubscriptionFiltersInternalSchema)),
  _keysMap: {
    eventTypes: "event_types",
    tradeFilters: "trade_filters",
  },
};

export const createWebhookRequestInternalSchema: Schema<CreateWebhookRequest> =
  s.object<CreateWebhookRequest>(createWebhookRequestProperties, { additionalProperties: s.json() });

export const createWebhookRequestSchema: Schema<CreateWebhookRequest> = s.lazySchema(() =>
  s.object<CreateWebhookRequest>(
    {
      ...createWebhookRequestProperties,
      name: s.string().check(s.maxLength(100)),
      url: s.string().check(s.url()),
      eventTypes: s.array(s.lazy(() => webhookEventTypeSchema)).check(s.minLength(1)),
      tradeFilters: s.optional(s.lazy(() => largeTradeSubscriptionFiltersSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
