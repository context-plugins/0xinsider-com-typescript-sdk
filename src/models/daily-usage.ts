import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * UTC-day usage count. Current V1 has no daily hard cap, so limit and remaining are null rather
 * than synthesized.
 */
export type DailyUsage = {
  used: number;
  limit: number | null;
  remaining: number | null;
  resetAt: number;
  windowSeconds: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dailyUsageSchema: Schema<DailyUsage> = s.object<DailyUsage>(
  {
    used: s.int(),
    limit: s.nullable(s.int()),
    remaining: s.nullable(s.int()),
    resetAt: s.int(),
    windowSeconds: s.int(),
    _keysMap: {
      resetAt: "reset_at",
      windowSeconds: "window_seconds",
    },
  },
  { additionalProperties: s.json() },
);
