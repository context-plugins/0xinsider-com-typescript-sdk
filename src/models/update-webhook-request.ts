import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  largeTradeSubscriptionFiltersInternalSchema,
  largeTradeSubscriptionFiltersSchema,
  type LargeTradeSubscriptionFilters,
} from "./large-trade-subscription-filters.js";
import { webhookEventTypeSchema, type WebhookEventType } from "./webhook-event-type.js";

export type UpdateWebhookRequest = {
  name?: string;
  /**
   * Replacement public HTTPS callback URL on the default port 443, validated and checked for
   * uniqueness exactly like the create url. HTTPS scheme/host case, trailing DNS dots and port 443
   * normalize; path/query case is preserved. Changing it resets status to pending_verification and
   * returns a new verification token; the new destination must pass the verification challenge
   * before deliveries resume.
   */
  url?: string;
  eventTypes?: WebhookEventType[];
  /**
   * All present fields narrow large_trade_inserted_v2 delivery. Grade is observed at publication;
   * ungraded trades do not match min_grade. An empty object matches every large trade.
   */
  tradeFilters?: LargeTradeSubscriptionFilters;
  enabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const updateWebhookRequestProperties: s.Shape<UpdateWebhookRequest> = {
  name: s.optional(s.string()),
  url: s.optional(s.string()),
  eventTypes: s.optional(s.array(s.lazy(() => webhookEventTypeSchema))),
  tradeFilters: s.optional(s.lazy(() => largeTradeSubscriptionFiltersInternalSchema)),
  enabled: s.optional(s.boolean()),
  _keysMap: {
    eventTypes: "event_types",
    tradeFilters: "trade_filters",
  },
};

export const updateWebhookRequestInternalSchema: Schema<UpdateWebhookRequest> =
  s.object<UpdateWebhookRequest>(updateWebhookRequestProperties, { additionalProperties: s.json() });

export const updateWebhookRequestSchema: Schema<UpdateWebhookRequest> = s.lazySchema(() =>
  s.object<UpdateWebhookRequest>(
    {
      ...updateWebhookRequestProperties,
      name: s.optional(s.string().check(s.maxLength(100))),
      url: s.optional(s.string().check(s.url())),
      eventTypes: s.optional(s.array(s.lazy(() => webhookEventTypeSchema)).check(s.minLength(1))),
      tradeFilters: s.optional(s.lazy(() => largeTradeSubscriptionFiltersSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
