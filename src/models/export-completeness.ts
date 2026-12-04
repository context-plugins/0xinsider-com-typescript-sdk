import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusExportCompletenessSchema,
  type StatusExportCompleteness,
} from "./status-export-completeness.js";

export type ExportCompleteness = {
  status: StatusExportCompleteness;
  reason: string;
  syncCoverage: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const exportCompletenessProperties: s.Shape<ExportCompleteness> = {
  status: statusExportCompletenessSchema,
  reason: s.string(),
  syncCoverage: s.float64(),
  _keysMap: {
    syncCoverage: "sync_coverage",
  },
};

export const exportCompletenessInternalSchema: Schema<ExportCompleteness> = s.object<ExportCompleteness>(
  exportCompletenessProperties,
  { additionalProperties: s.json() },
);

export const exportCompletenessSchema: Schema<ExportCompleteness> = s.lazySchema(() =>
  s.object<ExportCompleteness>(
    {
      ...exportCompletenessProperties,
      syncCoverage: s.float64().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
