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
  apiV1LargePositionsResponseInternalSchema,
  type ApiV1LargePositionsResponse,
} from "../models/api-v1-large-positions-response.js";
import { minGradeSchema, type MinGrade } from "../models/min-grade.js";
import { xQueryValidationSchema, type XQueryValidation } from "../models/xquery-validation.js";
import type { Servers } from "../servers.js";

/**
 * Largest current open positions from graded traders (Polymarket-only).
 */
export class LargePositions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List large positions
   *
   * @remarks
   * Returns the largest current open positions from graded traders, value-descending, with opaque
   * cursor pagination. This is a change-detection feed, not a holder list: a row needs a current
   * value of at least 50,000 USD and a live detection in the last 24 hours, so a wallet that holds
   * a market without moving is not listed. For every graded holder of one market use GET
   * /api/v1/market/{condition_id}/holders. Polymarket-only by design: the large-positions scanner
   * filters platform = 'polymarket' (backend/crates/large-positions/src/scanner.rs), so only
   * Polymarket rows are scanned and an unknown condition_id filter returns an empty list (never
   * fabricated rows). Sports and esports markets only (#27305): a position on a market outside
   * product scope is not listed; a condition_id naming one returns 404 not_found with
   * error.reason=market_out_of_scope, and a category outside sports and esports returns 400
   * bad_request with param=category. The teaser cap that the internal product UI applies to
   * anonymous viewers does not apply here: the API key already proves an active Pro subscription
   * (wire tier `insider`), so authed API callers get full access.
   *
   * @returns Large positions list
   *
   * @throws {@link LargePositions.ListLargePositionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listLargePositions(
    request: LargePositions.ListLargePositionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV1LargePositionsResponse, LargePositions.ListLargePositionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/large-positions"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "min_size", value: request.minSize, schema: s.optional(s.float64()) },
          { name: "category", value: request.category, schema: s.optional(s.string()) },
          { name: "min_grade", value: request.minGrade, schema: s.optional(s.lazy(() => minGradeSchema)) },
          { name: "condition_id", value: request.conditionId, schema: s.optional(s.string()) },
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
        success: { kind: "json", schema: apiV1LargePositionsResponseInternalSchema },
        errorFactory: LargePositions.ListLargePositionsError,
      },
      options,
    );
  }
}

export namespace LargePositions {
  export type ListLargePositionsRequest = {
    /**
     * Maximum number of large positions to return. Out-of-range values are clamped to 1..100.
     *
     * @default 20
     */
    limit?: number;
    /** Opaque pagination cursor from a previous response. */
    cursor?: string;
    /**
     * Minimum position value in USD. Raises the feed's own floor of 50,000 USD; a smaller value
     * does not lower it.
     */
    minSize?: number;
    /**
     * One RFC 4180 CSV record of exact current provider-backed market_canonical.category values.
     * Legacy unquoted lists such as NBA,WNBA remain valid; values containing commas, quotes, or
     * newlines are CSV-quoted. Matching is case-insensitive. Malformed quoted input fails closed as
     * one unknown exact category. A value outside sports and esports returns 400 bad_request with
     * param=category (#27305), as on GET /api/v1/markets/explore.
     */
    category?: string;
    /**
     * Minimum trader grade. Matched against the trader.grade each row returns, the wallet's current
     * grade, so every row listed shows a grade at or above this floor.
     */
    minGrade?: MinGrade;
    /**
     * Scope to one market. Accepts the raw provider condition_id or the mkt_-prefixed market id
     * (round-trips a value from a list response). Must be 0x followed by 64 hexadecimal characters
     * after any mkt_ prefix is stripped; any other value returns 400. Polymarket-only; an unknown
     * but well-formed id returns []. A market outside sports and esports returns 404 not_found with
     * error.reason=market_out_of_scope (#27305).
     */
    conditionId?: string;
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
  };

  export const listLargePositionsRequestSchema: Schema<ListLargePositionsRequest> = s.lazySchema(() =>
    s.object<ListLargePositionsRequest>({
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
      cursor: s.optional(s.string()),
      minSize: s.optional(s.float64().check(s.gte(0))),
      category: s.optional(s.string()),
      minGrade: s.optional(s.lazy(() => minGradeSchema)),
      conditionId: s.optional(s.string()),
      xQueryValidation: s.optional(s.lazy(() => xQueryValidationSchema)),
    }),
  );

  export class ListLargePositionsError extends ApiError {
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

    static readonly errors: ErrorDecoders<ListLargePositionsError> = [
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
}
