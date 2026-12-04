import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { platformsSchema, type Platforms } from "./platforms.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiV1CoverageResponse = {
  /** @default "platforms" */
  object?: "platforms";
  data: Platforms;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1CoverageResponseProperties: s.Shape<ApiV1CoverageResponse> = {
  object: s.defaulted(s.literal("platforms"), "platforms"),
  data: platformsSchema,
  meta: responseMetaInternalSchema,
};

export const apiV1CoverageResponseInternalSchema: Schema<ApiV1CoverageResponse> =
  s.object<ApiV1CoverageResponse>(apiV1CoverageResponseProperties, { additionalProperties: s.json() });

export const apiV1CoverageResponseSchema: Schema<ApiV1CoverageResponse> = s.lazySchema(() =>
  s.object<ApiV1CoverageResponse>(
    {
      ...apiV1CoverageResponseProperties,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
