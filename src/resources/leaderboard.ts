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
  apiV1LeaderboardResponseInternalSchema,
  type ApiV1LeaderboardResponse,
} from "../models/api-v1-leaderboard-response.js";
import {
  apiV1LeaderboardTrendingResponseInternalSchema,
  type ApiV1LeaderboardTrendingResponse,
} from "../models/api-v1-leaderboard-trending-response.js";
import { strategySchema, type Strategy } from "../models/strategy.js";
import {
  Window0XinsiderComLeaderboardApi,
  window0XinsiderComLeaderboardApiSchema,
} from "../models/window0-xinsider-com-leaderboard-api.js";
import { xQueryValidationSchema, type XQueryValidation } from "../models/xquery-validation.js";
import type { Servers } from "../servers.js";

/**
 * Ranked trader discovery and category/strategy leaderboards.
 */
export class Leaderboard {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get trader leaderboard
   *
   * @remarks
   * Returns ranked traders (grades S/A/B) sorted by score descending. Supports cursor pagination
   * and optional category/strategy filters.
   *
   * @returns Ranked trader list
   *
   * @throws {@link Leaderboard.ListLeaderboardError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listLeaderboard(
    request: Leaderboard.ListLeaderboardRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV1LeaderboardResponse, Leaderboard.ListLeaderboardError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/leaderboard"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "category", value: request.category, schema: s.optional(s.string()) },
          { name: "strategy", value: request.strategy, schema: s.optional(s.lazy(() => strategySchema)) },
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
        success: { kind: "json", schema: apiV1LeaderboardResponseInternalSchema },
        errorFactory: Leaderboard.ListLeaderboardError,
      },
      options,
    );
  }

  /**
   * List trending wallets
   *
   * @remarks
   * Returns wallets ranked by Polymarket weekly/monthly P&L (Polymarket-only discovery), with
   * opaque page-cursor pagination. trending_pnl_usd and the by-PNL row order come from Polymarket's
   * canonical leaderboard
   * (data-api.polymarket.com/v2/leaderboard?time_period=week|month&sort_by=PNL), not a locally
   * summed realized-leaf total. Each row also carries window volume, distinct markets, grade,
   * hot-streak tier, and daily_pnl_series: the wallet's sports and esports realized P&L on each UTC
   * day of the window, with daily_pnl_series_status ready or pending (pending: the series is empty
   * and never means zero). It leaves out non-sports markets, so it does not sum to
   * trending_pnl_usd. The response comes from a retained Redis board: meta.cached is true, and
   * meta.cache_age_s reports the original board age when known (omitted when unknown). A backend
   * read of a board at least 120 seconds old attempts a detached refresh; after a quiet spell a
   * product board may be up to a day old. HTTP freshness ends at 120 seconds; max-age plus
   * stale-while-revalidate cannot exceed the remaining original retention. Unknown age grants no
   * cache window. A true cold read returns 503 (warming, retry-after), never a fabricated ranking.
   * Polymarket-only: the read model filters platform = 'polymarket'. Cursors are bound to the
   * effective limit, window and ranked-board generation; a changed board or request scope returns
   * 400 with error.reason=cursor_expired, and legacy page-only cursors must restart from page one.
   *
   * @returns Trending wallets list
   *
   * @throws {@link Leaderboard.ListTrendingWalletsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTrendingWallets(
    request: Leaderboard.ListTrendingWalletsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV1LeaderboardTrendingResponse, Leaderboard.ListTrendingWalletsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/leaderboard/trending"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          {
            name: "window",
            value: request.window,
            schema: s.defaulted(window0XinsiderComLeaderboardApiSchema, Window0XinsiderComLeaderboardApi._7D),
          },
        ],
        headers: [
          {
            name: "X-Query-Validation",
            value: request.xQueryValidation,
            schema: s.optional(s.lazy(() => xQueryValidationSchema)),
          },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiV1LeaderboardTrendingResponseInternalSchema },
        errorFactory: Leaderboard.ListTrendingWalletsError,
      },
      options,
    );
  }
}

export namespace Leaderboard {
  export type ListLeaderboardRequest = {
    /**
     * Maximum number of ranked traders to return. Out-of-range values are clamped to 1..100.
     *
     * @default 20
     */
    limit?: number;
    /**
     * Opaque lbv1_ pagination cursor from a prior response. It binds the finite score/address
     * boundary to the committed leaderboard generation and the effective category/strategy filters;
     * legacy, malformed, non-finite, and unsupported-version cursors are rejected.
     */
    cursor?: string;
    /**
     * Filter by category: a sport or esports bucket. Values are matched to canonical category
     * buckets: league values fold into their sport (NBA and NCAAB into Basketball, NFL into
     * Football). Mapped buckets are case-insensitive; passthrough buckets (Cricket, Sports) match
     * case-sensitively against the provider-native bucket key, so use exact casing. Sports and
     * esports only (#27306): a category outside them returns 400 bad_request with param category
     * and names the accepted buckets.
     */
    category?: string;
    /**
     * Filter by observed trading style. Current styles: two_sided, category_focused, high_activity,
     * diversified, mixed, unclassified. Current styles count the wallet's sports and esports
     * markets only. The ten archetype keys retired on 2026-10-01 (accumulator, algo_trader,
     * arbitrageur, directional, event_driven, market_maker, momentum, scalper, speculator,
     * swing_trader) are still accepted and match no wallet. Style describes recorded behavior;
     * grade measures performance.
     */
    strategy?: Strategy;
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
    /**
     * Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with
     * an empty body.
     */
    ifNoneMatch?: string;
  };

  export const listLeaderboardRequestSchema: Schema<ListLeaderboardRequest> = s.lazySchema(() =>
    s.object<ListLeaderboardRequest>({
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
      cursor: s.optional(s.string()),
      category: s.optional(s.string()),
      strategy: s.optional(s.lazy(() => strategySchema)),
      xQueryValidation: s.optional(s.lazy(() => xQueryValidationSchema)),
      ifNoneMatch: s.optional(s.string()),
    }),
  );

  export class ListLeaderboardError extends ApiError {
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

    static readonly errors: ErrorDecoders<ListLeaderboardError> = [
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

  export type ListTrendingWalletsRequest = {
    /**
     * Polymarket's weekly leaderboard caps the ranked set at 50 wallets; requests above 50 still
     * return at most 50. Out-of-range values are clamped to 1..50.
     *
     * @default 20
     */
    limit?: number;
    /**
     * Opaque pagination cursor from a previous response, bound to its effective limit, window and
     * ranked-board generation. A changed board or request scope returns
     * error.reason=cursor_expired; legacy page-only cursors must restart from page one.
     */
    cursor?: string;
    /** Trailing window. @default Window0XinsiderComLeaderboardApi._7D */
    window?: Window0XinsiderComLeaderboardApi;
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
  };

  export const listTrendingWalletsRequestSchema: Schema<ListTrendingWalletsRequest> = s.lazySchema(() =>
    s.object<ListTrendingWalletsRequest>({
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(50)), 20),
      cursor: s.optional(s.string()),
      window: s.defaulted(window0XinsiderComLeaderboardApiSchema, Window0XinsiderComLeaderboardApi._7D),
      xQueryValidation: s.optional(s.lazy(() => xQueryValidationSchema)),
    }),
  );

  export class ListTrendingWalletsError extends ApiError {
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

    static readonly errors: ErrorDecoders<ListTrendingWalletsError> = [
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
