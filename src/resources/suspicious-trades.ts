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
  apiV1SuspiciousTradesResponseGetSuspiciousTradeInternalSchema,
  type ApiV1SuspiciousTradesResponseGetSuspiciousTrade,
} from "../models/api-v1-suspicious-trades-response-get-suspicious-trade.js";
import {
  apiV1SuspiciousTradesResponseInternalSchema,
  type ApiV1SuspiciousTradesResponse,
} from "../models/api-v1-suspicious-trades-response.js";
import { Mode, modeSchema } from "../models/mode.js";
import { severitySchema, type Severity } from "../models/severity.js";
import { xQueryValidationSchema, type XQueryValidation } from "../models/xquery-validation.js";
import type { Servers } from "../servers.js";

/**
 * Trades whose recorded suspicion score meets the live flag threshold.
 */
export class SuspiciousTrades {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get suspicious trade by ID
   *
   * @remarks
   * Returns one suspicious trade by raw whale_alerts.id or the rf_-prefixed id emitted by list
   * responses. A flag on a market outside sports and esports returns 404 not_found with
   * error.reason=market_out_of_scope (#27305); stop requesting it. Canonical since 2026-09-23; GET
   * /api/v1/insider-radar/{id} is its deprecated alias and keeps answering object: radar_flag.
   *
   * @returns Suspicious trade
   *
   * @throws {@link SuspiciousTrades.GetSuspiciousTradeError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSuspiciousTrade(
    request: SuspiciousTrades.GetSuspiciousTradeRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1SuspiciousTradesResponseGetSuspiciousTrade, SuspiciousTrades.GetSuspiciousTradeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/suspicious-trades/{id}"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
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
        success: { kind: "json", schema: apiV1SuspiciousTradesResponseGetSuspiciousTradeInternalSchema },
        errorFactory: SuspiciousTrades.GetSuspiciousTradeError,
      },
      options,
    );
  }

  /**
   * Get suspicious trades
   *
   * @remarks
   * Stored trades whose recorded suspicion score meets the live flag threshold. Evidence contains
   * the scorer's stored signals. Cursor-paginated by suspicion score. mode=live (default) uses
   * fresh cached pages; mode=stable pins pagination to one published scoring generation and returns
   * cursor_expired when scores or filters change. Sports and esports markets only (#27305): a flag
   * on a market outside product scope is not listed, and the detail route answers it 404 not_found
   * with error.reason=market_out_of_scope. Canonical since 2026-09-23; GET /api/v1/insider-radar is
   * its deprecated alias.
   *
   * @returns Suspicious trades list
   *
   * @throws {@link SuspiciousTrades.ListSuspiciousTradesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSuspiciousTrades(
    request: SuspiciousTrades.ListSuspiciousTradesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV1SuspiciousTradesResponse, SuspiciousTrades.ListSuspiciousTradesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/suspicious-trades"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "min_suspicion", value: request.minSuspicion, schema: s.defaulted(s.float64(), 0) },
          { name: "severity", value: request.severity, schema: s.optional(s.lazy(() => severitySchema)) },
          { name: "mode", value: request.mode, schema: s.defaulted(modeSchema, Mode.Live) },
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
        success: { kind: "json", schema: apiV1SuspiciousTradesResponseInternalSchema },
        errorFactory: SuspiciousTrades.ListSuspiciousTradesError,
      },
      options,
    );
  }
}

export namespace SuspiciousTrades {
  export type GetSuspiciousTradeRequest = {
    /** Raw whale_alerts.id or rf_-prefixed suspicious trade id. */
    id: string;
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs.
     */
    xQueryValidation?: XQueryValidation;
    /**
     * Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with
     * an empty body.
     */
    ifNoneMatch?: string;
  };

  export class GetSuspiciousTradeError extends ApiError {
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
      | Declared<"apiErrorModel10", ApiErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSuspiciousTradeError> = [
      { on: 304, kind: "error304", decode: { kind: "empty" } },
      { on: 400, kind: "apiErrorModel", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 401, kind: "apiErrorModel2", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 402, kind: "apiErrorModel3", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 403, kind: "apiErrorModel4", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 404, kind: "apiErrorModel5", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 408, kind: "apiErrorModel6", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 423, kind: "apiErrorModel7", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 429, kind: "apiErrorModel8", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 500, kind: "apiErrorModel9", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 503, kind: "apiErrorModel10", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }

  export type ListSuspiciousTradesRequest = {
    /**
     * Maximum number of suspicious trades to return. Out-of-range values are clamped to 1..100.
     *
     * @default 20
     */
    limit?: number;
    /** Pagination cursor from previous response. */
    cursor?: string;
    /** Minimum suspicion score (0-100). The live flag floor of 60 also applies. @default 0 */
    minSuspicion?: number;
    /**
     * Compatible filter. flag selects live threshold crossings. watch returns no rows because no
     * live watch policy exists.
     */
    severity?: Severity;
    /**
     * Pagination mode. live (default) keeps the 120-second response cache; stable pins the walk to
     * one published scoring generation and binds the cursor to the limit and filters.
     *
     * @default Mode.Live
     */
    mode?: Mode;
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs.
     */
    xQueryValidation?: XQueryValidation;
    /**
     * Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with
     * an empty body.
     */
    ifNoneMatch?: string;
  };

  export const listSuspiciousTradesRequestSchema: Schema<ListSuspiciousTradesRequest> = s.lazySchema(() =>
    s.object<ListSuspiciousTradesRequest>({
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
      cursor: s.optional(s.string()),
      minSuspicion: s.defaulted(s.float64(), 0),
      severity: s.optional(s.lazy(() => severitySchema)),
      mode: s.defaulted(modeSchema, Mode.Live),
      xQueryValidation: s.optional(s.lazy(() => xQueryValidationSchema)),
      ifNoneMatch: s.optional(s.string()),
    }),
  );

  export class ListSuspiciousTradesError extends ApiError {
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

    static readonly errors: ErrorDecoders<ListSuspiciousTradesError> = [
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
