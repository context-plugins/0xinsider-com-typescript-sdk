import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorWithDocUrlInternalSchema,
  errorWithDocUrlSchema,
  type ErrorWithDocUrl,
} from "./error-with-doc-url.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiError0XinsiderComMcpApi = {
  /** @default "error" */
  object?: "error";
  error: ErrorWithDocUrl;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiError0XinsiderComMcpApiProperties: s.Shape<ApiError0XinsiderComMcpApi> = {
  object: s.defaulted(s.literal("error"), "error"),
  error: errorWithDocUrlInternalSchema,
  meta: responseMetaInternalSchema,
};

export const apiError0XinsiderComMcpApiInternalSchema: Schema<ApiError0XinsiderComMcpApi> =
  s.object<ApiError0XinsiderComMcpApi>(apiError0XinsiderComMcpApiProperties, {
    additionalProperties: s.json(),
  });

export const apiError0XinsiderComMcpApiSchema: Schema<ApiError0XinsiderComMcpApi> = s.lazySchema(() =>
  s.object<ApiError0XinsiderComMcpApi>(
    {
      ...apiError0XinsiderComMcpApiProperties,
      error: errorWithDocUrlSchema,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
