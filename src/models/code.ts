import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * FROZEN: an existing value never changes meaning. request_timeout (408, #16146) was added the way
 * insufficient_scope was: the handler did not answer inside the server's 30-second timeout.
 * Retry-After and retry_at ride on it only for a safe method (GET, HEAD); a timed-out mutation may
 * have completed, so check its state and reuse its Idempotency-Key.
 */
export const Code = {
  BadRequest: "bad_request",
  InvalidApiKey: "invalid_api_key",
  SubscriptionRequired: "subscription_required",
  Forbidden: "forbidden",
  InsufficientScope: "insufficient_scope",
  NotFound: "not_found",
  AccountLocked: "account_locked",
  RateLimited: "rate_limited",
  RateLimitUnavailable: "rate_limit_unavailable",
  InternalError: "internal_error",
  RequestTimeout: "request_timeout",
  EndpointRetired: "endpoint_retired",
} as const;
export type Code = (typeof Code)[keyof typeof Code] | (string & {});

export const codeSchema: EnumSchema<Code> = s.enumOf<Code>(Code);
