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
import { comboFillsResponseInternalSchema, type ComboFillsResponse } from "../models/combo-fills-response.js";
import { comboResponseInternalSchema, type ComboResponse } from "../models/combo-response.js";
import {
  combosSummaryResponseInternalSchema,
  type CombosSummaryResponse,
} from "../models/combos-summary-response.js";
import { Sort, sortSchema } from "../models/sort.js";
import { windowSchema, type Window } from "../models/window.js";
import { xQueryValidationSchema, type XQueryValidation } from "../models/xquery-validation.js";
import type { Servers } from "../servers.js";

/**
 * Polymarket multi-leg combo fills, details, and live counts.
 */
export class Combos {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get combo detail
   *
   * @remarks
   * Returns one Polymarket combo with its legs, conjunction result, all-time trade totals, newest
   * 100 taker fills, lifecycle totals, and ingest coverage. Requires an active Pro or Max API key.
   * Detail retains execution history above the listing price cap. A malformed combo ID returns 400;
   * an unknown well-formed ID returns 404. A combo with a leg outside sports and esports returns
   * 404 not_found with error.reason=market_out_of_scope (#27449). Null lifecycle or missing leg
   * facts remain unknown.
   *
   * @returns Get combo detail
   *
   * @throws {@link Combos.GetComboError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCombo(
    request: Combos.GetComboRequest,
    options?: RequestOptions,
  ): ApiPromise<ComboResponse, Combos.GetComboError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/combos/{condition_id}"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "condition_id", value: request.conditionId, schema: s.string() }],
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
        success: { kind: "json", schema: comboResponseInternalSchema },
        errorFactory: Combos.GetComboError,
      },
      options,
    );
  }

  /**
   * Get live combo count
   *
   * @remarks
   * Returns the stored count of traded combos whose YES conjunction remains pending, with its
   * computation timestamp. Sports and esports only (#27449): a combo with a leg outside them is not
   * counted. Requires an active Pro or Max API key. The count is refreshed by the ingest owner at
   * most every five minutes and cached for 60 seconds. A null live value is unknown, never zero.
   *
   * @returns Get live combo count
   *
   * @throws {@link Combos.GetCombosSummaryError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCombosSummary(
    request: Combos.GetCombosSummaryRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CombosSummaryResponse, Combos.GetCombosSummaryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/combos/summary"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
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
        success: { kind: "json", schema: combosSummaryResponseInternalSchema },
        errorFactory: Combos.GetCombosSummaryError,
      },
      options,
    );
  }

  /**
   * List combo fills
   *
   * @remarks
   * Returns live Polymarket combo taker fills with exact decimal-string economics, wallet
   * identities, grades, legs, conjunction results, and ingest coverage. Requires an active Pro or
   * Max API key. Listing includes executions with price at most 0.95; use combo detail for complete
   * history. Sports and esports only (#27449): a fill is listed only when every leg of its combo is
   * a sports or esports market; a combo with a leg on any other market never appears, and filters,
   * page sizes and continuations apply after that exclusion. Recent ordering uses an exclusive
   * cursor; largest and payout use offsets. Continuations are based on page fullness and may lead
   * to an empty final page.
   *
   * @returns List combo fills
   *
   * @throws {@link Combos.ListComboFillsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listComboFills(
    request: Combos.ListComboFillsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ComboFillsResponse, Combos.ListComboFillsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/combos/fills"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [
          { name: "result", value: request.result, schema: s.optional(s.string()) },
          { name: "legs", value: request.legs, schema: s.optional(s.string()) },
          { name: "min_stake", value: request.minStake, schema: s.defaulted(s.int(), 0) },
          { name: "min_multiplier", value: request.minMultiplier, schema: s.defaulted(s.int(), 0) },
          { name: "grades", value: request.grades, schema: s.optional(s.string()) },
          { name: "sports", value: request.sports, schema: s.optional(s.string()) },
          { name: "sort", value: request.sort, schema: s.defaulted(sortSchema, Sort.Recent) },
          { name: "window", value: request.window, schema: s.optional(s.lazy(() => windowSchema)) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 50) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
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
        success: { kind: "json", schema: comboFillsResponseInternalSchema },
        errorFactory: Combos.ListComboFillsError,
      },
      options,
    );
  }
}

export namespace Combos {
  export type GetComboRequest = {
    /**
     * Combo identifier: 0x followed by 62 lowercase hex characters. This differs from a binary
     * market condition ID.
     */
    conditionId: string;
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
    /** ETag from a prior response; a matching representation returns 304. */
    ifNoneMatch?: string;
  };

  export const getComboRequestSchema: Schema<GetComboRequest> = s.lazySchema(() =>
    s.object<GetComboRequest>({
      conditionId: s.string().check(s.pattern("^0x[0-9a-f]{62}$")),
      xQueryValidation: s.optional(s.lazy(() => xQueryValidationSchema)),
      ifNoneMatch: s.optional(s.string()),
    }),
  );

  export class GetComboError extends ApiError {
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

    static readonly errors: ErrorDecoders<GetComboError> = [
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
      { on: 404, kind: "apiErrorModel10", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }

  export type GetCombosSummaryRequest = {
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
    /** ETag from a prior response; a matching representation returns 304. */
    ifNoneMatch?: string;
  };

  export class GetCombosSummaryError extends ApiError {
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

    static readonly errors: ErrorDecoders<GetCombosSummaryError> = [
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

  export type ListComboFillsRequest = {
    /**
     * CSV of pending, won, or lost; all clears the filter. Unknown results appear only in
     * unfiltered lists.
     */
    result?: string;
    /** CSV of 2, 3, 4, or 5+; all clears the filter. A combo matches any named pick count. */
    legs?: string;
    /** Minimum collateral in whole USDC. @default 0 */
    minStake?: number;
    /**
     * 0 disables the filter; otherwise use 2..1000000. Minimum shares per dollar at execution.
     *
     * @default 0
     */
    minMultiplier?: number;
    /** CSV of S, A, B, C, D, F; all clears the filter. Ungraded wallets do not match. */
    grades?: string;
    /**
     * CSV of nfl, ncaaf, nba, wnba, baseball, hockey, soccer, tennis, table-tennis, esports, mma,
     * boxing, golf, cricket, f1, pickleball; all clears the filter. Matches when any leg belongs to
     * a selected sport.
     */
    sports?: string;
    /**
     * Recent is newest first; largest ranks collateral; payout ranks buy-fill shares and excludes
     * sells.
     *
     * @default Sort.Recent
     */
    sort?: Sort;
    /** Defaults to all for recent and 24h for largest or payout. */
    window?: Window;
    /** Page size. Integer values outside the range are clamped to 1..200. @default 50 */
    limit?: number;
    /**
     * Exclusive block_number:log_index cursor for recent only; send the returned next_cursor
     * unchanged.
     */
    cursor?: string;
    /** Offset for ranked largest or payout ordering; use returned next_offset. @default 0 */
    offset?: number;
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
    /** ETag from a prior response; a matching representation returns 304. */
    ifNoneMatch?: string;
  };

  export const listComboFillsRequestSchema: Schema<ListComboFillsRequest> = s.lazySchema(() =>
    s.object<ListComboFillsRequest>({
      result: s.optional(s.string()),
      legs: s.optional(s.string()),
      minStake: s.defaulted(s.int().check(s.gte(0), s.lte(1000000000)), 0),
      minMultiplier: s.defaulted(s.int().check(s.gte(0), s.lte(1000000)), 0),
      grades: s.optional(s.string()),
      sports: s.optional(s.string()),
      sort: s.defaulted(sortSchema, Sort.Recent),
      window: s.optional(s.lazy(() => windowSchema)),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(200)), 50),
      cursor: s.optional(s.string()),
      offset: s.defaulted(s.int().check(s.gte(0), s.lte(5000)), 0),
      xQueryValidation: s.optional(s.lazy(() => xQueryValidationSchema)),
      ifNoneMatch: s.optional(s.string()),
    }),
  );

  export class ListComboFillsError extends ApiError {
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

    static readonly errors: ErrorDecoders<ListComboFillsError> = [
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
