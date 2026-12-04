import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { marketHolderInternalSchema, marketHolderSchema, type MarketHolder } from "./market-holder.js";
import { marketHoldersMarketSchema, type MarketHoldersMarket } from "./market-holders-market.js";
import { marketHoldersScanSchema, type MarketHoldersScan } from "./market-holders-scan.js";
import { marketHoldersTotalsSchema, type MarketHoldersTotals } from "./market-holders-totals.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiV1MarketHoldersResponse = {
  /** @default "list" */
  object?: "list";
  data: MarketHolder[];
  hasMore: boolean;
  /** Absent on the last page. */
  nextCursor?: string;
  /** Holders matching the request's `outcome` and `min_grade` filters across every page. */
  total: number;
  market: MarketHoldersMarket;
  scan: MarketHoldersScan;
  /**
   * Roster totals BEFORE any `outcome` or `min_grade` filter, so a page always knows the whole
   * market it was cut from.
   */
  totals: MarketHoldersTotals;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1MarketHoldersResponseProperties: s.Shape<ApiV1MarketHoldersResponse> = {
  object: s.defaulted(s.literal("list"), "list"),
  data: s.array(s.lazy(() => marketHolderInternalSchema)),
  hasMore: s.boolean(),
  nextCursor: s.optional(s.string()),
  total: s.int(),
  market: marketHoldersMarketSchema,
  scan: marketHoldersScanSchema,
  totals: marketHoldersTotalsSchema,
  meta: responseMetaInternalSchema,
  _keysMap: {
    hasMore: "has_more",
    nextCursor: "next_cursor",
  },
};

export const apiV1MarketHoldersResponseInternalSchema: Schema<ApiV1MarketHoldersResponse> =
  s.object<ApiV1MarketHoldersResponse>(apiV1MarketHoldersResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1MarketHoldersResponseSchema: Schema<ApiV1MarketHoldersResponse> = s.lazySchema(() =>
  s.object<ApiV1MarketHoldersResponse>(
    {
      ...apiV1MarketHoldersResponseProperties,
      data: s.array(s.lazy(() => marketHolderSchema)),
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
