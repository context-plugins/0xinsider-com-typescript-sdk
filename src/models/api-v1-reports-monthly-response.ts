import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reportSnapshotSchema, type ReportSnapshot } from "./report-snapshot.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiV1ReportsMonthlyResponse = {
  /** @default "report_snapshot" */
  object?: "report_snapshot";
  data: ReportSnapshot;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1ReportsMonthlyResponseProperties: s.Shape<ApiV1ReportsMonthlyResponse> = {
  object: s.defaulted(s.literal("report_snapshot"), "report_snapshot"),
  data: reportSnapshotSchema,
  meta: responseMetaInternalSchema,
};

export const apiV1ReportsMonthlyResponseInternalSchema: Schema<ApiV1ReportsMonthlyResponse> =
  s.object<ApiV1ReportsMonthlyResponse>(apiV1ReportsMonthlyResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1ReportsMonthlyResponseSchema: Schema<ApiV1ReportsMonthlyResponse> = s.lazySchema(() =>
  s.object<ApiV1ReportsMonthlyResponse>(
    {
      ...apiV1ReportsMonthlyResponseProperties,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
