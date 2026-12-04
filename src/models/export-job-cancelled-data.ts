import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** `export_job_cancelled` data: the owner's export stopped because its owner cancelled it. */
export type ExportJobCancelledData = {
  jobId: number;
  /** @default "cancelled" */
  status?: "cancelled";
  format: string;
  /** @default "resubmit" */
  nextAction?: "resubmit";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportJobCancelledDataSchema: Schema<ExportJobCancelledData> = s.object<ExportJobCancelledData>(
  {
    jobId: s.int(),
    status: s.defaulted(s.literal("cancelled"), "cancelled"),
    format: s.string(),
    nextAction: s.defaulted(s.literal("resubmit"), "resubmit"),
    _keysMap: {
      jobId: "job_id",
      nextAction: "next_action",
    },
  },
  { additionalProperties: s.json() },
);
