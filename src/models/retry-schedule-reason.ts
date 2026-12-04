import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Why next_attempt_at was scheduled: receiver_retry_after for an accepted Retry-After on a 408,
 * 429, or 5xx response; transient_failure for a network or ordinary transient retry;
 * permanent_or_auth_failure for another non-2xx response; manual_redelivery or
 * configuration_changed for those queue actions. null while an attempt is in flight or once the
 * delivery is terminal.
 */
export const RetryScheduleReason = {
  ReceiverRetryAfter: "receiver_retry_after",
  TransientFailure: "transient_failure",
  PermanentOrAuthFailure: "permanent_or_auth_failure",
  ManualRedelivery: "manual_redelivery",
  ConfigurationChanged: "configuration_changed",
} as const;
export type RetryScheduleReason =
  | (typeof RetryScheduleReason)[keyof typeof RetryScheduleReason]
  | (string & {});

export const retryScheduleReasonSchema: EnumSchema<RetryScheduleReason> =
  s.enumOf<RetryScheduleReason>(RetryScheduleReason);
