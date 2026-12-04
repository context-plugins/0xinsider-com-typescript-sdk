import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { v1AsyncSchema, type V1Async } from "./v1-async.js";

export type LargeExportPolicy = {
  /** @default "v1_async_export" */
  mode?: "v1_async_export";
  currentInternalRoute: string;
  /**
   * Programmatic API-key-gated export routes (submit/status/download/cancel) and supported formats
   * (json, ndjson, csv).
   */
  v1Async: V1Async;
  directStreaming: Record<string, unknown>;
  asyncJob: Record<string, unknown>;
  rateLimit: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const largeExportPolicySchema: Schema<LargeExportPolicy> = s.object<LargeExportPolicy>(
  {
    mode: s.defaulted(s.literal("v1_async_export"), "v1_async_export"),
    currentInternalRoute: s.string(),
    v1Async: v1AsyncSchema,
    directStreaming: s.record(s.string(), s.unknown()),
    asyncJob: s.record(s.string(), s.unknown()),
    rateLimit: s.record(s.string(), s.unknown()),
    _keysMap: {
      currentInternalRoute: "current_internal_route",
      v1Async: "v1_async",
      directStreaming: "direct_streaming",
      asyncJob: "async_job",
      rateLimit: "rate_limit",
    },
  },
  { additionalProperties: s.json() },
);
