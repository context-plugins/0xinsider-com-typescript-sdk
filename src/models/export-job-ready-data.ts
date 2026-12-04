import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * `export_job_ready` data: the owner's asynchronous export can be downloaded. Download
 * authorization stays on the status and download routes.
 */
export type ExportJobReadyData = {
  jobId: number;
  /** @default "ready" */
  status?: "ready";
  format: string;
  /** @default "download" */
  nextAction?: "download";
  totalTrades: number | null;
  processedTrades: number | null;
  /** Artifact size in bytes. */
  fileSize: number | null;
  dataAsOf: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportJobReadyDataSchema: Schema<ExportJobReadyData> = s.object<ExportJobReadyData>(
  {
    jobId: s.int(),
    status: s.defaulted(s.literal("ready"), "ready"),
    format: s.string(),
    nextAction: s.defaulted(s.literal("download"), "download"),
    totalTrades: s.nullable(s.int()),
    processedTrades: s.nullable(s.int()),
    fileSize: s.nullable(s.int()),
    dataAsOf: s.nullable(s.dateTime()),
    _keysMap: {
      jobId: "job_id",
      nextAction: "next_action",
      totalTrades: "total_trades",
      processedTrades: "processed_trades",
      fileSize: "file_size",
      dataAsOf: "data_as_of",
    },
  },
  { additionalProperties: s.json() },
);
