import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportJobFailedDataSchema, type ExportJobFailedData } from "./export-job-failed-data.js";

export type ExportJobFailedRequest = {
  /** Stable event id, identical across retries of the same logical event. */
  id: string;
  /** @default "export_job_failed" */
  type?: "export_job_failed";
  /**
   * When the producer recorded the event; for a trade event, the fill time. Retries resend the same
   * body, so it is not the time of the attempt.
   */
  createdAt: Date;
  /** `export_job_failed` data: the owner's asynchronous export reached a terminal failure. */
  data: ExportJobFailedData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportJobFailedRequestSchema: Schema<ExportJobFailedRequest> = s.object<ExportJobFailedRequest>(
  {
    id: s.string(),
    type: s.defaulted(s.literal("export_job_failed"), "export_job_failed"),
    createdAt: s.dateTime(),
    data: exportJobFailedDataSchema,
    _keysMap: {
      createdAt: "created_at",
    },
  },
  { additionalProperties: s.json() },
);
