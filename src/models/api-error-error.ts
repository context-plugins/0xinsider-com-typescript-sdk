import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorInternalSchema, errorSchema, type Error } from "./error.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiErrorError = {
  /** @default "error" */
  object?: "error";
  error: Error;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiErrorErrorProperties: s.Shape<ApiErrorError> = {
  object: s.defaulted(s.literal("error"), "error"),
  error: errorInternalSchema,
  meta: responseMetaInternalSchema,
};

export const apiErrorErrorInternalSchema: Schema<ApiErrorError> = s.object<ApiErrorError>(
  apiErrorErrorProperties,
  { additionalProperties: s.json() },
);

export const apiErrorErrorSchema: Schema<ApiErrorError> = s.lazySchema(() =>
  s.object<ApiErrorError>(
    {
      ...apiErrorErrorProperties,
      error: errorSchema,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
