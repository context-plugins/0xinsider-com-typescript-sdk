import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const McpProtocolVersion = {
  _20251125: "2025-11-25",
  _20250618: "2025-06-18",
  _20250326: "2025-03-26",
  _20241105: "2024-11-05",
} as const;
export type McpProtocolVersion = (typeof McpProtocolVersion)[keyof typeof McpProtocolVersion] | (string & {});

export const mcpProtocolVersionSchema: EnumSchema<McpProtocolVersion> =
  s.enumOf<McpProtocolVersion>(McpProtocolVersion);
