import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Sandbox = {
  /**
   * The sandbox V1 base URL. Every documented operation answers here with example data, except GET
   * /api/v1/stream: a Server-Sent Events stream is a live connection rather than a body, so the
   * sandbox answers it with 400.
   */
  apiBaseUrl: string;
  /** A read to send with the key. */
  firstRequestUrl: string;
  /** The OpenAPI document, served by the sandbox. */
  openapiUrl: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const sandboxProperties: s.Shape<Sandbox> = {
  apiBaseUrl: s.string(),
  firstRequestUrl: s.string(),
  openapiUrl: s.string(),
  _keysMap: {
    apiBaseUrl: "api_base_url",
    firstRequestUrl: "first_request_url",
    openapiUrl: "openapi_url",
  },
};

export const sandboxInternalSchema: Schema<Sandbox> = s.object<Sandbox>(sandboxProperties, {
  additionalProperties: s.json(),
});

export const sandboxSchema: Schema<Sandbox> = s.lazySchema(() =>
  s.object<Sandbox>(
    {
      ...sandboxProperties,
      apiBaseUrl: s.string().check(s.url()),
      firstRequestUrl: s.string().check(s.url()),
      openapiUrl: s.string().check(s.url()),
    },
    { additionalProperties: s.json() },
  ),
);
