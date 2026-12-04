import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gameInternalSchema, gameSchema, type Game } from "./game.js";
import { gamesCoverageSchema, type GamesCoverage } from "./games-coverage.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiV1GamesResponse = {
  /** @default "list" */
  object?: "list";
  data: Game[];
  hasMore: boolean;
  /** Pass as cursor for the next page. Present only when has_more is true. */
  nextCursor?: string;
  /** When this read assembled the catalog. Per-source vintage is on each game's freshness. */
  asOf: Date;
  /**
   * What this deployment covers, published with every page so a client never has to guess whether
   * an empty list means no games or no coverage.
   */
  coverage: GamesCoverage;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1GamesResponseProperties: s.Shape<ApiV1GamesResponse> = {
  object: s.defaulted(s.literal("list"), "list"),
  data: s.array(s.lazy(() => gameInternalSchema)),
  hasMore: s.boolean(),
  nextCursor: s.optional(s.string()),
  asOf: s.dateTime(),
  coverage: gamesCoverageSchema,
  meta: responseMetaInternalSchema,
  _keysMap: {
    hasMore: "has_more",
    nextCursor: "next_cursor",
    asOf: "as_of",
  },
};

export const apiV1GamesResponseInternalSchema: Schema<ApiV1GamesResponse> = s.object<ApiV1GamesResponse>(
  apiV1GamesResponseProperties,
  { additionalProperties: s.json() },
);

export const apiV1GamesResponseSchema: Schema<ApiV1GamesResponse> = s.lazySchema(() =>
  s.object<ApiV1GamesResponse>(
    {
      ...apiV1GamesResponseProperties,
      data: s.array(s.lazy(() => gameSchema)),
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
