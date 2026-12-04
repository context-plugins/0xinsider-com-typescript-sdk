import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { platformsSchema, type Platforms } from "./platforms.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiV1PlatformsResponse = {
  /** @default "platforms" */
  object?: "platforms";
  data: Platforms;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1PlatformsResponseProperties: s.Shape<ApiV1PlatformsResponse> = {
  object: s.defaulted(s.literal("platforms"), "platforms"),
  data: platformsSchema,
  meta: responseMetaInternalSchema,
};

export const apiV1PlatformsResponseInternalSchema: Schema<ApiV1PlatformsResponse> =
  s.object<ApiV1PlatformsResponse>(apiV1PlatformsResponseProperties, { additionalProperties: s.json() });

export const apiV1PlatformsResponseSchema: Schema<ApiV1PlatformsResponse> = s.lazySchema(() =>
  s.object<ApiV1PlatformsResponse>(
    {
      ...apiV1PlatformsResponseProperties,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
