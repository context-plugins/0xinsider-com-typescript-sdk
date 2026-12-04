import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorWithDocUrlInternalSchema,
  errorWithDocUrlSchema,
  type ErrorWithDocUrl,
} from "./error-with-doc-url.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiErrorError0XinsiderComMcpApi = {
  /** @default "error" */
  object?: "error";
  error: ErrorWithDocUrl;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiErrorError0XinsiderComMcpApiProperties: s.Shape<ApiErrorError0XinsiderComMcpApi> = {
  object: s.defaulted(s.literal("error"), "error"),
  error: errorWithDocUrlInternalSchema,
  meta: responseMetaInternalSchema,
};

export const apiErrorError0XinsiderComMcpApiInternalSchema: Schema<ApiErrorError0XinsiderComMcpApi> =
  s.object<ApiErrorError0XinsiderComMcpApi>(apiErrorError0XinsiderComMcpApiProperties, {
    additionalProperties: s.json(),
  });

export const apiErrorError0XinsiderComMcpApiSchema: Schema<ApiErrorError0XinsiderComMcpApi> = s.lazySchema(
  () =>
    s.object<ApiErrorError0XinsiderComMcpApi>(
      {
        ...apiErrorError0XinsiderComMcpApiProperties,
        error: errorWithDocUrlSchema,
        meta: responseMetaSchema,
      },
      { additionalProperties: s.json() },
    ),
);
