import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import { trendingWalletSchema, type TrendingWallet } from "./trending-wallet.js";

export type ApiV1LeaderboardTrendingResponse = {
  /** @default "list" */
  object?: "list";
  data: TrendingWallet[];
  hasMore: boolean;
  /** Opaque cursor for the next page; absent on the last page. */
  nextCursor?: string;
  /** Total ranked rows when the read model exposes a count; may be absent. */
  total?: number;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1LeaderboardTrendingResponseProperties: s.Shape<ApiV1LeaderboardTrendingResponse> = {
  object: s.defaulted(s.literal("list"), "list"),
  data: s.array(s.lazy(() => trendingWalletSchema)),
  hasMore: s.boolean(),
  nextCursor: s.optional(s.string()),
  total: s.optional(s.int()),
  meta: responseMetaInternalSchema,
  _keysMap: {
    hasMore: "has_more",
    nextCursor: "next_cursor",
  },
};

export const apiV1LeaderboardTrendingResponseInternalSchema: Schema<ApiV1LeaderboardTrendingResponse> =
  s.object<ApiV1LeaderboardTrendingResponse>(apiV1LeaderboardTrendingResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1LeaderboardTrendingResponseSchema: Schema<ApiV1LeaderboardTrendingResponse> = s.lazySchema(
  () =>
    s.object<ApiV1LeaderboardTrendingResponse>(
      {
        ...apiV1LeaderboardTrendingResponseProperties,
        meta: responseMetaSchema,
      },
      { additionalProperties: s.json() },
    ),
);
