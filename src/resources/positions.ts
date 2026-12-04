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
  apiV1PositionsResponseInternalSchema,
  type ApiV1PositionsResponse,
} from "../models/api-v1-positions-response.js";
import { Consistency, consistencySchema } from "../models/consistency.js";
import { minGradeSchema, type MinGrade } from "../models/min-grade.js";
import { sideListPositionsSchema, type SideListPositions } from "../models/side-list-positions.js";
import { xQueryValidationSchema, type XQueryValidation } from "../models/xquery-validation.js";
import type { Servers } from "../servers.js";

/**
 * Current prediction-market position snapshots from backend-owned mirrors.
 */
export class Positions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List current positions (positions-board feed)
   *
   * @remarks
   * Returns the current positions-board feed backed by the wallet_positions mirror. Ordered by
   * current_value_usd DESC with deterministic (wallet, condition_id, outcome_index) tiebreakers.
   * Pre-reconcile rows (current_value_usd IS NULL) are excluded. Positions on resolved markets are
   * excluded: a position leaves the feed when its market resolves, so a condition_id read of a
   * resolved market returns no rows. Positions on markets outside sports and esports are excluded
   * on every read, the board and wallet reads included. Cursor-paginated. Every filter pushes into
   * SQL. Deep cursor pages cost the same as the first page: the value bounds and the cursor are
   * index conditions, so a page never rescans the feed from the top. With wallet, the same feed is
   * read for one wallet or a book of up to 25 wallets from each wallet's own ordered index range,
   * so the pages are that wallet's complete reconciled binary open positions on sports and esports
   * markets and the cost is the page, never the board. min_size defaults to 100 on the board read,
   * so a request with no wallet and no min_size drops positions valued under 100 USD; with wallet
   * it defaults to 0 instead. Send min_size=0 to include every reconciled position. What a wallet
   * read does not return: positions with shares at 0 (closed), positions on resolved markets
   * (redeemable or already redeemed), positions on markets outside sports and esports, rows the
   * reconciler has not valued yet (current_value_usd IS NULL), and non-binary outcomes; per-row
   * last_reconciled_at and freshness say how old each valuation is. Each row also carries additive
   * `exact` source atoms as decimal strings with unit, scale and basis metadata; parse those values
   * with decimal-safe arithmetic and do not reconstruct them from the display-safe numeric fields.
   * The response adds a top-level `data_quality` object beside `data`, with positions, trader, and
   * market groups owned by `wallet_positions.last_reconciled_at|updated_at`, `traders.last_synced`,
   * and `market_canonical.last_refreshed_at`. Its stored clocks are part of the ETag; `meta`
   * continues to hold transport cache facts.
   *
   * @returns Page of positions
   *
   * @throws {@link Positions.ListPositionsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPositions(
    request: Positions.ListPositionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV1PositionsResponse, Positions.ListPositionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/positions"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          {
            name: "consistency",
            value: request.consistency,
            schema: s.defaulted(consistencySchema, Consistency.Live),
          },
          { name: "min_size", value: request.minSize, schema: s.defaulted(s.float64(), 100) },
          { name: "category", value: request.category, schema: s.optional(s.string()) },
          { name: "condition_id", value: request.conditionId, schema: s.optional(s.string()) },
          { name: "wallet", value: request.wallet, schema: s.optional(s.array(s.string())) },
          { name: "wallet[]", value: request.walletQuery, schema: s.optional(s.array(s.string())) },
          { name: "min_grade", value: request.minGrade, schema: s.optional(s.lazy(() => minGradeSchema)) },
          { name: "side", value: request.side, schema: s.optional(s.lazy(() => sideListPositionsSchema)) },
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
        success: { kind: "json", schema: apiV1PositionsResponseInternalSchema },
        errorFactory: Positions.ListPositionsError,
      },
      options,
    );
  }
}

export namespace Positions {
  export type ListPositionsRequest = {
    /**
     * Maximum number of current positions to return. Out-of-range values are clamped to 1..100.
     *
     * @default 20
     */
    limit?: number;
    /** Pagination cursor from previous response's next_cursor. */
    cursor?: string;
    /**
     * live (default) reads the current value-ordered board. snapshot requires wallet and freezes up
     * to 500 matching rows and 2 MB for up to five minutes. Keep consistency=snapshot and the same
     * effective filters on every page; changing filters returns 400. A new first page from the same
     * API key replaces its prior snapshot; replacement or expiry returns cursor_expired.
     *
     * @default Consistency.Live
     */
    consistency?: Consistency;
    /**
     * Minimum current position value in USD. Defaults to 100 when omitted, or to 0 when wallet is
     * present; send 0 to include every reconciled position.
     *
     * @default 100
     */
    minSize?: number;
    /**
     * Exact match against provider-backed market_canonical.category. Sports and esports only
     * (#27311): a category outside them returns 400 bad_request with param category and names the
     * accepted buckets.
     */
    category?: string;
    /**
     * Scope to one market. Accepts the raw provider condition_id or the mkt_-prefixed market id
     * emitted by V1 responses. Combine with min_size=0 for every reconciled position in that
     * market; an unknown id or a resolved market returns []. A market outside sports and esports
     * returns 404 not_found with error.reason=market_out_of_scope (#27311). Without condition_id
     * the board and wallet reads list sports and esports markets only.
     */
    conditionId?: string;
    /**
     * Scope to one wallet or a book of wallets (repeatable, up to 25 per request; comma-separated
     * values inside one occurrence also work). Each value is a wallet address, a known username, or
     * a trd_-prefixed trader id, resolved like /api/v1/trader/{address}. The response keeps the
     * board's order and cursor, so pages of a book interleave wallets by current_value_usd. An
     * address this API has never tracked returns its mirror rows or an empty list; a username or
     * trader id that resolves to nothing is a 404 naming wallet; more than 25 values is a 400.
     * min_size defaults to 0 when wallet is present.
     */
    wallet?: string[];
    /** Backward-compatible bracket alias for wallet. Repeatable; same values and limits. */
    walletQuery?: string[];
    /** Minimum trader grade allowlist. `A` matches S and A; `B` matches S, A, B; etc. */
    minGrade?: MinGrade;
    /**
     * Filter by the binary outcome side. `yes` maps to outcome_index=0, `no` to outcome_index=1.
     */
    side?: SideListPositions;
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

  export const listPositionsRequestSchema: Schema<ListPositionsRequest> = s.lazySchema(() =>
    s.object<ListPositionsRequest>({
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
      cursor: s.optional(s.string()),
      consistency: s.defaulted(consistencySchema, Consistency.Live),
      minSize: s.defaulted(s.float64(), 100),
      category: s.optional(s.string()),
      conditionId: s.optional(s.string()),
      wallet: s.optional(s.array(s.string()).check(s.maxLength(25))),
      walletQuery: s.optional(s.array(s.string()).check(s.maxLength(25))),
      minGrade: s.optional(s.lazy(() => minGradeSchema)),
      side: s.optional(s.lazy(() => sideListPositionsSchema)),
      xQueryValidation: s.optional(s.lazy(() => xQueryValidationSchema)),
      ifNoneMatch: s.optional(s.string()),
    }),
  );

  export class ListPositionsError extends ApiError {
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

    static readonly errors: ErrorDecoders<ListPositionsError> = [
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
