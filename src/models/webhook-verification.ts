import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WebhookVerification = {
  /**
   * One-time verification token returned only on create or URL change. Pass it to POST
   * /api/v1/webhooks/{id}/verify, which activates the endpoint only when the destination also
   * answers the signed webhook.verification challenge with a 2xx.
   */
  token: string;
  expiresAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookVerificationSchema: Schema<WebhookVerification> = s.object<WebhookVerification>(
  {
    token: s.string(),
    expiresAt: s.dateTime(),
    _keysMap: {
      expiresAt: "expires_at",
    },
  },
  { additionalProperties: s.json() },
);
