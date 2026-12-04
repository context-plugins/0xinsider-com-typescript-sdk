import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type CreateWebhookVerificationAttemptRequest = {
  /**
   * The original one-time token returned by webhook creation or a URL change. Sent only in the
   * request body and signed receiver challenge.
   */
  verificationToken: string;
};

const createWebhookVerificationAttemptRequestProperties: s.Shape<CreateWebhookVerificationAttemptRequest> = {
  verificationToken: s.string(),
  _keysMap: {
    verificationToken: "verification_token",
  },
};

export const createWebhookVerificationAttemptRequestInternalSchema: Schema<CreateWebhookVerificationAttemptRequest> =
  s.object<CreateWebhookVerificationAttemptRequest>(createWebhookVerificationAttemptRequestProperties);

export const createWebhookVerificationAttemptRequestSchema: Schema<CreateWebhookVerificationAttemptRequest> =
  s.lazySchema(() =>
    s.object<CreateWebhookVerificationAttemptRequest>({
      ...createWebhookVerificationAttemptRequestProperties,
      verificationToken: s.string().check(s.minLength(1), s.maxLength(255)),
    }),
  );
