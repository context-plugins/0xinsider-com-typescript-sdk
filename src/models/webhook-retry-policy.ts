import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WebhookRetryPolicy = {
  /** @default 8 */
  maxAttempts?: 8;
  /** @default "dead_letter" */
  terminalStatus?: "dead_letter";
  /**
   * Total wait from a delivery's first failed attempt to its last retry: 60, 120, 240, 480, 960,
   * 1920 and 3600 seconds. A delivery still failing after that is dead_letter.
   *
   * @default 7380
   */
  retryHorizonSeconds?: 7380;
  /**
   * Consecutive failed attempts, across all of this endpoint's deliveries, after which the endpoint
   * is disabled and its queued deliveries are dead-lettered. Any successful attempt resets the
   * count.
   *
   * @default 8
   */
  disableAfterConsecutiveFailures?: 8;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookRetryPolicySchema: Schema<WebhookRetryPolicy> = s.object<WebhookRetryPolicy>(
  {
    maxAttempts: s.defaulted(s.literal(8), 8),
    terminalStatus: s.defaulted(s.literal("dead_letter"), "dead_letter"),
    retryHorizonSeconds: s.defaulted(s.literal(7380), 7380),
    disableAfterConsecutiveFailures: s.defaulted(s.literal(8), 8),
    _keysMap: {
      maxAttempts: "max_attempts",
      terminalStatus: "terminal_status",
      retryHorizonSeconds: "retry_horizon_seconds",
      disableAfterConsecutiveFailures: "disable_after_consecutive_failures",
    },
  },
  { additionalProperties: s.json() },
);
