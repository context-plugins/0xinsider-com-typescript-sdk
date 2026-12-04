import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  data0XinsiderComUsageApiSchema,
  type Data0XinsiderComUsageApi,
} from "./data0-xinsider-com-usage-api.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type Usage = {
  /** @default "usage" */
  object?: "usage";
  data: Data0XinsiderComUsageApi;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const usageProperties: s.Shape<Usage> = {
  object: s.defaulted(s.literal("usage"), "usage"),
  data: data0XinsiderComUsageApiSchema,
  meta: responseMetaInternalSchema,
};

export const usageInternalSchema: Schema<Usage> = s.object<Usage>(usageProperties, {
  additionalProperties: s.json(),
});

export const usageSchema: Schema<Usage> = s.lazySchema(() =>
  s.object<Usage>(
    {
      ...usageProperties,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
