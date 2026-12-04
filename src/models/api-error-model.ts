import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorInternalSchema, errorSchema, type Error } from "./error.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiErrorModel = {
  /** @default "error" */
  object?: "error";
  error: Error;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiErrorModelProperties: s.Shape<ApiErrorModel> = {
  object: s.defaulted(s.literal("error"), "error"),
  error: errorInternalSchema,
  meta: responseMetaInternalSchema,
};

export const apiErrorModelInternalSchema: Schema<ApiErrorModel> = s.object<ApiErrorModel>(
  apiErrorModelProperties,
  { additionalProperties: s.json() },
);

export const apiErrorModelSchema: Schema<ApiErrorModel> = s.lazySchema(() =>
  s.object<ApiErrorModel>(
    {
      ...apiErrorModelProperties,
      error: errorSchema,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
