import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RateLimit = {
  used: number;
  /**
   * The per-minute window's limit for the caller's plan: 100 requests on Pro, 200 on Max. The same
   * number RateLimit-Limit reports on a counted request.
   */
  limit: number;
  remaining: number;
  resetAt: number;
  windowSeconds: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rateLimitSchema: Schema<RateLimit> = s.object<RateLimit>(
  {
    used: s.int(),
    limit: s.int(),
    remaining: s.int(),
    resetAt: s.int(),
    windowSeconds: s.int(),
    _keysMap: {
      resetAt: "reset_at",
      windowSeconds: "window_seconds",
    },
  },
  { additionalProperties: s.json() },
);
