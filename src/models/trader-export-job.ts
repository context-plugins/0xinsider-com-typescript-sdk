import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  data0XinsiderComTradersApiInternalSchema,
  data0XinsiderComTradersApiSchema,
  type Data0XinsiderComTradersApi,
} from "./data0-xinsider-com-traders-api.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type TraderExportJob = {
  /** @default "trader_export_job" */
  object?: "trader_export_job";
  data: Data0XinsiderComTradersApi;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const traderExportJobProperties: s.Shape<TraderExportJob> = {
  object: s.defaulted(s.literal("trader_export_job"), "trader_export_job"),
  data: data0XinsiderComTradersApiInternalSchema,
  meta: responseMetaInternalSchema,
};

export const traderExportJobInternalSchema: Schema<TraderExportJob> = s.object<TraderExportJob>(
  traderExportJobProperties,
  { additionalProperties: s.json() },
);

export const traderExportJobSchema: Schema<TraderExportJob> = s.lazySchema(() =>
  s.object<TraderExportJob>(
    {
      ...traderExportJobProperties,
      data: data0XinsiderComTradersApiSchema,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
