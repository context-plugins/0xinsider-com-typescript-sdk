import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** `export_job_expired` data: the owner's ready export passed retention. */
export type ExportJobExpiredData = {
  jobId: number;
  /** @default "expired" */
  status?: "expired";
  format: string;
  /** @default "resubmit" */
  nextAction?: "resubmit";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportJobExpiredDataSchema: Schema<ExportJobExpiredData> = s.object<ExportJobExpiredData>(
  {
    jobId: s.int(),
    status: s.defaulted(s.literal("expired"), "expired"),
    format: s.string(),
    nextAction: s.defaulted(s.literal("resubmit"), "resubmit"),
    _keysMap: {
      jobId: "job_id",
      nextAction: "next_action",
    },
  },
  { additionalProperties: s.json() },
);
