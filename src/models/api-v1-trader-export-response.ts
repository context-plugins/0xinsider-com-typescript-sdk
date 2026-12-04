import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import {
  traderExportSnapshotInternalSchema,
  traderExportSnapshotSchema,
  type TraderExportSnapshot,
} from "./trader-export-snapshot.js";

export type ApiV1TraderExportResponse = {
  /** @default "trader_export_snapshot" */
  object?: "trader_export_snapshot";
  data: TraderExportSnapshot;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1TraderExportResponseProperties: s.Shape<ApiV1TraderExportResponse> = {
  object: s.defaulted(s.literal("trader_export_snapshot"), "trader_export_snapshot"),
  data: traderExportSnapshotInternalSchema,
  meta: responseMetaInternalSchema,
};

export const apiV1TraderExportResponseInternalSchema: Schema<ApiV1TraderExportResponse> =
  s.object<ApiV1TraderExportResponse>(apiV1TraderExportResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1TraderExportResponseSchema: Schema<ApiV1TraderExportResponse> = s.lazySchema(() =>
  s.object<ApiV1TraderExportResponse>(
    {
      ...apiV1TraderExportResponseProperties,
      data: traderExportSnapshotSchema,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
