import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Sanitized last observation. Null before an observation; queued retries may retain their previous
 * failure outcome.
 */
export const Outcome0XinsiderComWebhooksApi = {
  Verified: "verified",
  TargetRejected: "target_rejected",
  ChallengeTimeout: "challenge_timeout",
  TransportFailed: "transport_failed",
  ReceiverRejected: "receiver_rejected",
  TokenExpired: "token_expired",
  EndpointChanged: "endpoint_changed",
  OwnerRevoked: "owner_revoked",
  AttemptsExhausted: "attempts_exhausted",
  InternalError: "internal_error",
} as const;
export type Outcome0XinsiderComWebhooksApi =
  | (typeof Outcome0XinsiderComWebhooksApi)[keyof typeof Outcome0XinsiderComWebhooksApi]
  | (string & {});

export const outcome0XinsiderComWebhooksApiSchema: EnumSchema<Outcome0XinsiderComWebhooksApi> =
  s.enumOf<Outcome0XinsiderComWebhooksApi>(Outcome0XinsiderComWebhooksApi);
