import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Optional JSON-serializable error data. */
export type Data0XinsiderComMcpApi = unknown;

export const data0XinsiderComMcpApiSchema: Schema<Data0XinsiderComMcpApi> = s.of<Data0XinsiderComMcpApi>(
  s.union([s.record(s.string(), s.unknown()), s.unknown(), s.string(), s.float64(), s.boolean()]),
);
