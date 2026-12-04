import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  error0XinsiderComMcpApiSchema,
  type Error0XinsiderComMcpApi,
} from "./error0-xinsider-com-mcp-api.js";
import { idSchema, type Id } from "./unions/id.js";

export type McpJsonRpcErrorError = {
  /** @default "2.0" */
  jsonrpc?: "2.0";
  id: Id | null;
  error: Error0XinsiderComMcpApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mcpJsonRpcErrorErrorSchema: Schema<McpJsonRpcErrorError> = s.object<McpJsonRpcErrorError>(
  {
    jsonrpc: s.defaulted(s.literal("2.0"), "2.0"),
    id: s.nullable(s.lazy(() => idSchema)),
    error: error0XinsiderComMcpApiSchema,
  },
  { additionalProperties: s.json() },
);
