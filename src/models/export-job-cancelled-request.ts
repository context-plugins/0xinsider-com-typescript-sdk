import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportJobCancelledDataSchema, type ExportJobCancelledData } from "./export-job-cancelled-data.js";

export type ExportJobCancelledRequest = {
  /** Stable event id, identical across retries of the same logical event. */
  id: string;
  /** @default "export_job_cancelled" */
  type?: "export_job_cancelled";
  /**
   * When the producer recorded the event; for a trade event, the fill time. Retries resend the same
   * body, so it is not the time of the attempt.
   */
  createdAt: Date;
  /** `export_job_cancelled` data: the owner's export stopped because its owner cancelled it. */
  data: ExportJobCancelledData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportJobCancelledRequestSchema: Schema<ExportJobCancelledRequest> =
  s.object<ExportJobCancelledRequest>(
    {
      id: s.string(),
      type: s.defaulted(s.literal("export_job_cancelled"), "export_job_cancelled"),
      createdAt: s.dateTime(),
      data: exportJobCancelledDataSchema,
      _keysMap: {
        createdAt: "created_at",
      },
    },
    { additionalProperties: s.json() },
  );
