import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * idle when no staged rotation exists, pending after prepare, and overlap after activate while both
 * signing secrets are accepted.
 */
export const StatusWebhookSecretRotation = {
  Idle: "idle",
  Pending: "pending",
  Overlap: "overlap",
} as const;
export type StatusWebhookSecretRotation =
  | (typeof StatusWebhookSecretRotation)[keyof typeof StatusWebhookSecretRotation]
  | (string & {});

export const statusWebhookSecretRotationSchema: EnumSchema<StatusWebhookSecretRotation> =
  s.enumOf<StatusWebhookSecretRotation>(StatusWebhookSecretRotation);
