import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { retryScheduleReasonSchema, type RetryScheduleReason } from "./retry-schedule-reason.js";
import { webhookEventTypeSchema, type WebhookEventType } from "./webhook-event-type.js";

/**
 * Owner-scoped view of one webhook delivery attempt. Deliberately omits the request body and the
 * endpoint signing secret: a delivery log never re-exposes the payload or any secret material.
 */
export type WebhookDelivery = {
  id: number;
  /** @default "webhook_delivery" */
  object?: "webhook_delivery";
  /** Stable event id for this delivery; identical across retries of the same logical event. */
  eventId: string;
  eventType: WebhookEventType;
  /** Delivery lifecycle state (e.g. pending, delivered, dead_letter). */
  status: string;
  /** Number of delivery attempts made so far. */
  attemptCount: number;
  /**
   * HTTP status code of the most recent delivery attempt. Omitted until a response (or transport
   * error) has been recorded.
   */
  lastResponseStatus?: number;
  /**
   * Short description of the most recent delivery failure. Omitted when the last attempt succeeded
   * or none has failed.
   */
  lastError?: string;
  /** When the delivery was first accepted by the destination. Omitted until a delivery succeeds. */
  deliveredAt?: Date;
  /**
   * When the next delivery attempt is due, for a delivery whose status is pending or retry. null
   * while an attempt is in flight (processing) and once the delivery is terminal (delivered or
   * dead_letter).
   */
  nextAttemptAt: Date | null;
  /**
   * Why next_attempt_at was scheduled: receiver_retry_after for an accepted Retry-After on a 408,
   * 429, or 5xx response; transient_failure for a network or ordinary transient retry;
   * permanent_or_auth_failure for another non-2xx response; manual_redelivery or
   * configuration_changed for those queue actions. null while an attempt is in flight or once the
   * delivery is terminal.
   */
  retryScheduleReason: RetryScheduleReason | null;
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookDeliverySchema: Schema<WebhookDelivery> = s.object<WebhookDelivery>(
  {
    id: s.int(),
    object: s.defaulted(s.literal("webhook_delivery"), "webhook_delivery"),
    eventId: s.string(),
    eventType: webhookEventTypeSchema,
    status: s.string(),
    attemptCount: s.int(),
    lastResponseStatus: s.optional(s.int()),
    lastError: s.optional(s.string()),
    deliveredAt: s.optional(s.dateTime()),
    nextAttemptAt: s.nullable(s.dateTime()),
    retryScheduleReason: s.nullable(s.lazy(() => retryScheduleReasonSchema)),
    createdAt: s.dateTime(),
    _keysMap: {
      eventId: "event_id",
      eventType: "event_type",
      attemptCount: "attempt_count",
      lastResponseStatus: "last_response_status",
      lastError: "last_error",
      deliveredAt: "delivered_at",
      nextAttemptAt: "next_attempt_at",
      retryScheduleReason: "retry_schedule_reason",
      createdAt: "created_at",
    },
  },
  { additionalProperties: s.json() },
);
