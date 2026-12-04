import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchRateLimitMetaSchema, type BatchRateLimitMeta } from "./batch-rate-limit-meta.js";

export type BatchResponseMeta = {
  /**
   * Unique request ID (req_ prefix). The same value as the X-Request-Id response header, the
   * request's usage accounting row and its log lines.
   */
  requestId: string;
  cached: boolean;
  totalItems: number;
  successfulItems: number;
  failedItems: number;
  /** Number of batch item units reserved before execution. */
  requestCost: number;
  rateLimit: BatchRateLimitMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchResponseMetaSchema: Schema<BatchResponseMeta> = s.object<BatchResponseMeta>(
  {
    requestId: s.string(),
    cached: s.boolean(),
    totalItems: s.int(),
    successfulItems: s.int(),
    failedItems: s.int(),
    requestCost: s.int(),
    rateLimit: batchRateLimitMetaSchema,
    _keysMap: {
      requestId: "request_id",
      totalItems: "total_items",
      successfulItems: "successful_items",
      failedItems: "failed_items",
      requestCost: "request_cost",
      rateLimit: "rate_limit",
    },
  },
  { additionalProperties: s.json() },
);
