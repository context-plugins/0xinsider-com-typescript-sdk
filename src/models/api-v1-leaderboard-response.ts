import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { leaderboardEntrySchema, type LeaderboardEntry } from "./leaderboard-entry.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiV1LeaderboardResponse = {
  /** @default "list" */
  object?: "list";
  data: LeaderboardEntry[];
  hasMore: boolean;
  nextCursor?: string;
  /**
   * Total matching rows when the read model exposes a count; the key is absent when it does not.
   */
  total?: number;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1LeaderboardResponseProperties: s.Shape<ApiV1LeaderboardResponse> = {
  object: s.defaulted(s.literal("list"), "list"),
  data: s.array(s.lazy(() => leaderboardEntrySchema)),
  hasMore: s.boolean(),
  nextCursor: s.optional(s.string()),
  total: s.optional(s.int()),
  meta: responseMetaInternalSchema,
  _keysMap: {
    hasMore: "has_more",
    nextCursor: "next_cursor",
  },
};

export const apiV1LeaderboardResponseInternalSchema: Schema<ApiV1LeaderboardResponse> =
  s.object<ApiV1LeaderboardResponse>(apiV1LeaderboardResponseProperties, { additionalProperties: s.json() });

export const apiV1LeaderboardResponseSchema: Schema<ApiV1LeaderboardResponse> = s.lazySchema(() =>
  s.object<ApiV1LeaderboardResponse>(
    {
      ...apiV1LeaderboardResponseProperties,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
