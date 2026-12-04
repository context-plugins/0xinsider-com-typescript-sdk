import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reportSnapshotSchema, type ReportSnapshot } from "./report-snapshot.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiV1ReportsResponse = {
  /** @default "report_snapshot" */
  object?: "report_snapshot";
  data: ReportSnapshot;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1ReportsResponseProperties: s.Shape<ApiV1ReportsResponse> = {
  object: s.defaulted(s.literal("report_snapshot"), "report_snapshot"),
  data: reportSnapshotSchema,
  meta: responseMetaInternalSchema,
};

export const apiV1ReportsResponseInternalSchema: Schema<ApiV1ReportsResponse> =
  s.object<ApiV1ReportsResponse>(apiV1ReportsResponseProperties, { additionalProperties: s.json() });

export const apiV1ReportsResponseSchema: Schema<ApiV1ReportsResponse> = s.lazySchema(() =>
  s.object<ApiV1ReportsResponse>(
    {
      ...apiV1ReportsResponseProperties,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
