import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusWebhookSecretRotationSchema,
  type StatusWebhookSecretRotation,
} from "./status-webhook-secret-rotation.js";

export type WebhookSecretRotation = {
  /**
   * idle when no staged rotation exists, pending after prepare, and overlap after activate while
   * both signing secrets are accepted.
   */
  status: StatusWebhookSecretRotation;
  /**
   * When the previous signing secret stops being emitted and accepted. null outside the overlap
   * phase.
   */
  overlapExpiresAt: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookSecretRotationSchema: Schema<WebhookSecretRotation> = s.object<WebhookSecretRotation>(
  {
    status: statusWebhookSecretRotationSchema,
    overlapExpiresAt: s.nullable(s.dateTime()),
    _keysMap: {
      overlapExpiresAt: "overlap_expires_at",
    },
  },
  { additionalProperties: s.json() },
);
