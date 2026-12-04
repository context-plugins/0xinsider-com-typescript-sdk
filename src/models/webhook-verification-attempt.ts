import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  outcome0XinsiderComWebhooksApiSchema,
  type Outcome0XinsiderComWebhooksApi,
} from "./outcome0-xinsider-com-webhooks-api.js";
import {
  state0XinsiderComWebhooksApiSchema,
  type State0XinsiderComWebhooksApi,
} from "./state0-xinsider-com-webhooks-api.js";

export type WebhookVerificationAttempt = {
  id: string;
  /** @default "webhook_verification_attempt" */
  object?: "webhook_verification_attempt";
  webhookId: number;
  /**
   * queued/running are pending consent. verified means the same endpoint revision answered 2xx and
   * activated atomically. failed/cancelled/expired are terminal and do not restart on polling or
   * replay.
   */
  state: State0XinsiderComWebhooksApi;
  /**
   * Sanitized last observation. Null before an observation; queued retries may retain their
   * previous failure outcome.
   */
  outcome: Outcome0XinsiderComWebhooksApi | null;
  attemptCount: number;
  /** @default 4 */
  maxAttempts?: 4;
  /**
   * Earlier of the verification-token deadline and 15 minutes after admission. Activation is
   * forbidden at or after this instant.
   */
  expiresAt: Date;
  /** Scheduled retry/admission time while queued; null while running or terminal. */
  nextAttemptAt: Date | null;
  /**
   * Actual receiver HTTP status, when one arrived. No receiver response body or resolved address is
   * returned.
   */
  lastResponseStatus: number | null;
  startedAt: Date | null;
  completedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  /**
   * Relative authorized API path for this attempt. Uses the same bearer credential as admission.
   */
  statusUrl: string;
};

const webhookVerificationAttemptProperties: s.Shape<WebhookVerificationAttempt> = {
  id: s.string(),
  object: s.defaulted(s.literal("webhook_verification_attempt"), "webhook_verification_attempt"),
  webhookId: s.int(),
  state: state0XinsiderComWebhooksApiSchema,
  outcome: s.nullable(s.lazy(() => outcome0XinsiderComWebhooksApiSchema)),
  attemptCount: s.int(),
  maxAttempts: s.defaulted(s.literal(4), 4),
  expiresAt: s.dateTime(),
  nextAttemptAt: s.nullable(s.dateTime()),
  lastResponseStatus: s.nullable(s.int()),
  startedAt: s.nullable(s.dateTime()),
  completedAt: s.nullable(s.dateTime()),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  statusUrl: s.string(),
  _keysMap: {
    webhookId: "webhook_id",
    attemptCount: "attempt_count",
    maxAttempts: "max_attempts",
    expiresAt: "expires_at",
    nextAttemptAt: "next_attempt_at",
    lastResponseStatus: "last_response_status",
    startedAt: "started_at",
    completedAt: "completed_at",
    createdAt: "created_at",
    updatedAt: "updated_at",
    statusUrl: "status_url",
  },
};

export const webhookVerificationAttemptInternalSchema: Schema<WebhookVerificationAttempt> =
  s.object<WebhookVerificationAttempt>(webhookVerificationAttemptProperties);

export const webhookVerificationAttemptSchema: Schema<WebhookVerificationAttempt> = s.lazySchema(() =>
  s.object<WebhookVerificationAttempt>({
    ...webhookVerificationAttemptProperties,
    attemptCount: s.int().check(s.gte(0), s.lte(4)),
    lastResponseStatus: s.nullable(s.int().check(s.gte(100), s.lte(599))),
  }),
);
