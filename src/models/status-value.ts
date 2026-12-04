import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusValue = {
  Queued: "queued",
  Running: "running",
  Ready: "ready",
  Failed: "failed",
  ReconcileRequired: "reconcile_required",
  Expired: "expired",
  CancelRequested: "cancel_requested",
  Cancelled: "cancelled",
} as const;
export type StatusValue = (typeof StatusValue)[keyof typeof StatusValue] | (string & {});

export const statusValueSchema: EnumSchema<StatusValue> = s.enumOf<StatusValue>(StatusValue);
