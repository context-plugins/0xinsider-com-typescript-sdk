import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { artifactDataInternalSchema, artifactDataSchema, type ArtifactData } from "./artifact-data.js";
import { nextActionSchema, type NextAction } from "./next-action.js";
import { statusDataSchema, type StatusData } from "./status-data.js";
import {
  whaleDatasetFiltersInternalSchema,
  whaleDatasetFiltersSchema,
  type WhaleDatasetFilters,
} from "./whale-dataset-filters.js";

export type DataWhaleDatasetJob = {
  jobId: number;
  /**
   * queued: waiting for a worker. A running job reads queued again, with error saying why, when its
   * worker restarts for a deploy (the next worker claims it within seconds) or stops without
   * handing it back (requeued within a minute of its 30-minute lease lapsing); it starts again from
   * the beginning. running: the worker is streaming rows. reconcile_required: the upload finished
   * but the storage completion answer was lost; the reconciler reads the object back within a
   * minute, retries a failed readback an hour later, and moves the job to ready or failed, and
   * expires_at bounds the wait. ready: downloadable until expires_at. failed: terminal; error says
   * why; submit a new export. expired: the retention window passed; the file is retired, the
   * download route answers 410, submit a new export. cancel_requested: the owner cancelled a
   * running job (POST /api/v1/trader/{address}/export/cancel); the worker stops at its next safe
   * point and the job reads cancelled. cancelled: terminal; the owner cancelled the job and no file
   * was published; submit a new export. A job that has not reached ready by expires_at reads failed
   * with error 'export expired before completion'. failed, cancelled and expired rows stay readable
   * for 48 hours, then the job answers 404.
   */
  status: StatusData;
  /** @default "ndjson" */
  format?: "ndjson";
  totalTrades: number | null;
  processedTrades: number | null;
  fileSize: number | null;
  error: string | null;
  /** True when status never changes again (ready, failed, expired, cancelled). Stop polling. */
  terminal: boolean;
  /**
   * What to do next: poll the status route after poll_after_s, follow the download route, or submit
   * a new export. Published beside status so a status value added later does not strand a client.
   */
  nextAction: NextAction;
  /**
   * Seconds to wait before polling again. Absent when terminal. 5 while queued, running or
   * cancel_requested; 300 while reconcile_required, the cadence that state can change at.
   */
  pollAfterS?: number;
  createdAt: Date;
  /** When the worker last claimed the job; null while queued. */
  startedAt: Date | null;
  /**
   * When the file became downloadable. null before ready, and on jobs finalized before this field
   * existed.
   */
  readyAt: Date | null;
  failedAt: Date | null;
  /**
   * The retention window: 24 hours from submit. A ready file downloads until this instant; a job
   * that has not reached ready by it fails. A reused job (200 on submit) keeps its original window.
   */
  expiresAt: Date;
  /** When the job became expired; null until then. */
  expiredAt: Date | null;
  /** Snapshot selection clock, null until the artifact is written; not provider completeness. */
  dataAsOf: Date | null;
  /**
   * When the owner asked to cancel the job; null otherwise. Set on every cancelled job, including
   * one cancelled while queued. While status is cancel_requested this is the instant the worker was
   * asked to stop.
   */
  cancelRequestedAt: Date | null;
  /** When the job reached cancelled; null until then. */
  cancelledAt: Date | null;
  /**
   * Worker claims so far. A claim handed back when its worker restarts for a deploy is not counted,
   * so attempt steps back by one when the job reads queued again for that reason.
   */
  attempt: number;
  /** The job fails when attempt reaches this. */
  maxAttempts: number;
  /**
   * Present only while status is ready: the stored object's identity, so a client can check the
   * download it receives.
   */
  artifact?: ArtifactData;
  /**
   * Normalized immutable request; [from, to), maximum 31 days; min_size rounded to cents like
   * durable replay.
   */
  filters: WhaleDatasetFilters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dataWhaleDatasetJobProperties: s.Shape<DataWhaleDatasetJob> = {
  jobId: s.int(),
  status: statusDataSchema,
  format: s.defaulted(s.literal("ndjson"), "ndjson"),
  totalTrades: s.nullable(s.int()),
  processedTrades: s.nullable(s.int()),
  fileSize: s.nullable(s.int()),
  error: s.nullable(s.string()),
  terminal: s.boolean(),
  nextAction: nextActionSchema,
  pollAfterS: s.optional(s.int()),
  createdAt: s.dateTime(),
  startedAt: s.nullable(s.dateTime()),
  readyAt: s.nullable(s.dateTime()),
  failedAt: s.nullable(s.dateTime()),
  expiresAt: s.dateTime(),
  expiredAt: s.nullable(s.dateTime()),
  dataAsOf: s.nullable(s.dateTime()),
  cancelRequestedAt: s.nullable(s.dateTime()),
  cancelledAt: s.nullable(s.dateTime()),
  attempt: s.int(),
  maxAttempts: s.int(),
  artifact: s.optional(s.lazy(() => artifactDataInternalSchema)),
  filters: whaleDatasetFiltersInternalSchema,
  _keysMap: {
    jobId: "job_id",
    totalTrades: "total_trades",
    processedTrades: "processed_trades",
    fileSize: "file_size",
    nextAction: "next_action",
    pollAfterS: "poll_after_s",
    createdAt: "created_at",
    startedAt: "started_at",
    readyAt: "ready_at",
    failedAt: "failed_at",
    expiresAt: "expires_at",
    expiredAt: "expired_at",
    dataAsOf: "data_as_of",
    cancelRequestedAt: "cancel_requested_at",
    cancelledAt: "cancelled_at",
    maxAttempts: "max_attempts",
  },
};

export const dataWhaleDatasetJobInternalSchema: Schema<DataWhaleDatasetJob> = s.object<DataWhaleDatasetJob>(
  dataWhaleDatasetJobProperties,
  { additionalProperties: s.json() },
);

export const dataWhaleDatasetJobSchema: Schema<DataWhaleDatasetJob> = s.lazySchema(() =>
  s.object<DataWhaleDatasetJob>(
    {
      ...dataWhaleDatasetJobProperties,
      artifact: s.optional(s.lazy(() => artifactDataSchema)),
      filters: whaleDatasetFiltersSchema,
    },
    { additionalProperties: s.json() },
  ),
);
