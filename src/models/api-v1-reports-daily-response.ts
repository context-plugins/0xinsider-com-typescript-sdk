import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reportSnapshotSchema, type ReportSnapshot } from "./report-snapshot.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiV1ReportsDailyResponse = {
  /** @default "report_snapshot" */
  object?: "report_snapshot";
  data: ReportSnapshot;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1ReportsDailyResponseProperties: s.Shape<ApiV1ReportsDailyResponse> = {
  object: s.defaulted(s.literal("report_snapshot"), "report_snapshot"),
  data: reportSnapshotSchema,
  meta: responseMetaInternalSchema,
};

export const apiV1ReportsDailyResponseInternalSchema: Schema<ApiV1ReportsDailyResponse> =
  s.object<ApiV1ReportsDailyResponse>(apiV1ReportsDailyResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1ReportsDailyResponseSchema: Schema<ApiV1ReportsDailyResponse> = s.lazySchema(() =>
  s.object<ApiV1ReportsDailyResponse>(
    {
      ...apiV1ReportsDailyResponseProperties,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
