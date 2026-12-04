import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusBackgroundJobsSchema, type StatusBackgroundJobs } from "./status-background-jobs.js";

/**
 * Public-safe aggregate status for expected background job successful-completion heartbeats. Does
 * not expose Redis keys, job names, raw errors, provider payloads, wallet addresses, or condition
 * IDs.
 */
export type BackgroundJobs = {
  status: StatusBackgroundJobs;
  checked: boolean;
  total: number;
  healthy: number;
  stale: number;
  missing: number;
  invalid: number;
  unconfigured: number;
  /**
   * Heavy-periodic jobs that are stale/missing/invalid while the heavy executor is disabled
   * (heavy_pipeline_control.executor_mode != 'active'), so this binary does not dispatch them.
   * Observable but expected; they never drive status to 'down' (paused > 0 yields 'degraded').
   */
  paused: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const backgroundJobsProperties: s.Shape<BackgroundJobs> = {
  status: statusBackgroundJobsSchema,
  checked: s.boolean(),
  total: s.int(),
  healthy: s.int(),
  stale: s.int(),
  missing: s.int(),
  invalid: s.int(),
  unconfigured: s.int(),
  paused: s.int(),
};

export const backgroundJobsInternalSchema: Schema<BackgroundJobs> = s.object<BackgroundJobs>(
  backgroundJobsProperties,
  { additionalProperties: s.json() },
);

export const backgroundJobsSchema: Schema<BackgroundJobs> = s.lazySchema(() =>
  s.object<BackgroundJobs>(
    {
      ...backgroundJobsProperties,
      total: s.int().check(s.gte(0)),
      healthy: s.int().check(s.gte(0)),
      stale: s.int().check(s.gte(0)),
      missing: s.int().check(s.gte(0)),
      invalid: s.int().check(s.gte(0)),
      unconfigured: s.int().check(s.gte(0)),
      paused: s.int().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
