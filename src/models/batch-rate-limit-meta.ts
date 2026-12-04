import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchRateLimitMeta = {
  /** @default "batch_items_per_minute" */
  basis?: "batch_items_per_minute";
  /**
   * The batch item budget per minute for the caller's plan: 2500 item units on Pro, 5000 on Max.
   * The same number X-Batch-RateLimit-Limit reports.
   */
  limit: number;
  remaining: number;
  /** Unix timestamp when the batch item window resets. */
  reset: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchRateLimitMetaSchema: Schema<BatchRateLimitMeta> = s.object<BatchRateLimitMeta>(
  {
    basis: s.defaulted(s.literal("batch_items_per_minute"), "batch_items_per_minute"),
    limit: s.int(),
    remaining: s.int(),
    reset: s.int(),
  },
  { additionalProperties: s.json() },
);
