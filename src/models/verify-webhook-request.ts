import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VerifyWebhookRequest = {
  /**
   * The one-time token returned on create or on a url change. It is necessary but not sufficient:
   * the destination must also answer the signed webhook.verification challenge with a 2xx.
   */
  verificationToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifyWebhookRequestSchema: Schema<VerifyWebhookRequest> = s.object<VerifyWebhookRequest>(
  {
    verificationToken: s.string(),
    _keysMap: {
      verificationToken: "verification_token",
    },
  },
  { additionalProperties: s.json() },
);
