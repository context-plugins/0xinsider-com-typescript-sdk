import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import {
  webhookVerificationAttemptInternalSchema,
  webhookVerificationAttemptSchema,
  type WebhookVerificationAttempt,
} from "./webhook-verification-attempt.js";

export type ApiV1WebhooksVerificationAttemptsResponse = {
  /** @default "webhook_verification_attempt" */
  object?: "webhook_verification_attempt";
  data: WebhookVerificationAttempt;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1WebhooksVerificationAttemptsResponseProperties: s.Shape<ApiV1WebhooksVerificationAttemptsResponse> =
  {
    object: s.defaulted(s.literal("webhook_verification_attempt"), "webhook_verification_attempt"),
    data: webhookVerificationAttemptInternalSchema,
    meta: responseMetaInternalSchema,
  };

export const apiV1WebhooksVerificationAttemptsResponseInternalSchema: Schema<ApiV1WebhooksVerificationAttemptsResponse> =
  s.object<ApiV1WebhooksVerificationAttemptsResponse>(apiV1WebhooksVerificationAttemptsResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1WebhooksVerificationAttemptsResponseSchema: Schema<ApiV1WebhooksVerificationAttemptsResponse> =
  s.lazySchema(() =>
    s.object<ApiV1WebhooksVerificationAttemptsResponse>(
      {
        ...apiV1WebhooksVerificationAttemptsResponseProperties,
        data: webhookVerificationAttemptSchema,
        meta: responseMetaSchema,
      },
      { additionalProperties: s.json() },
    ),
  );
