import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { anyAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { apiErrorModelInternalSchema, type ApiErrorModel } from "../models/api-error-model.js";
import {
  apiV1DatasetsWhaleTradesRequestInternalSchema,
  type ApiV1DatasetsWhaleTradesRequest,
} from "../models/api-v1-datasets-whale-trades-request.js";
import {
  apiV1TraderCategoriesResponseInternalSchema,
  type ApiV1TraderCategoriesResponse,
} from "../models/api-v1-trader-categories-response.js";
import {
  apiV1TraderContextResponseInternalSchema,
  type ApiV1TraderContextResponse,
} from "../models/api-v1-trader-context-response.js";
import {
  apiV1TraderExportResponseInternalSchema,
  type ApiV1TraderExportResponse,
} from "../models/api-v1-trader-export-response.js";
import {
  apiV1TraderGradeAtResponseInternalSchema,
  type ApiV1TraderGradeAtResponse,
} from "../models/api-v1-trader-grade-at-response.js";
import {
  apiV1TraderPnlResponseInternalSchema,
  type ApiV1TraderPnlResponse,
} from "../models/api-v1-trader-pnl-response.js";
import {
  apiV1TraderPositionTimelineResponseInternalSchema,
  type ApiV1TraderPositionTimelineResponse,
} from "../models/api-v1-trader-position-timeline-response.js";
import {
  apiV1TraderResponseInternalSchema,
  type ApiV1TraderResponse,
} from "../models/api-v1-trader-response.js";
import {
  apiV1TradersBatchRequestInternalSchema,
  type ApiV1TradersBatchRequest,
} from "../models/api-v1-traders-batch-request.js";
import {
  apiV1TradersBatchResponseInternalSchema,
  type ApiV1TradersBatchResponse,
} from "../models/api-v1-traders-batch-response.js";
import {
  apiV1TradersPositionTimelineResponseInternalSchema,
  type ApiV1TradersPositionTimelineResponse,
} from "../models/api-v1-traders-position-timeline-response.js";
import { expandVariantKiupkcSchema, type ExpandVariantKiupkc } from "../models/expand-variant-kiupkc.js";
import {
  expand0XinsiderComTradersApiSchema,
  type Expand0XinsiderComTradersApi,
} from "../models/expand0-xinsider-com-traders-api.js";
import { Format, formatSchema } from "../models/format.js";
import { sectionSchema, type Section } from "../models/section.js";
import { sectionsSchema, type Sections } from "../models/sections.js";
import { traderExportJobInternalSchema, type TraderExportJob } from "../models/trader-export-job.js";
import { whaleDatasetJobInternalSchema, type WhaleDatasetJob } from "../models/whale-dataset-job.js";
import { xQueryValidationSchema, type XQueryValidation } from "../models/xquery-validation.js";
import type { Servers } from "../servers.js";

/**
 * Traders, batch lookups, timelines, and export readiness.
 */
export class Traders {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch traders
   *
   * @remarks
   * Returns traders for 1-25 wallet addresses or known usernames. Results preserve request order,
   * duplicate inputs return duplicate rows, and each item is charged one batch item unit before
   * execution. A wallet address this API does not track yet returns data with sync_status
   * "unknown", matching the single trader endpoint. A username, trd_ id or numeric trader id that
   * resolves to no trader is a per-item not_found error with error.param "traders", never an ok row
   * keyed on the input.
   *
   * @returns Ordered batch trader results
   *
   * @throws {@link Traders.BatchGetTradersError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchGetTraders(
    request: Traders.BatchGetTradersRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1TradersBatchResponse, Traders.BatchGetTradersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/traders/batch"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Query-Validation",
            value: request.xQueryValidation,
            schema: s.optional(s.lazy(() => xQueryValidationSchema)),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: apiV1TradersBatchRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: apiV1TradersBatchResponseInternalSchema },
        errorFactory: Traders.BatchGetTradersError,
      },
      options,
    );
  }

  /**
   * Cancel a trader export job
   *
   * @remarks
   * Cancels a submitted export and returns the job resource, the same shape the status route
   * returns. A queued job reads cancelled at once and no worker will start it. A running job reads
   * cancel_requested until the worker reaches its next safe point, then cancelled: the worker
   * checks every 5 seconds while it reads the snapshot and between upload parts, and once more at
   * the last point before the file is published; a storage request already in flight finishes first
   * (each is bounded at 120 seconds), and a partial upload is discarded. If the worker itself stops
   * first, the job reads cancelled as that worker shuts down for a deploy, and otherwise within a
   * minute of its 30-minute lease lapsing. A job a cancel can no longer reach is returned unchanged
   * with 200: once its upload is being completed it finishes as ready (or reconcile_required, then
   * ready or failed), and ready, failed, expired and cancelled jobs are terminal. A cancel never
   * deletes a ready file; compare status before and after. Repeating the request is safe: it
   * converges on the same state and never repeats a transition, so a client that lost the answer
   * can send it again or read the status route. While terminal is false, poll the status route
   * after poll_after_s. Quota is unchanged: the submit's reservation keeps counting toward the
   * per-user daily and per-address hourly export caps for its full window, as a failed export's
   * does, and a job its owner asked to cancel is never reused by a later submit, which reserves a
   * new job. Webhook endpoints subscribed to export_job_cancelled receive it when the job reaches
   * cancelled. An unknown job id, or a job owned by another account or submitted for another
   * trader, answers 404 exactly as the status route does.
   *
   * @returns The job after the cancel: cancelled, cancel_requested, or unchanged when a cancel can
   * no longer reach it.
   *
   * @throws {@link Traders.CancelTraderExportError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelTraderExport(
    request: Traders.CancelTraderExportRequest,
    options?: RequestOptions,
  ): ApiPromise<TraderExportJob, Traders.CancelTraderExportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/trader/{address}/export/cancel"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "address", value: request.address, schema: s.string() }],
        query: [{ name: "job_id", value: request.jobId, schema: s.int() }],
        headers: [
          {
            name: "X-Query-Validation",
            value: request.xQueryValidation,
            schema: s.optional(s.lazy(() => xQueryValidationSchema)),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: traderExportJobInternalSchema },
        errorFactory: Traders.CancelTraderExportError,
      },
      options,
    );
  }

  /**
   * Cancel a whale dataset job
   *
   * @remarks
   * Cancel queued jobs immediately and request running jobs stop at their next safe point.
   * Repeating cancel converges on the current state; cancellation after the completion fence leaves
   * the artifact ready. Paid export scope; jobs are private to the credential owner. Shares the
   * 20/day owner export quota and fair worker admission with trader exports; datasets also have a
   * combined 5/hour quota. Three worker attempts, 24-hour retention, no partial download;
   * cancellation consumes its reservation. Coverage is whale alerts, not all provider fills.
   *
   * @returns Owner-scoped dataset lifecycle and immutable manifest when ready.
   *
   * @throws {@link Traders.CancelWhaleDatasetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelWhaleDataset(
    request: Traders.CancelWhaleDatasetRequest,
    options?: RequestOptions,
  ): ApiPromise<WhaleDatasetJob, Traders.CancelWhaleDatasetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/datasets/whale-trades/{job_id}/cancel"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "job_id", value: request.jobId, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: whaleDatasetJobInternalSchema },
        errorFactory: Traders.CancelWhaleDatasetError,
      },
      options,
    );
  }

  /**
   * Download a finished trader export
   *
   * @remarks
   * Redirects (302) to a presigned URL lasting at most one hour and no later than the job's
   * expires_at for the finished export file while the job status is 'ready' and expires_at has not
   * passed. The file is gzip-compressed and served with the format's Content-Type
   * (application/json, application/x-ndjson, or text/csv). Returns 400 while the job is queued,
   * running, cancel_requested or reconciling (poll the status route first) and for a failed or
   * cancelled job (submit a new export); returns 410 with error.code not_found and error.reason
   * export_expired once the retention window has passed, less than one whole second remains when
   * signing, or the file has been retired, so the redirect never points at a file that is gone.
   *
   * @throws {@link Traders.DownloadTraderExportError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  downloadTraderExport(
    request: Traders.DownloadTraderExportRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Traders.DownloadTraderExportError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/trader/{address}/export/download"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "address", value: request.address, schema: s.string() }],
        query: [{ name: "job_id", value: request.jobId, schema: s.int() }],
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
        success: { kind: "empty" },
        errorFactory: Traders.DownloadTraderExportError,
      },
      options,
    );
  }

  /**
   * Download an immutable whale dataset
   *
   * @remarks
   * Download only a ready artifact; status handles failure and cancellation. Retired artifacts
   * return 410 at serving time. Paid export scope; jobs are private to the credential owner. Shares
   * the 20/day owner export quota and fair worker admission with trader exports; datasets also have
   * a combined 5/hour quota. Three worker attempts, 24-hour retention, no partial download;
   * cancellation consumes its reservation. Coverage is whale alerts, not all provider fills.
   *
   * @throws {@link Traders.DownloadWhaleDatasetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  downloadWhaleDataset(
    request: Traders.DownloadWhaleDatasetRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Traders.DownloadWhaleDatasetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/datasets/whale-trades/{job_id}/download"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "job_id", value: request.jobId, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Traders.DownloadWhaleDatasetError,
      },
      options,
    );
  }

  /**
   * Get a trader's position timeline for one market
   *
   * @remarks
   * Returns stored Polymarket fills for one tracked trader in one market, newest first, with
   * outcome-specific running_amount and running_avg_price including earlier stored fills before
   * pagination. Stored fills start 2026-07-17; the timeline returns no fill before that date. The
   * {address} segment accepts the same identity shapes as the plural alias: wallet, username,
   * trd_-prefixed trader id, bare integer traders.id, or \@username, resolved with precedence
   * \@username -> wallet -> trd_ -> integer -> username. A leading \@ resolves the rest as a
   * username only, which is how to reach an all-digit username that the integer rule reads as an
   * id. Only warm-tier traders, the wallets we sync most often, are served; others return 404. The
   * cumulative buy-weighted fill average is unchanged by sells. Split, merge, redemption and
   * neg-risk activity are excluded; totals are not complete holdings or provider current-position
   * avgPrice. Cursor-paginated; values stay stable across page sizes/cursors for unchanged source
   * history.
   *
   * @returns Position timeline page
   *
   * @throws {@link Traders.GetPositionTimelineError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPositionTimeline(
    request: Traders.GetPositionTimelineRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1TraderPositionTimelineResponse, Traders.GetPositionTimelineError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/trader/{address}/position-timeline"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "address", value: request.address, schema: s.string() }],
        query: [
          { name: "condition_id", value: request.conditionId, schema: s.string() },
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
        success: { kind: "json", schema: apiV1TraderPositionTimelineResponseInternalSchema },
        errorFactory: Traders.GetPositionTimelineError,
      },
      options,
    );
  }

  /**
   * Get a trader's position timeline (unified identity resolver)
   *
   * @remarks
   * Unified trader-timeline route (#4975). {trader} accepts all five identity shapes - 0x...
   * wallet, username, trd_-prefixed trader id, bare integer id, and \@username (a username lookup
   * only, for all-digit usernames) - resolved by the single shared trader-identity resolver.
   * Returns stored Polymarket fills for one tracked trader in one market, newest first, with
   * server-computed running_amount and running_avg_price. Stored fills start 2026-07-17; the
   * timeline returns no fill before that date. Only warm-tier traders, the wallets we sync most
   * often, are tracked; other traders return 404. Response payload matches the singular GET
   * /api/v1/trader/{address}/position-timeline route for the same (trader, market), except for the
   * per-request meta.request_id. The prior integer-id-only variant is preserved: the same path now
   * accepts every identity shape.
   *
   * @returns Position timeline page
   *
   * @throws {@link Traders.GetPositionTimelineByIdError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPositionTimelineById(
    request: Traders.GetPositionTimelineByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1TradersPositionTimelineResponse, Traders.GetPositionTimelineByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/traders/{trader}/position-timeline"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "trader", value: request.trader, schema: s.string() }],
        query: [
          { name: "condition_id", value: request.conditionId, schema: s.string() },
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
        success: { kind: "json", schema: apiV1TradersPositionTimelineResponseInternalSchema },
        errorFactory: Traders.GetPositionTimelineByIdError,
      },
      options,
    );
  }

  /**
   * Get trader
   *
   * @remarks
   * Returns a trader's grade (S through F), P&L, win rate, and optional strategy/category data. The
   * path accepts either an Ethereum wallet address, a known trader username, or a trd_-prefixed
   * trader ID emitted by this API. A wallet address this API does not track yet returns 200 with
   * sync_status "unknown" instead of 404, so it can be polled. A value that is not a wallet address
   * and matches no username or trader ID this API knows returns 404 not_found with error.param
   * address; it is never echoed back as a trader address. The additive `stats.exact.total_volume`
   * field carries a decimal string with unit, scale and basis metadata; parse it with decimal-safe
   * arithmetic and keep the numeric twin for display. P&L and stats cover sports and esports
   * markets only (#29830): `pnl.in_scope` (#27311) is the wallet's sports and esports record, the
   * P&L the 0xinsider profile headlines, and `stats` counts the same markets. The wallet-wide
   * `pnl.total`, `pnl.net_total`, `pnl.realized`, `pnl.exact`, `pnl.correction` and
   * `stats.daily_win_rate` are deprecated and never sent since 2026-10-27; `pnl.unrealized` stays
   * wallet-wide.
   *
   * @returns Trader profile
   *
   * @throws {@link Traders.GetTraderError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTrader(
    request: Traders.GetTraderRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1TraderResponse, Traders.GetTraderError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/trader/{address}"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "address", value: request.address, schema: s.string() }],
        query: [
          {
            name: "expand[]",
            value: request.expand,
            schema: s.optional(s.array(s.lazy(() => expand0XinsiderComTradersApiSchema))),
          },
          {
            name: "expand",
            value: request.expandQuery,
            schema: s.optional(s.array(s.lazy(() => expandVariantKiupkcSchema))),
          },
          { name: "max_age_s", value: request.maxAgeS, schema: s.optional(s.int()) },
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
        success: { kind: "json", schema: apiV1TraderResponseInternalSchema },
        errorFactory: Traders.GetTraderError,
      },
      options,
    );
  }

  /**
   * Get trader category win records
   *
   * @remarks
   * Returns one wallet's win record in every canonical category it has a settled market in: wins,
   * decided (wins plus losses) and the rate, per category, busiest category first. These are the
   * same counts the Pick of the Day holder chips carry. The Esports record also carries games: the
   * wallet's record in each esports title it has a settled market in (LoL, CS2, Dota 2, Valorant,
   * ...), the same per-game record the holder chips and GET /api/v1/market/{condition_id}/holders
   * name in category_win_rate_game, with the same counts, floor and status rule; the Esports row
   * itself stays the whole bucket, which is what a chip falls back to when a game record is thin.
   * The basis is every settled market at any position size, which is NOT the basis of
   * category_strengths on GET /api/v1/trader/{address}?expand=categories: that breakdown keeps the
   * 20 USD notional floor and the entry-price rule its ranks depend on, so the two legitimately
   * differ, in both directions. Measured on production 2026-09-22 over the 122,497 wallet-category
   * pairs with at least 20 decided markets on both bases: the floored rate was higher in 56.5% of
   * pairs, lower in 34.5% and equal in 9.0%, median +0.6 points, p10 -4.6, p90 +9.8, and 14.0% of
   * pairs differ by 10 points or more. Neither rate corrects the other. The difference is not only
   * small positions: on a 1-in-250 wallet sample the same day, admitted markets won 56.6% while
   * markets dropped by the notional floor alone won 45.2% and markets dropped by the entry-price
   * rule alone won 48.7%. The two tables also run on different clocks, this one rebuilt daily and
   * that breakdown updated incrementally, so a same-day read can differ on timing alone. A category
   * or game with fewer than min_decided_for_win_rate decided markets keeps its counts and returns
   * win_rate null with status not_enough_data, so a caller can apply its own sample rule. A
   * category the wallet has no settled market in is omitted entirely, and so is a game: an absent
   * entry means no record, never a 0% record. A resolved trader with no settled market returns an
   * empty records array (HTTP 200); an unknown address returns 404. Sports and esports only
   * (#27311): records cover sports and esports categories only, so a wallet whose settled markets
   * are all elsewhere returns an empty records array.
   *
   * @returns Trader category win records
   *
   * @throws {@link Traders.GetTraderCategoryRecordsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTraderCategoryRecords(
    request: Traders.GetTraderCategoryRecordsRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1TraderCategoriesResponse, Traders.GetTraderCategoryRecordsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/trader/{address}/categories"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "address", value: request.address, schema: s.string() }],
        query: [{ name: "category", value: request.category, schema: s.optional(s.string()) }],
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
        success: { kind: "json", schema: apiV1TraderCategoriesResponseInternalSchema },
        errorFactory: Traders.GetTraderCategoryRecordsError,
      },
      options,
    );
  }

  /**
   * Get trader context (JSON)
   *
   * @remarks
   * Returns a single structured context object for one trader: the full trader profile (same shape
   * as GET /api/v1/trader/{address}) plus a position_summary (sync coverage and realized/unrealized
   * P&L rollups, with an as_of open-position freshness clock), the data_as_of freshness timestamp
   * (the open-position data's latest /positions snapshot, else last completed sync; the snapshot
   * advances only open positions, so resolved counts and win rate still date to the last full sync;
   * native realized P&L follows its accounting snapshot), and a freshness_note describing the
   * point-in-time snapshot semantics. The path accepts an Ethereum wallet address (0x...), a known
   * trader username, or a trd_-prefixed trader ID emitted by this API. position_summary is omitted
   * when the trader is not in the local database or native net economics is unavailable; realized
   * fields remain numeric when present; a wallet address this API does not track yet returns 200
   * with sync_status 'unknown' on the nested trader (no 404), while a value that is not a wallet
   * address and matches no username or trader ID this API knows returns 404 not_found with
   * error.param address. Append .md to the path for the Markdown rendering.
   *
   * @returns Trader context
   *
   * @throws {@link Traders.GetTraderContextError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTraderContext(
    request: Traders.GetTraderContextRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1TraderContextResponse, Traders.GetTraderContextError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/trader/{address}/context"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "address", value: request.address, schema: s.string() }],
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
        success: { kind: "json", schema: apiV1TraderContextResponseInternalSchema },
        errorFactory: Traders.GetTraderContextError,
      },
      options,
    );
  }

  /**
   * Get trader context (Markdown)
   *
   * @remarks
   * Returns a single human- and LLM-readable Markdown briefing for one trader: identity, grade,
   * P&L, position coverage, and freshness. The path accepts an Ethereum wallet address (0x...), a
   * known trader username, or a trd_-prefixed trader ID emitted by this API. A wallet address this
   * API does not track yet still returns 200 with a degraded 'not yet synced' document (no 404). A
   * value that is not a wallet address and matches no username or trader ID this API knows returns
   * 404 not_found with error.param address, as the JSON error envelope. The Markdown variant does
   * not emit an ETag and does not support conditional requests; use the JSON variant (drop the .md
   * suffix) for ETag/If-None-Match handling.
   *
   * @returns Trader context document (Markdown)
   *
   * @throws {@link Traders.GetTraderContextMarkdownError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTraderContextMarkdown(
    request: Traders.GetTraderContextMarkdownRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Traders.GetTraderContextMarkdownError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/trader/{address}/context.md"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "address", value: request.address, schema: s.string() }],
        query: [],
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
        success: { kind: "text", schema: s.string() },
        errorFactory: Traders.GetTraderContextMarkdownError,
      },
      options,
    );
  }

  /**
   * Trader export snapshot metadata
   *
   * @remarks
   * Returns export source-range, completeness, volume reconciliation, row-count estimate, and
   * large-export policy for one trader. To download the full dataset programmatically, POST to this
   * same path to submit an async export job (json | ndjson | csv), then poll the status route and
   * follow the download route once ready.
   *
   * @returns Trader export snapshot metadata
   *
   * @throws {@link Traders.GetTraderExportSnapshotError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTraderExportSnapshot(
    request: Traders.GetTraderExportSnapshotRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1TraderExportResponse, Traders.GetTraderExportSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/trader/{address}/export"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "address", value: request.address, schema: s.string() }],
        query: [],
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
        success: { kind: "json", schema: apiV1TraderExportResponseInternalSchema },
        errorFactory: Traders.GetTraderExportSnapshotError,
      },
      options,
    );
  }

  /**
   * Poll a trader export job
   *
   * @remarks
   * Returns the job resource for a submitted export: status (queued | running | cancel_requested |
   * reconcile_required | ready | failed | expired | cancelled), terminal, next_action and
   * poll_after_s, the lifecycle timestamps, the retention window (expires_at) and, once the file is
   * written, data_as_of and the artifact identity. A ready job past expires_at reads expired; a
   * queued, running or reconciling job past expires_at reads failed. Work stops at retention safe
   * points; completion and reconciliation cannot publish ready after expiry. The failure event
   * carries failure_reason expired_before_completion and next_action resubmit; delivery never
   * extends retention. A running job its owner cancelled reads cancel_requested until the worker
   * stops, then cancelled. failed, cancelled and expired jobs stay readable for 48 hours, then 404.
   *
   * @returns Export job state
   *
   * @throws {@link Traders.GetTraderExportStatusError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTraderExportStatus(
    request: Traders.GetTraderExportStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<TraderExportJob, Traders.GetTraderExportStatusError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/trader/{address}/export/status"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "address", value: request.address, schema: s.string() }],
        query: [{ name: "job_id", value: request.jobId, schema: s.int() }],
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
        success: { kind: "json", schema: traderExportJobInternalSchema },
        errorFactory: Traders.GetTraderExportStatusError,
      },
      options,
    );
  }

  /**
   * Get a trader grade proven visible at a past instant
   *
   * @remarks
   * Reads one trader's recorded grade at as_of from prospective visibility evidence. Before the
   * first recorded observation, after deletion, or during a grade-transition gap, status is unknown
   * and grade is null; a recorded ungraded trader instead has status ungraded. available_from is
   * the first proven observation for this trader, not a claim that earlier grades can be
   * reconstructed. observed_at is when the grade writer began the transition and published_by is
   * the later confirmation that the row was committed, not an exact commit time. Older observations
   * have null model_version, model_build_sha and source_observed_by; do not substitute a current
   * grade or a dated ranking row. The requested event time, publication bounds and model provenance
   * are separate. Use a grade only when status is graded. This is additive; the current-grade
   * trader and leaderboard operations do not change.
   *
   * @returns Grade visibility at the requested instant, including explicit unknown coverage
   *
   * @throws {@link Traders.GetTraderGradeAtError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTraderGradeAt(
    request: Traders.GetTraderGradeAtRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1TraderGradeAtResponse, Traders.GetTraderGradeAtError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/trader/{address}/grade-at"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "address", value: request.address, schema: s.string() }],
        query: [{ name: "as_of", value: request.asOf, schema: s.dateTime() }],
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
        success: { kind: "json", schema: apiV1TraderGradeAtResponseInternalSchema },
        errorFactory: Traders.GetTraderGradeAtError,
      },
      options,
    );
  }

  /**
   * Get trader P&L time series
   *
   * @remarks
   * Returns a trader's sports and esports daily P&L time series and pre-derived stats: entries
   * (daily realized P&L and its running sum), period stats (all/90d/30d/7d), monthly aggregation,
   * per-year totals, the drawdown series, series_status, and realized, which reconciles the days
   * with the wallet's Sports P&L (pnl.in_scope.realized_pnl on GET /api/v1/trader/{address}): the
   * days plus realized.undated_pnl equal it. A day's daily_change is the realized P&L of the
   * wallet's sports and esports markets dated to that UTC day, the resolution day for a settled
   * market, else the last trade day. series_status pending means the series is not computed yet;
   * its empty sections never mean zero. A resolved trader with no sports or esports day returns an
   * empty structured object (HTTP 200), as does a wallet that traded no sports or esports market
   * (series_status ready, realized null, freshness_at its last completed sync; since 2026-10-29,
   * #30589, #30657) or that trades only combos and holds no single sports or esports market (the
   * same; since 2026-10-29, #30637); an unknown address returns 404. Optional from/to and sections
   * bound what comes back: from/to clip the two daily series (entries, drawdown) to an inclusive
   * UTC date window, and sections names which of the five sections the body carries. A request that
   * sends none of the three receives the whole object and no data.view. A body built with any of
   * them carries data.view, which names the bounds, the sections applied, the size of the full
   * series and the last daily point before the window; a section the request excluded is absent
   * from data, not null or empty. stats, monthly and year_totals keep their full-period definitions
   * whatever the window says, so an economic value never changes meaning because a chart asked for
   * seven days.
   *
   * @returns Trader P&L object
   *
   * @throws {@link Traders.GetTraderPnlError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTraderPnl(
    request: Traders.GetTraderPnlRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1TraderPnlResponse, Traders.GetTraderPnlError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/trader/{address}/pnl"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "address", value: request.address, schema: s.string() }],
        query: [
          { name: "from", value: request.from, schema: s.optional(s.string()) },
          { name: "to", value: request.to, schema: s.optional(s.string()) },
          {
            name: "sections",
            value: request.sections,
            schema: s.optional(s.array(s.lazy(() => sectionSchema))),
          },
          {
            name: "sections[]",
            value: request.sectionsQuery,
            schema: s.optional(s.array(s.lazy(() => sectionsSchema))),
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
        success: { kind: "json", schema: apiV1TraderPnlResponseInternalSchema },
        errorFactory: Traders.GetTraderPnlError,
      },
      options,
    );
  }

  /**
   * Read a whale dataset job
   *
   * @remarks
   * Read queued, running, cancel_requested, ready, failed, reconcile_required, expired or
   * cancelled. Poll only while next_action is poll, after poll_after_s. Ready manifests contain
   * count, content and compressed SHA-256, schema, filters, source, horizon, expiry and replay
   * continuation. Deltas do not retain the finite time filter and can repeat rows; deduplicate by
   * wt_ ID (payload.whale_alert_id when not expanded). This is an insertion feed, not update/delete
   * CDC. Paid export scope; jobs are private to the credential owner. Shares the 20/day owner
   * export quota and fair worker admission with trader exports; datasets also have a combined
   * 5/hour quota. Three worker attempts, 24-hour retention, no partial download; cancellation
   * consumes its reservation. Coverage is whale alerts, not all provider fills.
   *
   * @returns Owner-scoped dataset lifecycle and immutable manifest when ready.
   *
   * @throws {@link Traders.GetWhaleDatasetStatusError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getWhaleDatasetStatus(
    request: Traders.GetWhaleDatasetStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<WhaleDatasetJob, Traders.GetWhaleDatasetStatusError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/datasets/whale-trades/{job_id}"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "job_id", value: request.jobId, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: whaleDatasetJobInternalSchema },
        errorFactory: Traders.GetWhaleDatasetStatusError,
      },
      options,
    );
  }

  /**
   * Submit a trader dataset export job
   *
   * @remarks
   * Queues an async export of the trader's full dataset in the requested format (json default,
   * ndjson, or csv) and returns the job resource. Poll the status route at poll_after_s until
   * terminal is true, then follow the download route while status is 'ready' (until expires_at, 24
   * hours from submit). Reuse: without fresh=true, a live job for the same trader and format inside
   * its retention window (queued, running, reconcile_required or ready) is returned with 200
   * instead of a new one, except a job its owner asked to cancel, which is never reused; its
   * data_as_of says what its file is a snapshot of. With fresh=true only a queued job (which has
   * not started reading) is reused; a running, reconciling or ready job is left alone and a new job
   * is reserved, which consumes quota like any new job. Both decisions run under one per-account
   * lock, so two concurrent submits cannot both reserve when one would have reused the other.
   * Quotas are the per-user daily and per-address hourly export caps, keyed on the API key owner so
   * an API key never widens its owner's quota. New full exports select one database read generation
   * before delivery. JSON and NDJSON add export_metadata.generation (id, selected_at,
   * consistency=repeatable_read, source_watermarks for positions, native P&L, categories and all
   * matching trades), position_generation, provider_observations (provider values and
   * observation/revision metadata), category_data_as_of, pnl_date_from/to, pnl_rows, pnl_row_limit
   * (3650), markets_rows, markets_row_limit (50000), summary_basis and trades_basis. Summary counts
   * cover all stored markets; the markets section retains its existing latest-activity 50000-row
   * limit and P&L its earliest-3650-days limit. These are database consistency and section coverage
   * facts, not a claim that providers observed every section simultaneously. CSV appends
   * export_generation, export_selected_at and export_consistency columns. Downloaded objects also
   * expose x-amz-meta-export-generation, x-amz-meta-export-selected-at,
   * x-amz-meta-export-consistency, x-amz-meta-export-trades and x-amz-meta-export-provenance
   * headers, including empty CSV files. Historical artifacts remain unchanged. Select CSV columns
   * by name; JSON/NDJSON readers may ignore the additive fields. A read exceeding 600 seconds or an
   * uncompressed artifact exceeding 2 GiB fails without publishing a partial file.
   *
   * @returns A live job for this trader and format inside its retention window already exists and
   * was reused; read its data_as_of and expires_at.
   *
   * @throws {@link Traders.SubmitTraderExportError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  submitTraderExport(
    request: Traders.SubmitTraderExportRequest,
    options?: RequestOptions,
  ): ApiPromise<TraderExportJob, Traders.SubmitTraderExportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/trader/{address}/export"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "address", value: request.address, schema: s.string() }],
        query: [
          { name: "format", value: request.format, schema: s.defaulted(formatSchema, Format.Json) },
          { name: "fresh", value: request.fresh, schema: s.defaulted(s.boolean(), false) },
        ],
        headers: [
          {
            name: "X-Query-Validation",
            value: request.xQueryValidation,
            schema: s.optional(s.lazy(() => xQueryValidationSchema)),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: traderExportJobInternalSchema },
        errorFactory: Traders.SubmitTraderExportError,
      },
      options,
    );
  }

  /**
   * Create an immutable whale dataset
   *
   * @remarks
   * Extract at most 1,000,000 rows and 256 MiB uncompressed; exceeding either bound fails the job
   * and publishes no partial file. Window and filters freeze on admission; rows and source facts
   * freeze on one worker database snapshot. NDJSON uses exact decimal strings, with no current
   * grade or market enrichment. The manifest checkpoint includes already committed arrivals after
   * to plus later/open writers, with intentional overlap. Paid export scope; jobs are private to
   * the credential owner. Shares the 20/day owner export quota and fair worker admission with
   * trader exports; datasets also have a combined 5/hour quota. Three worker attempts, 24-hour
   * retention, no partial download; cancellation consumes its reservation. Coverage is whale
   * alerts, not all provider fills. Sports and esports markets only (#27430): trades on any other
   * market are left out of the file, and a condition_id naming such a market returns 404 not_found
   * with error.reason market_out_of_scope before any job is reserved.
   *
   * @returns Owner-scoped dataset lifecycle and immutable manifest when ready.
   *
   * @throws {@link Traders.SubmitWhaleDatasetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  submitWhaleDataset(
    request: Traders.SubmitWhaleDatasetRequest,
    options?: RequestOptions,
  ): ApiPromise<WhaleDatasetJob, Traders.SubmitWhaleDatasetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/datasets/whale-trades"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: apiV1DatasetsWhaleTradesRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: whaleDatasetJobInternalSchema },
        errorFactory: Traders.SubmitWhaleDatasetError,
      },
      options,
    );
  }
}

export namespace Traders {
  export type BatchGetTradersRequest = {
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
    /**
     * Batch trader lookup request. Supply 1-25 wallet addresses, usernames, trd_-prefixed IDs, or
     * integer trader IDs. Optional expand flags apply to every item.
     */
    body: ApiV1TradersBatchRequest;
  };

  export class BatchGetTradersError extends ApiError {
    declare readonly payload:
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
      | Declared<"apiErrorModel11", ApiErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetTradersError> = [
      { on: 400, kind: "apiErrorModel", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 401, kind: "apiErrorModel2", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 402, kind: "apiErrorModel3", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 403, kind: "apiErrorModel4", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 408, kind: "apiErrorModel5", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 413, kind: "apiErrorModel6", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 415, kind: "apiErrorModel7", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 423, kind: "apiErrorModel8", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 429, kind: "apiErrorModel9", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 500, kind: "apiErrorModel10", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 503, kind: "apiErrorModel11", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }

  export type CancelTraderExportRequest = {
    /**
     * Trader wallet address (0x...), known trader username-style lookup, or trd_-prefixed trader ID
     * emitted by this API.
     */
    address: string;
    /** Export job id returned by the submit route. */
    jobId: number;
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
  };

  export class CancelTraderExportError extends ApiError {
    declare readonly payload:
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

    static readonly errors: ErrorDecoders<CancelTraderExportError> = [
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

  export type CancelWhaleDatasetRequest = {
    /** Dataset job ID returned by submit; another owner or a trader export returns 404. */
    jobId: number;
  };

  export const cancelWhaleDatasetRequestSchema: Schema<CancelWhaleDatasetRequest> = s.lazySchema(() =>
    s.object<CancelWhaleDatasetRequest>({
      jobId: s.int().check(s.gte(1)),
    }),
  );

  export class CancelWhaleDatasetError extends ApiError {
    declare readonly payload:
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

    static readonly errors: ErrorDecoders<CancelWhaleDatasetError> = [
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

  export type DownloadTraderExportRequest = {
    /**
     * Trader wallet address (0x...), known trader username-style lookup, or trd_-prefixed trader ID
     * emitted by this API.
     */
    address: string;
    /** Export job id returned by the submit route. */
    jobId: number;
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
  };

  export class DownloadTraderExportError extends ApiError {
    declare readonly payload:
      | Declared<"error302", undefined>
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
      | Declared<"apiErrorModel11", ApiErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<DownloadTraderExportError> = [
      { on: 302, kind: "error302", decode: { kind: "empty" } },
      { on: 400, kind: "apiErrorModel", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 401, kind: "apiErrorModel2", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 402, kind: "apiErrorModel3", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 403, kind: "apiErrorModel4", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 404, kind: "apiErrorModel5", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 408, kind: "apiErrorModel6", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 410, kind: "apiErrorModel7", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 423, kind: "apiErrorModel8", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 429, kind: "apiErrorModel9", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 500, kind: "apiErrorModel10", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 503, kind: "apiErrorModel11", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }

  export type DownloadWhaleDatasetRequest = {
    /** Dataset job ID returned by submit; another owner or a trader export returns 404. */
    jobId: number;
  };

  export const downloadWhaleDatasetRequestSchema: Schema<DownloadWhaleDatasetRequest> = s.lazySchema(() =>
    s.object<DownloadWhaleDatasetRequest>({
      jobId: s.int().check(s.gte(1)),
    }),
  );

  export class DownloadWhaleDatasetError extends ApiError {
    declare readonly payload:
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
      | Declared<"error302", undefined>
      | Declared<"apiErrorModel11", ApiErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<DownloadWhaleDatasetError> = [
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
      { on: 302, kind: "error302", decode: { kind: "empty" } },
      { on: 410, kind: "apiErrorModel11", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }

  export type GetPositionTimelineRequest = {
    /**
     * Trader identity: 0x... wallet address, username, trd_-prefixed trader id, bare integer
     * traders.id, or \@username. Resolved with precedence \@username -> wallet -> trd_ -> integer
     * -> username (a leading \@ forces a username lookup, for all-digit usernames); wallet matching
     * is case-insensitive.
     */
    address: string;
    /** Market condition_id. One timeline per (trader, market). */
    conditionId: string;
    /**
     * Maximum number of timeline events to return. Out-of-range values are clamped to 1..100.
     *
     * @default 20
     */
    limit?: number;
    /** Pagination cursor from previous response's next_cursor. */
    cursor?: string;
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

  export const getPositionTimelineRequestSchema: Schema<GetPositionTimelineRequest> = s.lazySchema(() =>
    s.object<GetPositionTimelineRequest>({
      address: s.string(),
      conditionId: s.string(),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
      cursor: s.optional(s.string()),
      xQueryValidation: s.optional(s.lazy(() => xQueryValidationSchema)),
      ifNoneMatch: s.optional(s.string()),
    }),
  );

  export class GetPositionTimelineError extends ApiError {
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

    static readonly errors: ErrorDecoders<GetPositionTimelineError> = [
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

  export type GetPositionTimelineByIdRequest = {
    /**
     * Trader identity: 0x... wallet address, username, trd_-prefixed trader id, bare integer
     * traders.id, or \@username. Resolved with precedence \@username -> wallet -> trd_ -> integer
     * -> username (a leading \@ forces a username lookup, for all-digit usernames). Unknown
     * identities return 404.
     */
    trader: string;
    /** Market condition_id. One timeline per (trader, market). */
    conditionId: string;
    /**
     * Maximum number of timeline events to return. Out-of-range values are clamped to 1..100.
     *
     * @default 20
     */
    limit?: number;
    /** Pagination cursor from previous response's next_cursor. */
    cursor?: string;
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

  export const getPositionTimelineByIdRequestSchema: Schema<GetPositionTimelineByIdRequest> = s.lazySchema(
    () =>
      s.object<GetPositionTimelineByIdRequest>({
        trader: s.string(),
        conditionId: s.string(),
        limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
        cursor: s.optional(s.string()),
        xQueryValidation: s.optional(s.lazy(() => xQueryValidationSchema)),
        ifNoneMatch: s.optional(s.string()),
      }),
  );

  export class GetPositionTimelineByIdError extends ApiError {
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

    static readonly errors: ErrorDecoders<GetPositionTimelineByIdError> = [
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

  export type GetTraderRequest = {
    /**
     * Ethereum wallet address (0x...), known trader username, or trd_-prefixed trader ID emitted by
     * this API.
     */
    address: string;
    /**
     * Backward-compatible alias for expand. Repeatable: strategy, categories, trust. quant_metrics
     * is accepted and returns nothing since 2026-10-27.
     */
    expand?: Expand0XinsiderComTradersApi[];
    /**
     * Include heavy fields and trust metadata. Repeatable: strategy, categories, trust.
     * quant_metrics is accepted and returns nothing since 2026-10-27.
     */
    expandQuery?: ExpandVariantKiupkc[];
    /**
     * Opt into a whole-response freshness ceiling in seconds. The server returns 200 only when
     * data_quality.status is fresh and data_quality.as_of is no older than this value; otherwise it
     * returns 409 with error.reason=freshness_ceiling_unsatisfied. No refresh or alternate read is
     * attempted.
     */
    maxAgeS?: number;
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

  export const getTraderRequestSchema: Schema<GetTraderRequest> = s.lazySchema(() =>
    s.object<GetTraderRequest>({
      address: s.string(),
      expand: s.optional(s.array(s.lazy(() => expand0XinsiderComTradersApiSchema))),
      expandQuery: s.optional(s.array(s.lazy(() => expandVariantKiupkcSchema))),
      maxAgeS: s.optional(s.int().check(s.gte(0))),
      xQueryValidation: s.optional(s.lazy(() => xQueryValidationSchema)),
      ifNoneMatch: s.optional(s.string()),
    }),
  );

  export class GetTraderError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorModel", ApiErrorModel>
      | Declared<"error304", undefined>
      | Declared<"apiErrorModel2", ApiErrorModel>
      | Declared<"apiErrorModel3", ApiErrorModel>
      | Declared<"apiErrorModel4", ApiErrorModel>
      | Declared<"apiErrorModel5", ApiErrorModel>
      | Declared<"apiErrorModel6", ApiErrorModel>
      | Declared<"apiErrorModel7", ApiErrorModel>
      | Declared<"apiErrorModel8", ApiErrorModel>
      | Declared<"apiErrorModel9", ApiErrorModel>
      | Declared<"apiErrorModel10", ApiErrorModel>
      | Declared<"apiErrorModel11", ApiErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTraderError> = [
      { on: 409, kind: "apiErrorModel", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 304, kind: "error304", decode: { kind: "empty" } },
      { on: 400, kind: "apiErrorModel2", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 401, kind: "apiErrorModel3", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 402, kind: "apiErrorModel4", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 403, kind: "apiErrorModel5", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 404, kind: "apiErrorModel6", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 408, kind: "apiErrorModel7", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 423, kind: "apiErrorModel8", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 429, kind: "apiErrorModel9", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 500, kind: "apiErrorModel10", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 503, kind: "apiErrorModel11", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }

  export type GetTraderCategoryRecordsRequest = {
    /** Wallet address (0x...), username, or trd_-prefixed trader id. */
    address: string;
    /**
     * Filter to one canonical category, matched through the same rollup every other category
     * surface uses: soccer, EPL and champions league all reach Soccer, every esports label folds
     * into Esports, and football is AMERICAN football and reaches Football. A filter that reaches
     * Esports returns the Esports record with all of its games; a game is not a filter of its own,
     * so ask for esports and read games. A sports or esports category the wallet has no record in
     * answers 200 with an empty records array, never 404. Sports and esports only (#27311): a
     * category outside them, or a value that reaches no category, returns 400 bad_request with
     * param category and names the accepted buckets.
     */
    category?: string;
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

  export class GetTraderCategoryRecordsError extends ApiError {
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

    static readonly errors: ErrorDecoders<GetTraderCategoryRecordsError> = [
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

  export type GetTraderContextRequest = {
    /**
     * Ethereum wallet address (0x...), known trader username, or trd_-prefixed trader ID emitted by
     * this API.
     */
    address: string;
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

  export class GetTraderContextError extends ApiError {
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

    static readonly errors: ErrorDecoders<GetTraderContextError> = [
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

  export type GetTraderContextMarkdownRequest = {
    /**
     * Ethereum wallet address (0x...), known trader username, or trd_-prefixed trader ID emitted by
     * this API.
     */
    address: string;
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
  };

  export class GetTraderContextMarkdownError extends ApiError {
    declare readonly payload:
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

    static readonly errors: ErrorDecoders<GetTraderContextMarkdownError> = [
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

  export type GetTraderExportSnapshotRequest = {
    /**
     * Trader wallet address (0x...), known trader username-style lookup, or trd_-prefixed trader ID
     * emitted by this API. Bare integer database IDs are not accepted.
     */
    address: string;
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
  };

  export class GetTraderExportSnapshotError extends ApiError {
    declare readonly payload:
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

    static readonly errors: ErrorDecoders<GetTraderExportSnapshotError> = [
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

  export type GetTraderExportStatusRequest = {
    /**
     * Trader wallet address (0x...), known trader username-style lookup, or trd_-prefixed trader ID
     * emitted by this API.
     */
    address: string;
    /** Export job id returned by the submit route. */
    jobId: number;
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
  };

  export class GetTraderExportStatusError extends ApiError {
    declare readonly payload:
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

    static readonly errors: ErrorDecoders<GetTraderExportStatusError> = [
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

  export type GetTraderGradeAtRequest = {
    /** Wallet address (0x...), username, or trd_-prefixed trader id. */
    address: string;
    /**
     * RFC3339 instant whose historically visible grade is requested. Future instants are refused.
     * Send the trade or decision time, not the ranking date.
     */
    asOf: Date;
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

  export class GetTraderGradeAtError extends ApiError {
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

    static readonly errors: ErrorDecoders<GetTraderGradeAtError> = [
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

  export type GetTraderPnlRequest = {
    /** Wallet address (0x...), username, or trd_-prefixed trader id. */
    address: string;
    /**
     * Inclusive UTC calendar-date lower bound in YYYY-MM-DD form for the daily series (entries and
     * drawdown). Omit for the whole stored history. A value that is not a calendar date, or a from
     * later than to, returns 400 bad_request with error.param from. Does not change stats, monthly
     * or year_totals, which stay defined over the full history.
     */
    from?: string;
    /**
     * Inclusive UTC calendar-date upper bound in YYYY-MM-DD form for the daily series (entries and
     * drawdown). Omit for the whole stored history. A value that is not a calendar date returns 400
     * bad_request with error.param to. Does not change stats, monthly or year_totals.
     */
    to?: string;
    /**
     * Which sections of the object to return. Repeatable and comma-separated: entries, stats,
     * monthly, year_totals, drawdown. Omit it, or send it empty, for all five. A section left out
     * is absent from data. An unrecognized name returns 400 bad_request with error.param sections
     * rather than being ignored, so a typo cannot look like a successful request that silently
     * dropped the section you came for.
     */
    sections?: Section[];
    /**
     * Backward-compatible bracket alias for sections, for clients that emit array keys. Repeatable
     * and comma-separated: entries, stats, monthly, year_totals, drawdown.
     */
    sectionsQuery?: Sections[];
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
  };

  export const getTraderPnlRequestSchema: Schema<GetTraderPnlRequest> = s.lazySchema(() =>
    s.object<GetTraderPnlRequest>({
      address: s.string(),
      from: s.optional(s.string().check(s.pattern("^\\d{4}-\\d{2}-\\d{2}$"))),
      to: s.optional(s.string().check(s.pattern("^\\d{4}-\\d{2}-\\d{2}$"))),
      sections: s.optional(s.array(s.lazy(() => sectionSchema))),
      sectionsQuery: s.optional(s.array(s.lazy(() => sectionsSchema))),
      xQueryValidation: s.optional(s.lazy(() => xQueryValidationSchema)),
    }),
  );

  export class GetTraderPnlError extends ApiError {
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

    static readonly errors: ErrorDecoders<GetTraderPnlError> = [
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

  export type GetWhaleDatasetStatusRequest = {
    /** Dataset job ID returned by submit; another owner or a trader export returns 404. */
    jobId: number;
  };

  export const getWhaleDatasetStatusRequestSchema: Schema<GetWhaleDatasetStatusRequest> = s.lazySchema(() =>
    s.object<GetWhaleDatasetStatusRequest>({
      jobId: s.int().check(s.gte(1)),
    }),
  );

  export class GetWhaleDatasetStatusError extends ApiError {
    declare readonly payload:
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

    static readonly errors: ErrorDecoders<GetWhaleDatasetStatusError> = [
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

  export type SubmitTraderExportRequest = {
    /**
     * Trader wallet address (0x...), known trader username-style lookup, or trd_-prefixed trader ID
     * emitted by this API.
     */
    address: string;
    /**
     * Output serialization. json = full envelope document (default); ndjson = full envelope as line
     * 1 then one trade object per line; csv = flat trades rows only.
     *
     * @default Format.Json
     */
    format?: Format;
    /**
     * true: do not reuse a finished, running or reconciling job; only a queued job is reused, so
     * the file is a snapshot read after this submit. Consumes quota when nothing is queued. Default
     * false.
     *
     * @default false
     */
    fresh?: boolean;
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
  };

  export class SubmitTraderExportError extends ApiError {
    declare readonly payload:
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

    static readonly errors: ErrorDecoders<SubmitTraderExportError> = [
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

  export type SubmitWhaleDatasetRequest = {
    /**
     * Finite past [from, to) window up to 31 days, with optional stable source filters. Identical
     * live normalized requests reuse their job without another reservation. A failed or expired job
     * can be resubmitted.
     */
    body: ApiV1DatasetsWhaleTradesRequest;
  };

  export class SubmitWhaleDatasetError extends ApiError {
    declare readonly payload:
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

    static readonly errors: ErrorDecoders<SubmitWhaleDatasetError> = [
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
