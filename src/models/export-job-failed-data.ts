import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** `export_job_failed` data: the owner's asynchronous export reached a terminal failure. */
export type ExportJobFailedData = {
  jobId: number;
  /** @default "failed" */
  status?: "failed";
  format: string;
  /** @default "resubmit" */
  nextAction?: "resubmit";
  failureReason: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportJobFailedDataSchema: Schema<ExportJobFailedData> = s.object<ExportJobFailedData>(
  {
    jobId: s.int(),
    status: s.defaulted(s.literal("failed"), "failed"),
    format: s.string(),
    nextAction: s.defaulted(s.literal("resubmit"), "resubmit"),
    failureReason: s.string(),
    _keysMap: {
      jobId: "job_id",
      nextAction: "next_action",
      failureReason: "failure_reason",
    },
  },
  { additionalProperties: s.json() },
);
