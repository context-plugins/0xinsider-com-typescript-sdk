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
  apiV1LargeTradesCounterpartiesExecutionsMakersResponseInternalSchema,
  type ApiV1LargeTradesCounterpartiesExecutionsMakersResponse,
} from "../models/api-v1-large-trades-counterparties-executions-makers-response.js";
import {
  apiV1LargeTradesCounterpartiesExecutionsResponseInternalSchema,
  type ApiV1LargeTradesCounterpartiesExecutionsResponse,
} from "../models/api-v1-large-trades-counterparties-executions-response.js";
import {
  apiV1LargeTradesHistoryResponseInternalSchema,
  type ApiV1LargeTradesHistoryResponse,
} from "../models/api-v1-large-trades-history-response.js";
import {
  apiV1LargeTradesResponseGetLargeTradeInternalSchema,
  type ApiV1LargeTradesResponseGetLargeTrade,
} from "../models/api-v1-large-trades-response-get-large-trade.js";
import {
  apiV1LargeTradesResponseInternalSchema,
  type ApiV1LargeTradesResponse,
} from "../models/api-v1-large-trades-response.js";
import {
  apiV1WhaleTradesCounterpartiesExecutionsMakersResponseInternalSchema,
  type ApiV1WhaleTradesCounterpartiesExecutionsMakersResponse,
} from "../models/api-v1-whale-trades-counterparties-executions-makers-response.js";
import {
  apiV1WhaleTradesCounterpartiesExecutionsResponseInternalSchema,
  type ApiV1WhaleTradesCounterpartiesExecutionsResponse,
} from "../models/api-v1-whale-trades-counterparties-executions-response.js";
import {
  apiV1WhaleTradesHistoryResponseInternalSchema,
  type ApiV1WhaleTradesHistoryResponse,
} from "../models/api-v1-whale-trades-history-response.js";
import {
  apiV1WhaleTradesResponseGetWhaleTradeInternalSchema,
  type ApiV1WhaleTradesResponseGetWhaleTrade,
} from "../models/api-v1-whale-trades-response-get-whale-trade.js";
import {
  apiV1WhaleTradesResponseInternalSchema,
  type ApiV1WhaleTradesResponse,
} from "../models/api-v1-whale-trades-response.js";
import { minGradeSchema, type MinGrade } from "../models/min-grade.js";
import { platformSchema, type Platform } from "../models/platform.js";
import {
  Sort0XinsiderComLargeTradesApi,
  sort0XinsiderComLargeTradesApiSchema,
} from "../models/sort0-xinsider-com-large-trades-api.js";
import { xQueryValidationSchema, type XQueryValidation } from "../models/xquery-validation.js";
import type { Servers } from "../servers.js";

/**
 * Recent and historical large trades.
 */
export class LargeTrades {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get large trade by ID
   *
   * @remarks
   * Returns one large trade by raw whale_alerts.id or the wt_-prefixed id emitted by list and
   * history responses.
   *
   * @returns Large trade
   *
   * @throws {@link LargeTrades.GetLargeTradeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLargeTrade(
    request: LargeTrades.GetLargeTradeRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1LargeTradesResponseGetLargeTrade, LargeTrades.GetLargeTradeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/large-trades/{id}"),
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
        success: { kind: "json", schema: apiV1LargeTradesResponseGetLargeTradeInternalSchema },
        errorFactory: LargeTrades.GetLargeTradeError,
      },
      options,
    );
  }

  /**
   * Get whale trade by ID
   *
   * @remarks
   * Returns one whale trade by raw whale_alerts.id or the wt_-prefixed id emitted by list and
   * history responses. Deprecated alias of GET /api/v1/large-trades/{id}, kept live until its
   * sunset on 2027-02-01 (#16304, #29351); every response carries `Deprecation: \@1790132400` (RFC
   * 9745, 2026-09-23T03:00:00Z) and a `Link` to the successor (`rel="successor-version"`) and to
   * the versioning policy (`rel="deprecation"`). `Sunset: Mon, 01 Feb 2027 00:00:00 GMT` (RFC 8594)
   * names that date, after which the path answers 410 Gone with error.code endpoint_retired.
   *
   * @returns Whale trade
   *
   * @throws {@link LargeTrades.GetWhaleTradeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  getWhaleTrade(
    request: LargeTrades.GetWhaleTradeRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1WhaleTradesResponseGetWhaleTrade, LargeTrades.GetWhaleTradeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/whale-trades/{id}"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "If-None-Match", value: request.ifNoneMatch, schema: s.optional(s.string()) }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiV1WhaleTradesResponseGetWhaleTradeInternalSchema },
        errorFactory: LargeTrades.GetWhaleTradeError,
      },
      options,
    );
  }

  /**
   * Page counterparty executions
   *
   * @remarks
   * Returns a bounded execution page from the immutable snapshot emitted by large-trade detail. A
   * stale or changed snapshot returns a cursor-expired error so clients restart from detail.
   *
   * @returns Counterparty execution page
   *
   * @throws {@link LargeTrades.ListLargeTradeCounterpartyExecutionsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listLargeTradeCounterpartyExecutions(
    request: LargeTrades.ListLargeTradeCounterpartyExecutionsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiV1LargeTradesCounterpartiesExecutionsResponse,
    LargeTrades.ListLargeTradeCounterpartyExecutionsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/large-trades/{id}/counterparties/executions"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [
          { name: "snapshot_id", value: request.snapshotId, schema: s.string() },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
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
        success: { kind: "json", schema: apiV1LargeTradesCounterpartiesExecutionsResponseInternalSchema },
        errorFactory: LargeTrades.ListLargeTradeCounterpartyExecutionsError,
      },
      options,
    );
  }

  /**
   * Page maker counterparties
   *
   * @remarks
   * Returns a bounded maker-wallet page for one exact execution. Percentages keep the complete
   * execution denominator across pages.
   *
   * @returns Counterparty maker page
   *
   * @throws {@link LargeTrades.ListLargeTradeCounterpartyMakersError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listLargeTradeCounterpartyMakers(
    request: LargeTrades.ListLargeTradeCounterpartyMakersRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiV1LargeTradesCounterpartiesExecutionsMakersResponse,
    LargeTrades.ListLargeTradeCounterpartyMakersError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/large-trades/{id}/counterparties/executions/{execution_id}/makers",
        ),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [
          { name: "id", value: request.id, schema: s.string() },
          { name: "execution_id", value: request.executionId, schema: s.string() },
        ],
        query: [
          { name: "snapshot_id", value: request.snapshotId, schema: s.string() },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: apiV1LargeTradesCounterpartiesExecutionsMakersResponseInternalSchema,
        },
        errorFactory: LargeTrades.ListLargeTradeCounterpartyMakersError,
      },
      options,
    );
  }

  /**
   * Replay historical large trades
   *
   * @remarks
   * Returns historical large trades from local whale_alerts rows, not request-time provider
   * fetches. Filter by condition_id, trader, category, minimum grade, persisted suspicion,
   * platform, and RFC3339 from/to windows. All filters are pushed into SQL before LIMIT, every
   * request uses SQL-backed limit + 1 pagination, and results are ordered newest first by traded_at
   * desc, id desc. Metadata exposes local_replay source and best_effort completeness. Returns
   * trades on sports and esports markets only (#27430), across the whole archive: a stored trade on
   * any other market is left out before LIMIT. POINT IN TIME: signal_score, trader.grade and the
   * min_grade filter carry today's values on every row however old, so a backtest that selects by
   * them selects wallets on what they did after the trade. The point-in-time fields are
   * recorded_signal_score (from 2026-08-03T11:59Z; null before, and never backfilled, because the
   * trader statistics it reads at insert were not kept for older rows) and trader.grade_at_trade
   * with trader.grade_at_trade_status (from 2026-09-19T23:00Z; unknown before). CAPTURE RULES
   * changed over the archive's life: rows before 2026-02-02 are sparse (at most a few hundred a
   * month); from 2026-02-02 the floor was 3,000 USD (1.4% of rows through 2026-07-05 are smaller)
   * and trades at any price were kept; from 2026-07-06 a trade is kept at 10,000 USD or more (1,000
   * USD in earnings markets) and only when priced below 0.97 (0.99 in earnings markets). Pass
   * min_size=10000 for one size rule across the whole range; monthly row counts still follow the
   * sports calendar. Until 2026-07-17 one match could be stored twice, once per wallet: from
   * 2026-05-01 to 2026-07-17, 27.7% of rows at 10,000 USD or more share a transaction and market
   * with another stored wallet, almost always a Yes buyer and a No buyer filled against each other.
   * From 2026-07-18 a row is the taker's side only. Before 2026-05 the transaction hash is mostly
   * absent, so the share cannot be measured there. From 2026-09-23 a fill must ALSO be at least
   * 0.1% of its market's recorded traded volume, Polymarket's own share count, so a $10,000 print
   * that lands in a market which has already traded tens of millions of shares is no longer kept;
   * rows written before that date were not re-filtered. The response adds a top-level
   * `data_quality` object beside `data`, grouping alert, trade, trader, ranking, market, and volume
   * fields by their database writer. `whale_alerts.inserted_xid` is reported as unknown because it
   * is a transaction identifier rather than a timestamp. Its stored clocks are part of the ETag;
   * `meta` continues to hold transport cache facts.
   *
   * @returns Historical large trade replay
   *
   * @throws {@link LargeTrades.ListLargeTradeHistoryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listLargeTradeHistory(
    request: LargeTrades.ListLargeTradeHistoryRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV1LargeTradesHistoryResponse, LargeTrades.ListLargeTradeHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/large-trades/history"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "min_size", value: request.minSize, schema: s.defaulted(s.float64(), 5000) },
          { name: "condition_id", value: request.conditionId, schema: s.optional(s.string()) },
          { name: "trader", value: request.trader, schema: s.optional(s.string()) },
          { name: "category", value: request.category, schema: s.optional(s.string()) },
          { name: "min_grade", value: request.minGrade, schema: s.optional(s.lazy(() => minGradeSchema)) },
          { name: "suspicious_only", value: request.suspiciousOnly, schema: s.defaulted(s.boolean(), false) },
          { name: "platform", value: request.platform, schema: s.optional(s.lazy(() => platformSchema)) },
          { name: "from", value: request.from, schema: s.optional(s.dateTime()) },
          { name: "to", value: request.to, schema: s.optional(s.dateTime()) },
          {
            name: "min_market_volume_share",
            value: request.minMarketVolumeShare,
            schema: s.optional(s.float64()),
          },
          {
            name: "sort",
            value: request.sort,
            schema: s.defaulted(sort0XinsiderComLargeTradesApiSchema, Sort0XinsiderComLargeTradesApi.Recent),
          },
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
        success: { kind: "json", schema: apiV1LargeTradesHistoryResponseInternalSchema },
        errorFactory: LargeTrades.ListLargeTradeHistoryError,
      },
      options,
    );
  }

  /**
   * List large trades
   *
   * @remarks
   * Returns recent large trades with signal scoring and persisted suspicion facts. Filter by size,
   * category, trader grade, or persisted suspicion. Filters are applied before pagination, and
   * every request uses SQL-backed limit + 1 pagination so has_more and next_cursor reflect the
   * filtered result set. Cursor-paginated, newest first. Market categories come from
   * provider-backed market_canonical identity. Returns trades on sports and esports markets only
   * (#27430): a trade on any other market is not listed, not counted toward has_more, and not
   * returned by since. The response adds a top-level `data_quality` object beside `data`, grouping
   * alert, trade, trader, ranking, market, and volume fields by their database writer.
   * `whale_alerts.inserted_xid` is reported as unknown because it is a transaction identifier
   * rather than a timestamp. Its stored clocks are part of the ETag; `meta` continues to hold
   * transport cache facts. Pass since to poll for new trades: the answer holds only the trades
   * recorded after the one you name, and with If-None-Match a poll that finds none is 304 with an
   * empty body.
   *
   * @returns List of large trades
   *
   * @throws {@link LargeTrades.ListLargeTradesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listLargeTrades(
    request: LargeTrades.ListLargeTradesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV1LargeTradesResponse, LargeTrades.ListLargeTradesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/large-trades"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "min_size", value: request.minSize, schema: s.defaulted(s.float64(), 5000) },
          { name: "category", value: request.category, schema: s.optional(s.string()) },
          { name: "min_grade", value: request.minGrade, schema: s.optional(s.lazy(() => minGradeSchema)) },
          { name: "suspicious_only", value: request.suspiciousOnly, schema: s.defaulted(s.boolean(), false) },
          {
            name: "min_market_volume_share",
            value: request.minMarketVolumeShare,
            schema: s.optional(s.float64()),
          },
          {
            name: "sort",
            value: request.sort,
            schema: s.defaulted(sort0XinsiderComLargeTradesApiSchema, Sort0XinsiderComLargeTradesApi.Recent),
          },
          { name: "since", value: request.since, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "If-None-Match", value: request.ifNoneMatch, schema: s.optional(s.string()) }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiV1LargeTradesResponseInternalSchema },
        errorFactory: LargeTrades.ListLargeTradesError,
      },
      options,
    );
  }

  /**
   * Page counterparty executions
   *
   * @remarks
   * Returns a bounded execution page from the immutable snapshot emitted by whale-trade detail. A
   * stale or changed snapshot returns a cursor-expired error so clients restart from detail.
   * Deprecated alias of GET /api/v1/large-trades/{id}/counterparties/executions, kept live until
   * its sunset on 2027-02-01 (#16304, #29351); every response carries `Deprecation: \@1790132400`
   * (RFC 9745, 2026-09-23T03:00:00Z) and a `Link` to the successor (`rel="successor-version"`) and
   * to the versioning policy (`rel="deprecation"`). `Sunset: Mon, 01 Feb 2027 00:00:00 GMT` (RFC
   * 8594) names that date, after which the path answers 410 Gone with error.code endpoint_retired.
   *
   * @returns Counterparty execution page
   *
   * @throws {@link LargeTrades.ListWhaleTradeCounterpartyExecutionsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  listWhaleTradeCounterpartyExecutions(
    request: LargeTrades.ListWhaleTradeCounterpartyExecutionsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiV1WhaleTradesCounterpartiesExecutionsResponse,
    LargeTrades.ListWhaleTradeCounterpartyExecutionsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/whale-trades/{id}/counterparties/executions"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [
          { name: "snapshot_id", value: request.snapshotId, schema: s.string() },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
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
        success: { kind: "json", schema: apiV1WhaleTradesCounterpartiesExecutionsResponseInternalSchema },
        errorFactory: LargeTrades.ListWhaleTradeCounterpartyExecutionsError,
      },
      options,
    );
  }

  /**
   * Page maker counterparties
   *
   * @remarks
   * Returns a bounded maker-wallet page for one exact execution. Percentages keep the complete
   * execution denominator across pages. Deprecated alias of GET
   * /api/v1/large-trades/{id}/counterparties/executions/{execution_id}/makers, kept live until its
   * sunset on 2027-02-01 (#16304, #29351); every response carries `Deprecation: \@1790132400` (RFC
   * 9745, 2026-09-23T03:00:00Z) and a `Link` to the successor (`rel="successor-version"`) and to
   * the versioning policy (`rel="deprecation"`). `Sunset: Mon, 01 Feb 2027 00:00:00 GMT` (RFC 8594)
   * names that date, after which the path answers 410 Gone with error.code endpoint_retired.
   *
   * @returns Counterparty maker page
   *
   * @throws {@link LargeTrades.ListWhaleTradeCounterpartyMakersError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  listWhaleTradeCounterpartyMakers(
    request: LargeTrades.ListWhaleTradeCounterpartyMakersRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiV1WhaleTradesCounterpartiesExecutionsMakersResponse,
    LargeTrades.ListWhaleTradeCounterpartyMakersError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/api/v1/whale-trades/{id}/counterparties/executions/{execution_id}/makers",
        ),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [
          { name: "id", value: request.id, schema: s.string() },
          { name: "execution_id", value: request.executionId, schema: s.string() },
        ],
        query: [
          { name: "snapshot_id", value: request.snapshotId, schema: s.string() },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: apiV1WhaleTradesCounterpartiesExecutionsMakersResponseInternalSchema,
        },
        errorFactory: LargeTrades.ListWhaleTradeCounterpartyMakersError,
      },
      options,
    );
  }

  /**
   * Replay historical whale trades
   *
   * @remarks
   * Returns historical whale trades from local whale_alerts rows, not request-time provider
   * fetches. Filter by condition_id, trader, category, minimum grade, persisted suspicion,
   * platform, and RFC3339 from/to windows. All filters are pushed into SQL before LIMIT, every
   * request uses SQL-backed limit + 1 pagination, and results are ordered newest first by traded_at
   * desc, id desc. Metadata exposes local_replay source and best_effort completeness. Returns
   * trades on sports and esports markets only (#27430), across the whole archive: a stored trade on
   * any other market is left out before LIMIT. Deprecated alias of GET
   * /api/v1/large-trades/history, kept live until its sunset on 2027-02-01 (#16304, #29351); every
   * response carries `Deprecation: \@1790132400` (RFC 9745, 2026-09-23T03:00:00Z) and a `Link` to
   * the successor (`rel="successor-version"`) and to the versioning policy (`rel="deprecation"`).
   * `Sunset: Mon, 01 Feb 2027 00:00:00 GMT` (RFC 8594) names that date, after which the path
   * answers 410 Gone with error.code endpoint_retired. The response adds a top-level `data_quality`
   * object beside `data`, grouping alert, trade, trader, ranking, market, and volume fields by
   * their database writer. `whale_alerts.inserted_xid` is reported as unknown because it is a
   * transaction identifier rather than a timestamp. Its stored clocks are part of the ETag; `meta`
   * continues to hold transport cache facts.
   *
   * @returns Historical whale trade replay
   *
   * @throws {@link LargeTrades.ListWhaleTradeHistoryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  listWhaleTradeHistory(
    request: LargeTrades.ListWhaleTradeHistoryRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV1WhaleTradesHistoryResponse, LargeTrades.ListWhaleTradeHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/whale-trades/history"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "min_size", value: request.minSize, schema: s.defaulted(s.float64(), 5000) },
          { name: "condition_id", value: request.conditionId, schema: s.optional(s.string()) },
          { name: "trader", value: request.trader, schema: s.optional(s.string()) },
          { name: "category", value: request.category, schema: s.optional(s.string()) },
          { name: "min_grade", value: request.minGrade, schema: s.optional(s.lazy(() => minGradeSchema)) },
          { name: "suspicious_only", value: request.suspiciousOnly, schema: s.defaulted(s.boolean(), false) },
          { name: "platform", value: request.platform, schema: s.optional(s.lazy(() => platformSchema)) },
          { name: "from", value: request.from, schema: s.optional(s.dateTime()) },
          { name: "to", value: request.to, schema: s.optional(s.dateTime()) },
          {
            name: "min_market_volume_share",
            value: request.minMarketVolumeShare,
            schema: s.optional(s.float64()),
          },
          {
            name: "sort",
            value: request.sort,
            schema: s.defaulted(sort0XinsiderComLargeTradesApiSchema, Sort0XinsiderComLargeTradesApi.Recent),
          },
        ],
        headers: [{ name: "If-None-Match", value: request.ifNoneMatch, schema: s.optional(s.string()) }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiV1WhaleTradesHistoryResponseInternalSchema },
        errorFactory: LargeTrades.ListWhaleTradeHistoryError,
      },
      options,
    );
  }

  /**
   * List whale trades
   *
   * @remarks
   * Returns recent large trades with signal scoring and persisted suspicion facts. Filter by size,
   * category, trader grade, or persisted suspicion. Filters are applied before pagination, and
   * every request uses SQL-backed limit + 1 pagination so has_more and next_cursor reflect the
   * filtered result set. Cursor-paginated, newest first. Market categories come from
   * provider-backed market_canonical identity. Returns trades on sports and esports markets only
   * (#27430): a trade on any other market is not listed, not counted toward has_more, and not
   * returned by since. Deprecated alias of GET /api/v1/large-trades, kept live until its sunset on
   * 2027-02-01 (#16304, #29351); every response carries `Deprecation: \@1790132400` (RFC 9745,
   * 2026-09-23T03:00:00Z) and a `Link` to the successor (`rel="successor-version"`) and to the
   * versioning policy (`rel="deprecation"`). `Sunset: Mon, 01 Feb 2027 00:00:00 GMT` (RFC 8594)
   * names that date, after which the path answers 410 Gone with error.code endpoint_retired. The
   * response adds a top-level `data_quality` object beside `data`, grouping alert, trade, trader,
   * ranking, market, and volume fields by their database writer. `whale_alerts.inserted_xid` is
   * reported as unknown because it is a transaction identifier rather than a timestamp. Its stored
   * clocks are part of the ETag; `meta` continues to hold transport cache facts. Pass since to poll
   * for new trades: the answer holds only the trades recorded after the one you name, and with
   * If-None-Match a poll that finds none is 304 with an empty body.
   *
   * @returns List of whale trades
   *
   * @throws {@link LargeTrades.ListWhaleTradesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  listWhaleTrades(
    request: LargeTrades.ListWhaleTradesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV1WhaleTradesResponse, LargeTrades.ListWhaleTradesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/whale-trades"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "min_size", value: request.minSize, schema: s.defaulted(s.float64(), 5000) },
          { name: "category", value: request.category, schema: s.optional(s.string()) },
          { name: "min_grade", value: request.minGrade, schema: s.optional(s.lazy(() => minGradeSchema)) },
          { name: "suspicious_only", value: request.suspiciousOnly, schema: s.defaulted(s.boolean(), false) },
          {
            name: "min_market_volume_share",
            value: request.minMarketVolumeShare,
            schema: s.optional(s.float64()),
          },
          {
            name: "sort",
            value: request.sort,
            schema: s.defaulted(sort0XinsiderComLargeTradesApiSchema, Sort0XinsiderComLargeTradesApi.Recent),
          },
          { name: "since", value: request.since, schema: s.optional(s.string()) },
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
        success: { kind: "json", schema: apiV1WhaleTradesResponseInternalSchema },
        errorFactory: LargeTrades.ListWhaleTradesError,
      },
      options,
    );
  }
}

export namespace LargeTrades {
  export type GetLargeTradeRequest = {
    /** Raw whale_alerts.id or wt_-prefixed large trade id. */
    id: string;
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

  export class GetLargeTradeError extends ApiError {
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

    static readonly errors: ErrorDecoders<GetLargeTradeError> = [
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

  export type GetWhaleTradeRequest = {
    /** Raw whale_alerts.id or wt_-prefixed whale trade id. */
    id: string;
    /**
     * Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with
     * an empty body.
     */
    ifNoneMatch?: string;
  };

  export class GetWhaleTradeError extends ApiError {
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

    static readonly errors: ErrorDecoders<GetWhaleTradeError> = [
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

  export type ListLargeTradeCounterpartyExecutionsRequest = {
    /** Large trade ID. Accepts wt_-prefixed or raw whale_alerts.id. */
    id: string;
    /** Counterparty snapshot ID from the large trade detail response. */
    snapshotId: string;
    /** Opaque cursor from the previous response's next_cursor. */
    cursor?: string;
    /**
     * Maximum number of counterparty execution rows to return. Out-of-range values are clamped to
     * 1..100.
     *
     * @default 100
     */
    limit?: number;
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
  };

  export const listLargeTradeCounterpartyExecutionsRequestSchema: Schema<ListLargeTradeCounterpartyExecutionsRequest> =
    s.lazySchema(() =>
      s.object<ListLargeTradeCounterpartyExecutionsRequest>({
        id: s.string(),
        snapshotId: s.string(),
        cursor: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 100),
        xQueryValidation: s.optional(s.lazy(() => xQueryValidationSchema)),
      }),
    );

  export class ListLargeTradeCounterpartyExecutionsError extends ApiError {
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
      | Undeclared;

    static readonly errors: ErrorDecoders<ListLargeTradeCounterpartyExecutionsError> = [
      { on: 304, kind: "error304", decode: { kind: "empty" } },
      { on: 400, kind: "apiErrorModel", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 401, kind: "apiErrorModel2", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 402, kind: "apiErrorModel3", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 403, kind: "apiErrorModel4", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 404, kind: "apiErrorModel5", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 429, kind: "apiErrorModel6", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 500, kind: "apiErrorModel7", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 503, kind: "apiErrorModel8", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }

  export type ListLargeTradeCounterpartyMakersRequest = {
    /** Large trade ID. Accepts wt_-prefixed or raw whale_alerts.id. */
    id: string;
    /** Counterparty execution ID from the parent response. */
    executionId: string;
    /** Counterparty snapshot ID from the large trade detail response. */
    snapshotId: string;
    /** Opaque cursor from the previous response's next_cursor. */
    cursor?: string;
    /**
     * Maximum number of maker rows to return. Out-of-range values are clamped to 1..100.
     *
     * @default 100
     */
    limit?: number;
  };

  export const listLargeTradeCounterpartyMakersRequestSchema: Schema<ListLargeTradeCounterpartyMakersRequest> =
    s.lazySchema(() =>
      s.object<ListLargeTradeCounterpartyMakersRequest>({
        id: s.string(),
        executionId: s.string(),
        snapshotId: s.string(),
        cursor: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 100),
      }),
    );

  export class ListLargeTradeCounterpartyMakersError extends ApiError {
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
      | Undeclared;

    static readonly errors: ErrorDecoders<ListLargeTradeCounterpartyMakersError> = [
      { on: 304, kind: "error304", decode: { kind: "empty" } },
      { on: 400, kind: "apiErrorModel", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 401, kind: "apiErrorModel2", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 402, kind: "apiErrorModel3", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 403, kind: "apiErrorModel4", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 404, kind: "apiErrorModel5", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 429, kind: "apiErrorModel6", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 500, kind: "apiErrorModel7", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 503, kind: "apiErrorModel8", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }

  export type ListLargeTradeHistoryRequest = {
    /**
     * Maximum number of historical large trades to return. Out-of-range values are clamped to
     * 1..100.
     *
     * @default 20
     */
    limit?: number;
    /**
     * Pagination cursor from previous response's next_cursor. Prefix: wth_. URL-encode when
     * replaying as a query parameter.
     */
    cursor?: string;
    /**
     * Minimum trade size in USD. The capture floor was 3,000 USD before 2026-07-06 and 10,000 USD
     * from then (1,000 USD in earnings markets), so 10000 gives one size rule across the whole
     * archive. From 2026-09-23 a fill must also be at least 0.1% of its market's recorded traded
     * volume (Polymarket's own share count); rows written before that date were not re-filtered.
     *
     * @default 5000
     */
    minSize?: number;
    /** Exact raw provider condition_id. Unknown markets return an empty list. */
    conditionId?: string;
    /**
     * Trader wallet address, timestamp-suffixed wallet alias, username, or trd_-prefixed trader ID,
     * resolved against the traders table. Unknown traders return an empty list.
     */
    trader?: string;
    /**
     * Filter by market category (case-insensitive). A canonical bucket name (e.g. Basketball)
     * matches every provider member that folds into it (NBA, WNBA, NCAAB); a raw provider value
     * also resolves to its bucket. Sports and esports only (#27430): a category outside them
     * returns 400 bad_request with param category and names the accepted buckets.
     */
    category?: string;
    /**
     * Minimum trader grade as of today (trader.grade), not at trade time. On a historical window it
     * selects wallets by a grade they may have earned after the trade; for a point-in-time rule
     * filter on trader.grade_at_trade instead. A means S or A, B means S, A or B.
     */
    minGrade?: MinGrade;
    /**
     * When true, return only rows with persisted suspicion_score >= 60. The filter is applied
     * before SQL-backed limit + 1 pagination.
     *
     * @default false
     */
    suspiciousOnly?: boolean;
    /** Filter by whale_alerts.platform. all is equivalent to omitted. */
    platform?: Platform;
    /** Inclusive RFC3339 lower bound on whale_alerts.traded_at. */
    from?: Date;
    /**
     * Exclusive RFC3339 upper bound on whale_alerts.traded_at. Must be after from when both are
     * present.
     */
    to?: Date;
    /**
     * Keep only trades whose market_volume_share is known and at least this. A fraction, not a
     * percent: 0.01 is one percent of the market's traded volume. A trade whose share is
     * unavailable is never returned by a non-zero value, because an unavailable share cannot be
     * said to clear a floor.
     */
    minMarketVolumeShare?: number;
    /**
     * Order of the returned page. recent is newest first and is the default. market_volume_share
     * ranks by each trade's share of its market's traded volume, biggest first, with a trade whose
     * share is unavailable last. That ranking reads from, or the last 30 days when from is omitted,
     * for the same reason. A cursor is bound to the order it was minted in, so a continuation
     * cannot cross from one order into the other.
     *
     * @default Sort0XinsiderComLargeTradesApi.Recent
     */
    sort?: Sort0XinsiderComLargeTradesApi;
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

  export const listLargeTradeHistoryRequestSchema: Schema<ListLargeTradeHistoryRequest> = s.lazySchema(() =>
    s.object<ListLargeTradeHistoryRequest>({
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
      cursor: s.optional(s.string()),
      minSize: s.defaulted(s.float64(), 5000),
      conditionId: s.optional(s.string()),
      trader: s.optional(s.string()),
      category: s.optional(s.string()),
      minGrade: s.optional(s.lazy(() => minGradeSchema)),
      suspiciousOnly: s.defaulted(s.boolean(), false),
      platform: s.optional(s.lazy(() => platformSchema)),
      from: s.optional(s.dateTime()),
      to: s.optional(s.dateTime()),
      minMarketVolumeShare: s.optional(s.float64().check(s.gte(0), s.lte(1))),
      sort: s.defaulted(sort0XinsiderComLargeTradesApiSchema, Sort0XinsiderComLargeTradesApi.Recent),
      xQueryValidation: s.optional(s.lazy(() => xQueryValidationSchema)),
      ifNoneMatch: s.optional(s.string()),
    }),
  );

  export class ListLargeTradeHistoryError extends ApiError {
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

    static readonly errors: ErrorDecoders<ListLargeTradeHistoryError> = [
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

  export type ListLargeTradesRequest = {
    /**
     * Maximum number of recent large trades to return. Out-of-range values are clamped to 1..100.
     *
     * @default 20
     */
    limit?: number;
    /** Pagination cursor from previous response's next_cursor. */
    cursor?: string;
    /** Minimum trade size in USD. @default 5000 */
    minSize?: number;
    /**
     * Filter by market category (case-insensitive). A canonical bucket name (e.g. Basketball)
     * matches every provider member that folds into it (NBA, WNBA, NCAAB); a raw provider value
     * also resolves to its bucket. Sports and esports only (#27430): a category outside them
     * returns 400 bad_request with param category and names the accepted buckets.
     */
    category?: string;
    /** Minimum trader grade. */
    minGrade?: MinGrade;
    /**
     * When true, return only rows with persisted suspicion_score >= 60. The filter is applied
     * before SQL-backed limit + 1 pagination.
     *
     * @default false
     */
    suspiciousOnly?: boolean;
    /**
     * Keep only trades whose market_volume_share is known and at least this. A fraction, not a
     * percent: 0.01 is one percent of the market's traded volume. A trade whose share is
     * unavailable is never returned by a non-zero value, because an unavailable share cannot be
     * said to clear a floor.
     */
    minMarketVolumeShare?: number;
    /**
     * Order of the returned page. recent is newest first and is the default. market_volume_share
     * ranks by each trade's share of its market's traded volume, biggest first, with a trade whose
     * share is unavailable last. That ranking reads the last 30 days, because the share is computed
     * for each request and an unbounded ranking cannot be served inside the documented latency
     * budget. A cursor is bound to the order it was minted in, so a continuation cannot cross from
     * one order into the other.
     *
     * @default Sort0XinsiderComLargeTradesApi.Recent
     */
    sort?: Sort0XinsiderComLargeTradesApi;
    /**
     * Return only the trades recorded after this one. Pass the id of a large trade this API
     * returned (wt_<n>, or the bare integer). The answer keeps the list shape and newest-first
     * order, and next_cursor pages within it. After means commit order: a trade recorded late with
     * an earlier traded_at is still returned, and a trade whose write has not committed yet is
     * returned on a later poll, never skipped. To poll, send the id of the first trade on the first
     * page of your last answer that had trades, with If-None-Match set to the ETag you last
     * received; when nothing new was recorded the answer is 304 with an empty body. A late trade
     * can come back once, so deduplicate on id. Only with sort=recent. An id that names no trade,
     * or one more than 10000 trades behind the newest, answers 400 with error.param since; request
     * the list without since and continue from its first trade.
     */
    since?: string;
    /**
     * Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with
     * an empty body.
     */
    ifNoneMatch?: string;
  };

  export const listLargeTradesRequestSchema: Schema<ListLargeTradesRequest> = s.lazySchema(() =>
    s.object<ListLargeTradesRequest>({
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
      cursor: s.optional(s.string()),
      minSize: s.defaulted(s.float64(), 5000),
      category: s.optional(s.string()),
      minGrade: s.optional(s.lazy(() => minGradeSchema)),
      suspiciousOnly: s.defaulted(s.boolean(), false),
      minMarketVolumeShare: s.optional(s.float64().check(s.gte(0), s.lte(1))),
      sort: s.defaulted(sort0XinsiderComLargeTradesApiSchema, Sort0XinsiderComLargeTradesApi.Recent),
      since: s.optional(s.string()),
      ifNoneMatch: s.optional(s.string()),
    }),
  );

  export class ListLargeTradesError extends ApiError {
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

    static readonly errors: ErrorDecoders<ListLargeTradesError> = [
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

  export type ListWhaleTradeCounterpartyExecutionsRequest = {
    /** Whale trade ID. Accepts wt_-prefixed or raw whale_alerts.id. */
    id: string;
    /** Counterparty snapshot ID from the whale trade detail response. */
    snapshotId: string;
    /** Opaque cursor from the previous response's next_cursor. */
    cursor?: string;
    /**
     * Maximum number of counterparty execution rows to return. Out-of-range values are clamped to
     * 1..100.
     *
     * @default 100
     */
    limit?: number;
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
  };

  export const listWhaleTradeCounterpartyExecutionsRequestSchema: Schema<ListWhaleTradeCounterpartyExecutionsRequest> =
    s.lazySchema(() =>
      s.object<ListWhaleTradeCounterpartyExecutionsRequest>({
        id: s.string(),
        snapshotId: s.string(),
        cursor: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 100),
        xQueryValidation: s.optional(s.lazy(() => xQueryValidationSchema)),
      }),
    );

  export class ListWhaleTradeCounterpartyExecutionsError extends ApiError {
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
      | Undeclared;

    static readonly errors: ErrorDecoders<ListWhaleTradeCounterpartyExecutionsError> = [
      { on: 304, kind: "error304", decode: { kind: "empty" } },
      { on: 400, kind: "apiErrorModel", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 401, kind: "apiErrorModel2", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 402, kind: "apiErrorModel3", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 403, kind: "apiErrorModel4", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 404, kind: "apiErrorModel5", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 429, kind: "apiErrorModel6", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 500, kind: "apiErrorModel7", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 503, kind: "apiErrorModel8", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }

  export type ListWhaleTradeCounterpartyMakersRequest = {
    /** Whale trade ID. Accepts wt_-prefixed or raw whale_alerts.id. */
    id: string;
    /** Counterparty execution ID from the parent response. */
    executionId: string;
    /** Counterparty snapshot ID from the whale trade detail response. */
    snapshotId: string;
    /** Opaque cursor from the previous response's next_cursor. */
    cursor?: string;
    /**
     * Maximum number of maker rows to return. Out-of-range values are clamped to 1..100.
     *
     * @default 100
     */
    limit?: number;
  };

  export const listWhaleTradeCounterpartyMakersRequestSchema: Schema<ListWhaleTradeCounterpartyMakersRequest> =
    s.lazySchema(() =>
      s.object<ListWhaleTradeCounterpartyMakersRequest>({
        id: s.string(),
        executionId: s.string(),
        snapshotId: s.string(),
        cursor: s.optional(s.string()),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 100),
      }),
    );

  export class ListWhaleTradeCounterpartyMakersError extends ApiError {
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
      | Undeclared;

    static readonly errors: ErrorDecoders<ListWhaleTradeCounterpartyMakersError> = [
      { on: 304, kind: "error304", decode: { kind: "empty" } },
      { on: 400, kind: "apiErrorModel", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 401, kind: "apiErrorModel2", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 402, kind: "apiErrorModel3", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 403, kind: "apiErrorModel4", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 404, kind: "apiErrorModel5", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 429, kind: "apiErrorModel6", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 500, kind: "apiErrorModel7", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 503, kind: "apiErrorModel8", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }

  export type ListWhaleTradeHistoryRequest = {
    /**
     * Maximum number of historical large trades to return. Out-of-range values are clamped to
     * 1..100.
     *
     * @default 20
     */
    limit?: number;
    /**
     * Pagination cursor from previous response's next_cursor. Prefix: wth_. URL-encode when
     * replaying as a query parameter.
     */
    cursor?: string;
    /** Minimum trade size in USD. @default 5000 */
    minSize?: number;
    /** Exact raw provider condition_id. Unknown markets return an empty list. */
    conditionId?: string;
    /**
     * Trader wallet address, timestamp-suffixed wallet alias, or username resolved against the
     * traders table. Unknown traders return an empty list.
     */
    trader?: string;
    /**
     * Filter by market category (case-insensitive). A canonical bucket name (e.g. Basketball)
     * matches every provider member that folds into it (NBA, WNBA, NCAAB); a raw provider value
     * also resolves to its bucket. Sports and esports only (#27430): a category outside them
     * returns 400 bad_request with param category and names the accepted buckets.
     */
    category?: string;
    /** Minimum trader grade. */
    minGrade?: MinGrade;
    /**
     * When true, return only rows with persisted suspicion_score >= 60. The filter is applied
     * before SQL-backed limit + 1 pagination.
     *
     * @default false
     */
    suspiciousOnly?: boolean;
    /** Filter by whale_alerts.platform. all is equivalent to omitted. */
    platform?: Platform;
    /** Inclusive RFC3339 lower bound on whale_alerts.traded_at. */
    from?: Date;
    /**
     * Exclusive RFC3339 upper bound on whale_alerts.traded_at. Must be after from when both are
     * present.
     */
    to?: Date;
    /**
     * Keep only trades whose market_volume_share is known and at least this. A fraction, not a
     * percent: 0.01 is one percent of the market's traded volume. A trade whose share is
     * unavailable is never returned by a non-zero value, because an unavailable share cannot be
     * said to clear a floor.
     */
    minMarketVolumeShare?: number;
    /**
     * Order of the returned page. recent is newest first and is the default. market_volume_share
     * ranks by each trade's share of its market's traded volume, biggest first, with a trade whose
     * share is unavailable last. That ranking reads from, or the last 30 days when from is omitted,
     * for the same reason. A cursor is bound to the order it was minted in, so a continuation
     * cannot cross from one order into the other.
     *
     * @default Sort0XinsiderComLargeTradesApi.Recent
     */
    sort?: Sort0XinsiderComLargeTradesApi;
    /**
     * Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with
     * an empty body.
     */
    ifNoneMatch?: string;
  };

  export const listWhaleTradeHistoryRequestSchema: Schema<ListWhaleTradeHistoryRequest> = s.lazySchema(() =>
    s.object<ListWhaleTradeHistoryRequest>({
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
      cursor: s.optional(s.string()),
      minSize: s.defaulted(s.float64(), 5000),
      conditionId: s.optional(s.string()),
      trader: s.optional(s.string()),
      category: s.optional(s.string()),
      minGrade: s.optional(s.lazy(() => minGradeSchema)),
      suspiciousOnly: s.defaulted(s.boolean(), false),
      platform: s.optional(s.lazy(() => platformSchema)),
      from: s.optional(s.dateTime()),
      to: s.optional(s.dateTime()),
      minMarketVolumeShare: s.optional(s.float64().check(s.gte(0), s.lte(1))),
      sort: s.defaulted(sort0XinsiderComLargeTradesApiSchema, Sort0XinsiderComLargeTradesApi.Recent),
      ifNoneMatch: s.optional(s.string()),
    }),
  );

  export class ListWhaleTradeHistoryError extends ApiError {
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

    static readonly errors: ErrorDecoders<ListWhaleTradeHistoryError> = [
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

  export type ListWhaleTradesRequest = {
    /**
     * Maximum number of recent large trades to return. Out-of-range values are clamped to 1..100.
     *
     * @default 20
     */
    limit?: number;
    /** Pagination cursor from previous response's next_cursor. */
    cursor?: string;
    /** Minimum trade size in USD. @default 5000 */
    minSize?: number;
    /**
     * Filter by market category (case-insensitive). A canonical bucket name (e.g. Basketball)
     * matches every provider member that folds into it (NBA, WNBA, NCAAB); a raw provider value
     * also resolves to its bucket. Sports and esports only (#27430): a category outside them
     * returns 400 bad_request with param category and names the accepted buckets.
     */
    category?: string;
    /** Minimum trader grade as of today (trader.grade). A means S or A, B means S, A or B. */
    minGrade?: MinGrade;
    /**
     * When true, return only rows with persisted suspicion_score >= 60. The filter is applied
     * before SQL-backed limit + 1 pagination.
     *
     * @default false
     */
    suspiciousOnly?: boolean;
    /**
     * Keep only trades whose market_volume_share is known and at least this. A fraction, not a
     * percent: 0.01 is one percent of the market's traded volume. A trade whose share is
     * unavailable is never returned by a non-zero value, because an unavailable share cannot be
     * said to clear a floor.
     */
    minMarketVolumeShare?: number;
    /**
     * Order of the returned page. recent is newest first and is the default. market_volume_share
     * ranks by each trade's share of its market's traded volume, biggest first, with a trade whose
     * share is unavailable last. That ranking reads the last 30 days, because the share is computed
     * for each request and an unbounded ranking cannot be served inside the documented latency
     * budget. A cursor is bound to the order it was minted in, so a continuation cannot cross from
     * one order into the other.
     *
     * @default Sort0XinsiderComLargeTradesApi.Recent
     */
    sort?: Sort0XinsiderComLargeTradesApi;
    /**
     * Return only the trades recorded after this one. Pass the id of a large trade this API
     * returned (wt_<n>, or the bare integer). The answer keeps the list shape and newest-first
     * order, and next_cursor pages within it. After means commit order: a trade recorded late with
     * an earlier traded_at is still returned, and a trade whose write has not committed yet is
     * returned on a later poll, never skipped. To poll, send the id of the first trade on the first
     * page of your last answer that had trades, with If-None-Match set to the ETag you last
     * received; when nothing new was recorded the answer is 304 with an empty body. A late trade
     * can come back once, so deduplicate on id. Only with sort=recent. An id that names no trade,
     * or one more than 10000 trades behind the newest, answers 400 with error.param since; request
     * the list without since and continue from its first trade.
     */
    since?: string;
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

  export const listWhaleTradesRequestSchema: Schema<ListWhaleTradesRequest> = s.lazySchema(() =>
    s.object<ListWhaleTradesRequest>({
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
      cursor: s.optional(s.string()),
      minSize: s.defaulted(s.float64(), 5000),
      category: s.optional(s.string()),
      minGrade: s.optional(s.lazy(() => minGradeSchema)),
      suspiciousOnly: s.defaulted(s.boolean(), false),
      minMarketVolumeShare: s.optional(s.float64().check(s.gte(0), s.lte(1))),
      sort: s.defaulted(sort0XinsiderComLargeTradesApiSchema, Sort0XinsiderComLargeTradesApi.Recent),
      since: s.optional(s.string()),
      xQueryValidation: s.optional(s.lazy(() => xQueryValidationSchema)),
      ifNoneMatch: s.optional(s.string()),
    }),
  );

  export class ListWhaleTradesError extends ApiError {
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

    static readonly errors: ErrorDecoders<ListWhaleTradesError> = [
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
