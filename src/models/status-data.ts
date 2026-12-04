import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * queued: waiting for a worker. A running job reads queued again, with error saying why, when its
 * worker restarts for a deploy (the next worker claims it within seconds) or stops without handing
 * it back (requeued within a minute of its 30-minute lease lapsing); it starts again from the
 * beginning. running: the worker is streaming rows. reconcile_required: the upload finished but the
 * storage completion answer was lost; the reconciler reads the object back within a minute, retries
 * a failed readback an hour later, and moves the job to ready or failed, and expires_at bounds the
 * wait. ready: downloadable until expires_at. failed: terminal; error says why; submit a new
 * export. expired: the retention window passed; the file is retired, the download route answers
 * 410, submit a new export. cancel_requested: the owner cancelled a running job (POST
 * /api/v1/trader/{address}/export/cancel); the worker stops at its next safe point and the job
 * reads cancelled. cancelled: terminal; the owner cancelled the job and no file was published;
 * submit a new export. A job that has not reached ready by expires_at reads failed with error
 * 'export expired before completion'. failed, cancelled and expired rows stay readable for 48
 * hours, then the job answers 404.
 */
export const StatusData = {
  Queued: "queued",
  Running: "running",
  Ready: "ready",
  Failed: "failed",
  ReconcileRequired: "reconcile_required",
  Expired: "expired",
  CancelRequested: "cancel_requested",
  Cancelled: "cancelled",
} as const;
export type StatusData = (typeof StatusData)[keyof typeof StatusData] | (string & {});

export const statusDataSchema: EnumSchema<StatusData> = s.enumOf<StatusData>(StatusData);
