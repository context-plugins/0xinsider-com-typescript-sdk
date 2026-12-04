import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportJobExpiredDataSchema, type ExportJobExpiredData } from "./export-job-expired-data.js";

export type ExportJobExpiredRequest = {
  /** Stable event id, identical across retries of the same logical event. */
  id: string;
  /** @default "export_job_expired" */
  type?: "export_job_expired";
  /**
   * When the producer recorded the event; for a trade event, the fill time. Retries resend the same
   * body, so it is not the time of the attempt.
   */
  createdAt: Date;
  /** `export_job_expired` data: the owner's ready export passed retention. */
  data: ExportJobExpiredData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportJobExpiredRequestSchema: Schema<ExportJobExpiredRequest> =
  s.object<ExportJobExpiredRequest>(
    {
      id: s.string(),
      type: s.defaulted(s.literal("export_job_expired"), "export_job_expired"),
      createdAt: s.dateTime(),
      data: exportJobExpiredDataSchema,
      _keysMap: {
        createdAt: "created_at",
      },
    },
    { additionalProperties: s.json() },
  );
