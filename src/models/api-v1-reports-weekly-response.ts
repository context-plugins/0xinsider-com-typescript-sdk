import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reportSnapshotSchema, type ReportSnapshot } from "./report-snapshot.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiV1ReportsWeeklyResponse = {
  /** @default "report_snapshot" */
  object?: "report_snapshot";
  data: ReportSnapshot;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1ReportsWeeklyResponseProperties: s.Shape<ApiV1ReportsWeeklyResponse> = {
  object: s.defaulted(s.literal("report_snapshot"), "report_snapshot"),
  data: reportSnapshotSchema,
  meta: responseMetaInternalSchema,
};

export const apiV1ReportsWeeklyResponseInternalSchema: Schema<ApiV1ReportsWeeklyResponse> =
  s.object<ApiV1ReportsWeeklyResponse>(apiV1ReportsWeeklyResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1ReportsWeeklyResponseSchema: Schema<ApiV1ReportsWeeklyResponse> = s.lazySchema(() =>
  s.object<ApiV1ReportsWeeklyResponse>(
    {
      ...apiV1ReportsWeeklyResponseProperties,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
