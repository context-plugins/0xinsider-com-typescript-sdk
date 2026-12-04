import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gameInternalSchema, gameSchema, type Game } from "./game.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiV1GamesResponseGetGame = {
  /** @default "game" */
  object?: "game";
  /**
   * One sports or esports game: both sides, its schedule, provider status, linked Polymarket
   * markets and their available provider moneyline price states. Assembled from the same
   * provider-first live and upcoming projections the site's boards use, with no request-time
   * provider fan-out.
   */
  data: Game;
  /** When this read assembled the catalog. Per-source vintage is on freshness. */
  asOf: Date;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1GamesResponseGetGameProperties: s.Shape<ApiV1GamesResponseGetGame> = {
  object: s.defaulted(s.literal("game"), "game"),
  data: gameInternalSchema,
  asOf: s.dateTime(),
  meta: responseMetaInternalSchema,
  _keysMap: {
    asOf: "as_of",
  },
};

export const apiV1GamesResponseGetGameInternalSchema: Schema<ApiV1GamesResponseGetGame> =
  s.object<ApiV1GamesResponseGetGame>(apiV1GamesResponseGetGameProperties, {
    additionalProperties: s.json(),
  });

export const apiV1GamesResponseGetGameSchema: Schema<ApiV1GamesResponseGetGame> = s.lazySchema(() =>
  s.object<ApiV1GamesResponseGetGame>(
    {
      ...apiV1GamesResponseGetGameProperties,
      data: gameSchema,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
