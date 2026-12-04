import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportJobReadyDataSchema, type ExportJobReadyData } from "./export-job-ready-data.js";

export type ExportJobReadyRequest = {
  /** Stable event id, identical across retries of the same logical event. */
  id: string;
  /** @default "export_job_ready" */
  type?: "export_job_ready";
  /**
   * When the producer recorded the event; for a trade event, the fill time. Retries resend the same
   * body, so it is not the time of the attempt.
   */
  createdAt: Date;
  /**
   * `export_job_ready` data: the owner's asynchronous export can be downloaded. Download
   * authorization stays on the status and download routes.
   */
  data: ExportJobReadyData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportJobReadyRequestSchema: Schema<ExportJobReadyRequest> = s.object<ExportJobReadyRequest>(
  {
    id: s.string(),
    type: s.defaulted(s.literal("export_job_ready"), "export_job_ready"),
    createdAt: s.dateTime(),
    data: exportJobReadyDataSchema,
    _keysMap: {
      createdAt: "created_at",
    },
  },
  { additionalProperties: s.json() },
);
