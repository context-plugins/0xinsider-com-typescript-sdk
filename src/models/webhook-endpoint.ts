import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  largeTradeSubscriptionFiltersInternalSchema,
  largeTradeSubscriptionFiltersSchema,
  type LargeTradeSubscriptionFilters,
} from "./large-trade-subscription-filters.js";
import { webhookEventTypeSchema, type WebhookEventType } from "./webhook-event-type.js";
import { webhookRetryPolicySchema, type WebhookRetryPolicy } from "./webhook-retry-policy.js";
import { webhookSecretRotationSchema, type WebhookSecretRotation } from "./webhook-secret-rotation.js";
import { webhookStatusSchema, type WebhookStatus } from "./webhook-status.js";
import { webhookVerificationSchema, type WebhookVerification } from "./webhook-verification.js";

export type WebhookEndpoint = {
  id: number;
  /** @default "webhook" */
  object?: "webhook";
  name: string;
  url: string;
  eventTypes: WebhookEventType[];
  /**
   * All present fields narrow large_trade_inserted_v2 delivery. Grade is observed at publication;
   * ungraded trades do not match min_grade. An empty object matches every large trade.
   */
  tradeFilters: LargeTradeSubscriptionFilters;
  status: WebhookStatus;
  verifiedAt: Date | null;
  verificationTokenExpiresAt: Date;
  failureCount: number;
  createdAt: Date;
  updatedAt: Date;
  retryPolicy: WebhookRetryPolicy;
  secretRotation: WebhookSecretRotation;
  /**
   * Returned only on create, immediate rotate-secret, staged rotate-secret/prepare, or staged
   * rotate-secret/activate. Never returned by list, get, update, delete, verify, or retire.
   */
  signingSecret?: string;
  verification?: WebhookVerification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const webhookEndpointProperties: s.Shape<WebhookEndpoint> = {
  id: s.int(),
  object: s.defaulted(s.literal("webhook"), "webhook"),
  name: s.string(),
  url: s.string(),
  eventTypes: s.array(s.lazy(() => webhookEventTypeSchema)),
  tradeFilters: largeTradeSubscriptionFiltersInternalSchema,
  status: webhookStatusSchema,
  verifiedAt: s.nullable(s.dateTime()),
  verificationTokenExpiresAt: s.dateTime(),
  failureCount: s.int(),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  retryPolicy: webhookRetryPolicySchema,
  secretRotation: webhookSecretRotationSchema,
  signingSecret: s.optional(s.string()),
  verification: s.optional(s.lazy(() => webhookVerificationSchema)),
  _keysMap: {
    eventTypes: "event_types",
    tradeFilters: "trade_filters",
    verifiedAt: "verified_at",
    verificationTokenExpiresAt: "verification_token_expires_at",
    failureCount: "failure_count",
    createdAt: "created_at",
    updatedAt: "updated_at",
    retryPolicy: "retry_policy",
    secretRotation: "secret_rotation",
    signingSecret: "signing_secret",
  },
};

export const webhookEndpointInternalSchema: Schema<WebhookEndpoint> = s.object<WebhookEndpoint>(
  webhookEndpointProperties,
  { additionalProperties: s.json() },
);

export const webhookEndpointSchema: Schema<WebhookEndpoint> = s.lazySchema(() =>
  s.object<WebhookEndpoint>(
    {
      ...webhookEndpointProperties,
      url: s.string().check(s.url()),
      tradeFilters: largeTradeSubscriptionFiltersSchema,
    },
    { additionalProperties: s.json() },
  ),
);
