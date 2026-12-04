import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formatSchema, type Format } from "./format.js";
import { statusValueSchema, type StatusValue } from "./status-value.js";

/**
 * Programmatic API-key-gated export routes (submit/status/download/cancel) and supported formats
 * (json, ndjson, csv).
 */
export type V1Async = {
  /**
   * POST route template to submit an export job. fresh=true asks for a snapshot read after the
   * submit instead of reusing a finished one.
   */
  submitRoute: string;
  /** GET route template to poll job status. */
  statusRoute: string;
  /** GET route template that 302-redirects to the file. */
  downloadRoute: string;
  /** POST route template to cancel a queued or running job. */
  cancelRoute: string;
  /** Supported ?format= values. */
  formats: Format[];
  /** Possible job status values. */
  statusValues: StatusValue[];
  /** How long a finished export is retained before expiry. */
  retention: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1AsyncSchema: Schema<V1Async> = s.object<V1Async>(
  {
    submitRoute: s.string(),
    statusRoute: s.string(),
    downloadRoute: s.string(),
    cancelRoute: s.string(),
    formats: s.array(s.lazy(() => formatSchema)),
    statusValues: s.array(s.lazy(() => statusValueSchema)),
    retention: s.string(),
    _keysMap: {
      submitRoute: "submit_route",
      statusRoute: "status_route",
      downloadRoute: "download_route",
      cancelRoute: "cancel_route",
      statusValues: "status_values",
    },
  },
  { additionalProperties: s.json() },
);
