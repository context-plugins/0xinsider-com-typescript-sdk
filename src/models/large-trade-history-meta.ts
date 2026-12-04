import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  completeness0XinsiderComLargeTradesApiSchema,
  type Completeness0XinsiderComLargeTradesApi,
} from "./completeness0-xinsider-com-large-trades-api.js";
import {
  source0XinsiderComLargeTradesApiSchema,
  type Source0XinsiderComLargeTradesApi,
} from "./source0-xinsider-com-large-trades-api.js";

export type LargeTradeHistoryMeta = {
  /**
   * Unique request ID (req_ prefix). The same value as the X-Request-Id response header, the
   * request's usage accounting row and its log lines.
   */
  requestId: string;
  cached: boolean;
  /** Cache age in seconds; the key is absent when the response was not cached. */
  cacheAgeS?: number;
  source: Source0XinsiderComLargeTradesApi;
  completeness: Completeness0XinsiderComLargeTradesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const largeTradeHistoryMetaSchema: Schema<LargeTradeHistoryMeta> = s.object<LargeTradeHistoryMeta>(
  {
    requestId: s.string(),
    cached: s.boolean(),
    cacheAgeS: s.optional(s.int()),
    source: source0XinsiderComLargeTradesApiSchema,
    completeness: completeness0XinsiderComLargeTradesApiSchema,
    _keysMap: {
      requestId: "request_id",
      cacheAgeS: "cache_age_s",
    },
  },
  { additionalProperties: s.json() },
);
