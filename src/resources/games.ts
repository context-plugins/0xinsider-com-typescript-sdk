import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { anyAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { apiErrorModelInternalSchema, type ApiErrorModel } from "../models/api-error-model.js";
import {
  apiV1GamesResponseGetGameInternalSchema,
  type ApiV1GamesResponseGetGame,
} from "../models/api-v1-games-response-get-game.js";
import {
  apiV1GamesResponseInternalSchema,
  type ApiV1GamesResponse,
} from "../models/api-v1-games-response.js";
import {
  status0XinsiderComGamesApiSchema,
  type Status0XinsiderComGamesApi,
} from "../models/status0-xinsider-com-games-api.js";
import { xQueryValidationSchema, type XQueryValidation } from "../models/xquery-validation.js";
import type { Servers } from "../servers.js";

/**
 * Sports and esports games: both sides, schedules, provider status and the Polymarket markets
 * linked to each game.
 */
export class Games {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get one game
   *
   * @remarks
   * The same game object GET /api/v1/games returns, for one event_slug, including soccer 1X2 home,
   * draw and away market sides and draw_offered. The slug is the identity the live_sports_updated
   * webhook pulse carries, so a receiver can read the full game straight from a pulse. A slug
   * outside the published coverage returns 404, including a real Polymarket event in a sport this
   * deployment does not serve; GET /api/v1/games names what is covered.
   *
   * @returns One covered game
   *
   * @throws {@link Games.GetGameError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getGame(
    request: Games.GetGameRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1GamesResponseGetGame, Games.GetGameError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/games/{event_slug}"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "event_slug", value: request.eventSlug, schema: s.string() }],
        query: [],
        headers: [
          {
            name: "X-Query-Validation",
            value: request.xQueryValidation,
            schema: s.optional(s.lazy(() => xQueryValidationSchema)),
          },
          { name: "If-None-Match", value: request.ifNoneMatch, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiV1GamesResponseGetGameInternalSchema },
        errorFactory: Games.GetGameError,
      },
      options,
    );
  }

  /**
   * List covered games
   *
   * @remarks
   * One coherent game view per row: both sides with their provider ids and live scores, the UTC
   * kickoff, the provider's own status, the esports series format, and every linked Polymarket
   * market with its condition id and outcome token ids. Built from the same provider-first live and
   * upcoming projections the site's sports boards use, so a request pays no provider fan-out of its
   * own. Ordered by kickoff, then by event_slug; games whose kickoff the provider has not published
   * sort last. coverage names the sports and leagues this deployment serves and any scope whose
   * source was unavailable for the read, so an empty page is never ambiguous. A sport or status
   * outside the published vocabulary returns an empty page rather than a 400. Carries the board's
   * existing competitor-bound provider moneyline price state by default, with an observation clock
   * and explicit incomplete or invalid state. It does not fetch another provider endpoint. Soccer
   * 1X2 moneylines retain independent YES legs classified as home, draw and away; draw_offered is
   * true when a classified draw leg is included. Sharp-money splits and holder identities remain on
   * their own gated routes.
   *
   * @returns A page of covered games with the deployment's published coverage
   *
   * @throws {@link Games.ListGamesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listGames(
    request: Games.ListGamesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV1GamesResponse, Games.ListGamesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/games"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [
          { name: "sport", value: request.sport, schema: s.optional(s.string()) },
          { name: "league", value: request.league, schema: s.optional(s.string()) },
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => status0XinsiderComGamesApiSchema)),
          },
          { name: "starts_after", value: request.startsAfter, schema: s.optional(s.dateTime()) },
          { name: "starts_before", value: request.startsBefore, schema: s.optional(s.dateTime()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
        headers: [
          {
            name: "X-Query-Validation",
            value: request.xQueryValidation,
            schema: s.optional(s.lazy(() => xQueryValidationSchema)),
          },
          { name: "If-None-Match", value: request.ifNoneMatch, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiV1GamesResponseInternalSchema },
        errorFactory: Games.ListGamesError,
      },
      options,
    );
  }
}

export namespace Games {
  export type GetGameRequest = {
    /** The game's event slug, for example nfl-buf-nyj-2026-09-22. Matched case-insensitively. */
    eventSlug: string;
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
    /**
     * Conditional GET using a weak semantic ETag from an earlier response. A matching payload
     * returns 304 with an empty body; request_id, cost and as_of are excluded from the validator,
     * so a rebuilt but unchanged catalog still revalidates.
     */
    ifNoneMatch?: string;
  };

  export class GetGameError extends ApiError {
    declare readonly payload:
      | Declared<"error304", undefined>
      | Declared<"apiErrorModel", ApiErrorModel>
      | Declared<"apiErrorModel2", ApiErrorModel>
      | Declared<"apiErrorModel3", ApiErrorModel>
      | Declared<"apiErrorModel4", ApiErrorModel>
      | Declared<"apiErrorModel5", ApiErrorModel>
      | Declared<"apiErrorModel6", ApiErrorModel>
      | Declared<"apiErrorModel7", ApiErrorModel>
      | Declared<"apiErrorModel8", ApiErrorModel>
      | Declared<"apiErrorModel9", ApiErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetGameError> = [
      { on: 304, kind: "error304", decode: { kind: "empty" } },
      { on: 401, kind: "apiErrorModel", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 402, kind: "apiErrorModel2", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 403, kind: "apiErrorModel3", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 404, kind: "apiErrorModel4", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 408, kind: "apiErrorModel5", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 423, kind: "apiErrorModel6", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 429, kind: "apiErrorModel7", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 500, kind: "apiErrorModel8", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 503, kind: "apiErrorModel9", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }

  export type ListGamesRequest = {
    /**
     * Canonical sport bucket, case-insensitive, with - and _ read as a space: table-tennis and
     * Table Tennis are the same bucket. Omit for every covered sport. A bucket this deployment does
     * not serve returns an empty page.
     */
    sport?: string;
    /**
     * League tag, case-insensitive, as coverage.leagues spells it: nfl, epl, cs2, euroleague.
     * EuroLeague games use sport=Basketball and league=euroleague. Omit for every league inside the
     * selected sports.
     */
    league?: string;
    /** Keep only games in this state. A value outside the enum returns an empty page. */
    status?: Status0XinsiderComGamesApi;
    /**
     * RFC 3339 instant. Keep only games whose kickoff is at or after it. Games with no published
     * kickoff are excluded whenever either bound is set.
     */
    startsAfter?: Date;
    /**
     * RFC 3339 instant. Keep only games whose kickoff is at or before it. Must be at or after
     * starts_after.
     */
    startsBefore?: Date;
    /** Page size. Out-of-range values are clamped to 1..100. @default 20 */
    limit?: number;
    /**
     * Opaque gms_v1_ cursor from next_cursor. It pins the page position (kickoff and event_slug),
     * not a snapshot: the catalog is live, so a game added or removed between pages moves with it.
     * A cursor this endpoint did not issue returns 400 with error.param=cursor.
     */
    cursor?: string;
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
    /**
     * Conditional GET using a weak semantic ETag from an earlier response. A matching payload
     * returns 304 with an empty body; request_id, cost and as_of are excluded from the validator,
     * so a rebuilt but unchanged catalog still revalidates.
     */
    ifNoneMatch?: string;
  };

  export const listGamesRequestSchema: Schema<ListGamesRequest> = s.lazySchema(() =>
    s.object<ListGamesRequest>({
      sport: s.optional(s.string()),
      league: s.optional(s.string()),
      status: s.optional(s.lazy(() => status0XinsiderComGamesApiSchema)),
      startsAfter: s.optional(s.dateTime()),
      startsBefore: s.optional(s.dateTime()),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
      cursor: s.optional(s.string()),
      xQueryValidation: s.optional(s.lazy(() => xQueryValidationSchema)),
      ifNoneMatch: s.optional(s.string()),
    }),
  );

  export class ListGamesError extends ApiError {
    declare readonly payload:
      | Declared<"error304", undefined>
      | Declared<"apiErrorModel", ApiErrorModel>
      | Declared<"apiErrorModel2", ApiErrorModel>
      | Declared<"apiErrorModel3", ApiErrorModel>
      | Declared<"apiErrorModel4", ApiErrorModel>
      | Declared<"apiErrorModel5", ApiErrorModel>
      | Declared<"apiErrorModel6", ApiErrorModel>
      | Declared<"apiErrorModel7", ApiErrorModel>
      | Declared<"apiErrorModel8", ApiErrorModel>
      | Declared<"apiErrorModel9", ApiErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListGamesError> = [
      { on: 304, kind: "error304", decode: { kind: "empty" } },
      { on: 400, kind: "apiErrorModel", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 401, kind: "apiErrorModel2", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 402, kind: "apiErrorModel3", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 403, kind: "apiErrorModel4", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 408, kind: "apiErrorModel5", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 423, kind: "apiErrorModel6", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 429, kind: "apiErrorModel7", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 500, kind: "apiErrorModel8", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 503, kind: "apiErrorModel9", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }
}
