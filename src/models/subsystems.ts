import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  backgroundJobsInternalSchema,
  backgroundJobsSchema,
  type BackgroundJobs,
} from "./background-jobs.js";

export type Subsystems = {
  /**
   * Whether the webhook outbox schema validated on this probe. false lowers status to degraded.
   * true during a maintenance window, when nothing is probed.
   */
  webhookCompatibility: boolean;
  /**
   * Public-safe aggregate status for expected background job successful-completion heartbeats. Does
   * not expose Redis keys, job names, raw errors, provider payloads, wallet addresses, or condition
   * IDs.
   */
  backgroundJobs: BackgroundJobs;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const subsystemsProperties: s.Shape<Subsystems> = {
  webhookCompatibility: s.boolean(),
  backgroundJobs: backgroundJobsInternalSchema,
  _keysMap: {
    webhookCompatibility: "webhook_compatibility",
    backgroundJobs: "background_jobs",
  },
};

export const subsystemsInternalSchema: Schema<Subsystems> = s.object<Subsystems>(subsystemsProperties, {
  additionalProperties: s.json(),
});

export const subsystemsSchema: Schema<Subsystems> = s.lazySchema(() =>
  s.object<Subsystems>(
    {
      ...subsystemsProperties,
      backgroundJobs: backgroundJobsSchema,
    },
    { additionalProperties: s.json() },
  ),
);
