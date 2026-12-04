import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  error0XinsiderComMcpApiSchema,
  type Error0XinsiderComMcpApi,
} from "./error0-xinsider-com-mcp-api.js";
import { idSchema, type Id } from "./unions/id.js";

export type ApiV1McpResponse = {
  /** @default "2.0" */
  jsonrpc?: "2.0";
  id: Id | null;
  result?: Record<string, unknown>;
  error?: Error0XinsiderComMcpApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiV1McpResponseSchema: Schema<ApiV1McpResponse> = s.object<ApiV1McpResponse>(
  {
    jsonrpc: s.defaulted(s.literal("2.0"), "2.0"),
    id: s.nullable(s.lazy(() => idSchema)),
    result: s.optional(s.record(s.string(), s.unknown())),
    error: s.optional(s.lazy(() => error0XinsiderComMcpApiSchema)),
  },
  { additionalProperties: s.json() },
);
