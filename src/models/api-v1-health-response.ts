import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  data0XinsiderComSystemApiInternalSchema,
  data0XinsiderComSystemApiSchema,
  type Data0XinsiderComSystemApi,
} from "./data0-xinsider-com-system-api.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiV1HealthResponse = {
  /** @default "health" */
  object?: "health";
  data: Data0XinsiderComSystemApi;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1HealthResponseProperties: s.Shape<ApiV1HealthResponse> = {
  object: s.defaulted(s.literal("health"), "health"),
  data: data0XinsiderComSystemApiInternalSchema,
  meta: responseMetaInternalSchema,
};

export const apiV1HealthResponseInternalSchema: Schema<ApiV1HealthResponse> = s.object<ApiV1HealthResponse>(
  apiV1HealthResponseProperties,
  { additionalProperties: s.json() },
);

export const apiV1HealthResponseSchema: Schema<ApiV1HealthResponse> = s.lazySchema(() =>
  s.object<ApiV1HealthResponse>(
    {
      ...apiV1HealthResponseProperties,
      data: data0XinsiderComSystemApiSchema,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
