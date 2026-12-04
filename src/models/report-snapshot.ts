import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  kind0XinsiderComReportsApiSchema,
  type Kind0XinsiderComReportsApi,
} from "./kind0-xinsider-com-reports-api.js";
import { reportPayloadSchema, type ReportPayload } from "./report-payload.js";
import { reportReconciliationSchema, type ReportReconciliation } from "./report-reconciliation.js";
import { reportSourceRangeSchema, type ReportSourceRange } from "./report-source-range.js";
import { snapshotCompletenessSchema, type SnapshotCompleteness } from "./snapshot-completeness.js";
import { snapshotStateSchema, type SnapshotState } from "./snapshot-state.js";

export type ReportSnapshot = {
  kind: Kind0XinsiderComReportsApi;
  generatedAt: Date;
  sourceRange: ReportSourceRange;
  snapshot: SnapshotState;
  completeness: SnapshotCompleteness;
  reconciliation: ReportReconciliation;
  report: ReportPayload;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reportSnapshotSchema: Schema<ReportSnapshot> = s.object<ReportSnapshot>(
  {
    kind: kind0XinsiderComReportsApiSchema,
    generatedAt: s.dateTime(),
    sourceRange: reportSourceRangeSchema,
    snapshot: snapshotStateSchema,
    completeness: snapshotCompletenessSchema,
    reconciliation: reportReconciliationSchema,
    report: reportPayloadSchema,
    _keysMap: {
      generatedAt: "generated_at",
      sourceRange: "source_range",
    },
  },
  { additionalProperties: s.json() },
);
