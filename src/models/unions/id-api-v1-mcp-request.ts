import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Request identifier echoed exactly in one JSON-RPC response; supported notifications omit it and
 * receive an empty HTTP 202.
 */
export type IdApiV1McpRequest = string | number;

export const idApiV1McpRequestSchema: Schema<IdApiV1McpRequest> = s.of<IdApiV1McpRequest>(
  s.union([s.string(), s.float64()]),
);
