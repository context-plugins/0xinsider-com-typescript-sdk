import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiDiscoveryInternalSchema, apiDiscoverySchema, type ApiDiscovery } from "./api-discovery.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiV1Response = {
  /** @default "api_discovery" */
  object?: "api_discovery";
  data: ApiDiscovery;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1ResponseProperties: s.Shape<ApiV1Response> = {
  object: s.defaulted(s.literal("api_discovery"), "api_discovery"),
  data: apiDiscoveryInternalSchema,
  meta: responseMetaInternalSchema,
};

export const apiV1ResponseInternalSchema: Schema<ApiV1Response> = s.object<ApiV1Response>(
  apiV1ResponseProperties,
  { additionalProperties: s.json() },
);

export const apiV1ResponseSchema: Schema<ApiV1Response> = s.lazySchema(() =>
  s.object<ApiV1Response>(
    {
      ...apiV1ResponseProperties,
      data: apiDiscoverySchema,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
