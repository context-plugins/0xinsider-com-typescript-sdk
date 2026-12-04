import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  data0XinsiderComMcpApiSchema,
  type Data0XinsiderComMcpApi,
} from "./unions/data0-xinsider-com-mcp-api.js";

export type Error0XinsiderComMcpApi = {
  code: number;
  message: string;
  /** Optional JSON-serializable error data. */
  data?: Data0XinsiderComMcpApi | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const error0XinsiderComMcpApiSchema: Schema<Error0XinsiderComMcpApi> =
  s.object<Error0XinsiderComMcpApi>(
    {
      code: s.int(),
      message: s.string(),
      data: s.optionalNullable(s.lazy(() => data0XinsiderComMcpApiSchema)),
    },
    { additionalProperties: s.json() },
  );
