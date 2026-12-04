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
import {
  admissionGetEdgeHunterSchema,
  type AdmissionGetEdgeHunter,
} from "../models/admission-get-edge-hunter.js";
import { apiErrorModelInternalSchema, type ApiErrorModel } from "../models/api-error-model.js";
import {
  apiV1MarketCandlesResponseInternalSchema,
  type ApiV1MarketCandlesResponse,
} from "../models/api-v1-market-candles-response.js";
import {
  apiV1MarketFlowResponseInternalSchema,
  type ApiV1MarketFlowResponse,
} from "../models/api-v1-market-flow-response.js";
import {
  apiV1MarketHoldersResponseInternalSchema,
  type ApiV1MarketHoldersResponse,
} from "../models/api-v1-market-holders-response.js";
import {
  apiV1MarketIntelResponseInternalSchema,
  type ApiV1MarketIntelResponse,
} from "../models/api-v1-market-intel-response.js";
import {
  apiV1MarketSnapshotResponseInternalSchema,
  type ApiV1MarketSnapshotResponse,
} from "../models/api-v1-market-snapshot-response.js";
import {
  apiV1MarketsExploreResponseInternalSchema,
  type ApiV1MarketsExploreResponse,
} from "../models/api-v1-markets-explore-response.js";
import {
  apiV1MarketsFlowBatchRequestInternalSchema,
  type ApiV1MarketsFlowBatchRequest,
} from "../models/api-v1-markets-flow-batch-request.js";
import {
  apiV1MarketsFlowBatchResponseInternalSchema,
  type ApiV1MarketsFlowBatchResponse,
} from "../models/api-v1-markets-flow-batch-response.js";
import {
  apiV1MarketsIntelBatchRequestInternalSchema,
  type ApiV1MarketsIntelBatchRequest,
} from "../models/api-v1-markets-intel-batch-request.js";
import {
  apiV1MarketsIntelBatchResponseInternalSchema,
  type ApiV1MarketsIntelBatchResponse,
} from "../models/api-v1-markets-intel-batch-response.js";
import {
  apiV1MarketsSearchResponseInternalSchema,
  type ApiV1MarketsSearchResponse,
} from "../models/api-v1-markets-search-response.js";
import {
  apiV1MarketsSharpMoneyFlowsResponseInternalSchema,
  type ApiV1MarketsSharpMoneyFlowsResponse,
} from "../models/api-v1-markets-sharp-money-flows-response.js";
import {
  apiV1MarketsSmartMoneyFlowsResponseInternalSchema,
  type ApiV1MarketsSmartMoneyFlowsResponse,
} from "../models/api-v1-markets-smart-money-flows-response.js";
import { cohortGetEdgeHunterSchema, type CohortGetEdgeHunter } from "../models/cohort-get-edge-hunter.js";
import { directionSchema, type Direction } from "../models/direction.js";
import {
  expandGetMarketSnapshotSchema,
  type ExpandGetMarketSnapshot,
} from "../models/expand-get-market-snapshot.js";
import {
  expand0XinsiderComMarketsApiSchema,
  type Expand0XinsiderComMarketsApi,
} from "../models/expand0-xinsider-com-markets-api.js";
import { kindSportsSchema, type KindSports } from "../models/kind-sports.js";
import { MinGradeC, minGradeCSchema } from "../models/min-grade-c.js";
import { MinGradeVariantEjgovv, minGradeVariantEjgovvSchema } from "../models/min-grade-variant-ejgovv.js";
import {
  OutcomeGetMarketHolders,
  outcomeGetMarketHoldersSchema,
} from "../models/outcome-get-market-holders.js";
import { PlatformAll, platformAllSchema } from "../models/platform-all.js";
import {
  Platform0XinsiderComMarketsApi,
  platform0XinsiderComMarketsApiSchema,
} from "../models/platform0-xinsider-com-markets-api.js";
import {
  ResolutionGetMarketCandles,
  resolutionGetMarketCandlesSchema,
} from "../models/resolution-get-market-candles.js";
import {
  Sort0XinsiderComMarketsApi,
  sort0XinsiderComMarketsApiSchema,
} from "../models/sort0-xinsider-com-markets-api.js";
import { StatusActiveAll, statusActiveAllSchema } from "../models/status-active-all.js";
import { Timeframe, timeframeSchema } from "../models/timeframe.js";
import {
  apiV1EdgeHunterResponseInternalSchema,
  type ApiV1EdgeHunterResponse,
} from "../models/unions/api-v1-edge-hunter-response.js";
import { View, viewSchema } from "../models/view.js";
import { xQueryValidationSchema, type XQueryValidation } from "../models/xquery-validation.js";
import type { Servers } from "../servers.js";

/**
 * Market search, discovery, snapshots, and sharp-money flow.
 */
export class Markets {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch market flow
   *
   * @remarks
   * Returns each market's flow and top positions for 1-25 raw provider condition_id values. Results
   * preserve request order, duplicate inputs return duplicate rows, and each item is charged one
   * batch item unit before execution. Do not pass prefixed mkt_ IDs; use market.condition_id from
   * search or explore.
   *
   * @returns Ordered batch market-flow results
   *
   * @throws {@link Markets.BatchGetMarketFlowError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchGetMarketFlow(
    request: Markets.BatchGetMarketFlowRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1MarketsFlowBatchResponse, Markets.BatchGetMarketFlowError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/markets/flow/batch"),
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
        body: { kind: "json", value: request.body, schema: apiV1MarketsFlowBatchRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: apiV1MarketsFlowBatchResponseInternalSchema },
        errorFactory: Markets.BatchGetMarketFlowError,
      },
      options,
    );
  }

  /**
   * Batch market intelligence
   *
   * @remarks
   * Deprecated since #16312: use POST /api/v1/markets/flow/batch, which returns the same items
   * under object market_flow_batch. This path stays live until its sunset on 2027-02-01 (#29351),
   * keeps object market_intel_batch, and answers with Deprecation, Sunset and successor Link
   * headers; from that date it answers 410 Gone with error.code endpoint_retired. Returns each
   * market's flow and top positions for 1-25 raw provider condition_id values. Results preserve
   * request order, duplicate inputs return duplicate rows, and each item is charged one batch item
   * unit before execution. Do not pass prefixed mkt_ IDs; use market.condition_id from search or
   * explore.
   *
   * @returns Ordered batch market intelligence results
   *
   * @throws {@link Markets.BatchGetMarketIntelError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  batchGetMarketIntel(
    request: Markets.BatchGetMarketIntelRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1MarketsIntelBatchResponse, Markets.BatchGetMarketIntelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/markets/intel/batch"),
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
        body: { kind: "json", value: request.body, schema: apiV1MarketsIntelBatchRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: apiV1MarketsIntelBatchResponseInternalSchema },
        errorFactory: Markets.BatchGetMarketIntelError,
      },
      options,
    );
  }

  /**
   * Explore markets
   *
   * @remarks
   * Browse whale-active titled markets with category, platform, status, and keyword filters.
   * Explore is Polymarket-only: the platform parameter is accepted for backward-compatibility but
   * every request returns Polymarket markets. Paginates visible discovery entries rather than raw
   * market rows, returns live category/platform facets alongside grouped event clusters or
   * standalone markets, and includes total on the first page only. Each grouped event contains at
   * most 12 markets, retaining the selected representative within that cap. Categories come
   * straight from provider metadata (Polymarket Gamma) and facets are flat value/label/count rows.
   * Returns sports and esports markets only (#27411).
   *
   * @returns Grouped market discovery results
   *
   * @throws {@link Markets.ExploreMarketsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  exploreMarkets(
    request: Markets.ExploreMarketsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV1MarketsExploreResponse, Markets.ExploreMarketsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/markets/explore"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [
          { name: "category", value: request.category, schema: s.optional(s.string()) },
          {
            name: "status",
            value: request.status,
            schema: s.defaulted(statusActiveAllSchema, StatusActiveAll.All),
          },
          {
            name: "platform",
            value: request.platform,
            schema: s.defaulted(
              platform0XinsiderComMarketsApiSchema,
              Platform0XinsiderComMarketsApi.Polymarket,
            ),
          },
          {
            name: "sort",
            value: request.sort,
            schema: s.defaulted(sort0XinsiderComMarketsApiSchema, Sort0XinsiderComMarketsApi.Trending),
          },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 24) },
          { name: "q", value: request.q, schema: s.optional(s.string()) },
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
        success: { kind: "json", schema: apiV1MarketsExploreResponseInternalSchema },
        errorFactory: Markets.ExploreMarketsError,
      },
      options,
    );
  }

  /**
   * Get Edge Hunter
   *
   * @remarks
   * Max-only canonical Edge Hunter API with board, signals and observations views. An active Pro
   * credential receives 403 forbidden with reason max_plan_required. Default board admission and
   * ordering remain compatible: B grade floor, 30-row cap, 48-hour kickoff horizon, full Max
   * projection and both current outcome quotes. Board outcomes include nullable token_id; the full
   * signal includes nullable backed token_id, ranked_at copied from the frozen signal_created_at,
   * and the existing aggregate category_skill evidence. Quote ts/validated_at and
   * metadata_updated_at retain their separate meanings; none is wallet entry cost. Board quotes
   * read verified display-price and websocket caches only, with no inline provider request or
   * request-triggered REST refresh. Uncached outcomes remain null; retained quotes keep their
   * original observation clock and existing retention bound. Board category, min_grade and limit
   * are configurable; horizon clamps 1..48 and cap clamps 1..30. total counts selected admitted
   * rows before the cap. Signals exposes full ranked records and category-skill/source evidence
   * with default B grade floor, 12-hour horizon (clamp 1..48), page limit 20 (clamp 1..100) and
   * cursor. Observations requires wider_holder, in_play or emerging_pile and retains full records,
   * verified token IDs, midpoint price marks, holder/provider/directional clocks, snapshot_as_of,
   * degraded, degradation_reasons, coverage and source-generation/category funnel evidence.
   * Required degradation_reasons records each operational cause with canonical sport or null for
   * generation-wide evidence, and is empty only for a healthy generation. For sports and esports
   * reads, the first four coverage counts stay global across cohort/category/selectors;
   * selected_observations counts matching rows before pagination and returned_observations equals
   * data.length. An unmappable legacy category retains its zero-work empty generation with all
   * coverage counts zero and no degradation reasons, without reading the all-sports cache.
   * Intentional capacity_limited input, the one-page holder bound (holder_scan_complete=false,
   * counted in coverage.incomplete_holder_markets) and board_upcoming_status=not_configured do not
   * by themselves degrade a generation. Reconciled terminals prove accounting, not complete holder
   * coverage. Observation horizon stays 48 hours with 12-hour in-play kickoff lookback and
   * 30-second live snapshot ceiling. In-play additionally requires a coherent nonfuture original
   * live-source clock no older than 30 seconds at publication and every served reuse; compute and
   * missed-pass grace never renew that clock. Provider-confirmed live membership is observed
   * independently of rendered scores, quotes and holder enrichment. UI refresh-marker expiry or
   * score invalidation alone does not invalidate a separately observed provider membership.
   * Explicit provider-source invalidation or an invalid, incomplete, future, expired or missing
   * source remains unavailable. When one scheduled observation refresh misses its deadline, other
   * cohorts may keep serving the last snapshot for up to 45 more seconds, with its age in
   * meta.cache_age_s and its completion time in snapshot_as_of; a second missed refresh in a row
   * returns 503 read_model_warming. An expired in-play source returns 503 read_model_warming even
   * within generation grace. Funnel diagnostics describe the warmed generation/category accounting
   * rather than the selected league/type/ID input census. admission=most_held_48h with
   * cohort=wider_holder opts in to the most-held selection instead of the default one: per sport,
   * up to 8 markets kicking off within 48 hours, most graded holders first, then volume, then
   * soonest kickoff, at most 4 per event, recomputed every refresh; every row carries admitted_by
   * most_held_48h, the response echoes admission, and funnel, coverage and degradation describe
   * that selection.
   *
   * @returns One of the full board, ranked signals collection or cohort observations collection,
   * selected by view. ETag is emitted only for advanced views; Cache-Control is private, no-cache
   * for both advanced views.
   *
   * @throws {@link Markets.GetEdgeHunterError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getEdgeHunter(
    request: Markets.GetEdgeHunterRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV1EdgeHunterResponse, Markets.GetEdgeHunterError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/edge-hunter"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [
          { name: "view", value: request.view, schema: s.defaulted(viewSchema, View.Board) },
          { name: "category", value: request.category, schema: s.optional(s.string()) },
          {
            name: "cohort",
            value: request.cohort,
            schema: s.optional(s.lazy(() => cohortGetEdgeHunterSchema)),
          },
          {
            name: "admission",
            value: request.admission,
            schema: s.optional(s.lazy(() => admissionGetEdgeHunterSchema)),
          },
          {
            name: "min_grade",
            value: request.minGrade,
            schema: s.optional(s.lazy(() => minGradeVariantEjgovvSchema)),
          },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "horizon_hours", value: request.horizonHours, schema: s.optional(s.int()) },
          { name: "kind", value: request.kind, schema: s.optional(s.lazy(() => kindSportsSchema)) },
          { name: "sports", value: request.sports, schema: s.optional(s.array(s.string())) },
          { name: "leagues", value: request.leagues, schema: s.optional(s.array(s.string())) },
          { name: "market_types", value: request.marketTypes, schema: s.optional(s.array(s.string())) },
          { name: "condition_ids", value: request.conditionIds, schema: s.optional(s.array(s.string())) },
          { name: "event_slugs", value: request.eventSlugs, schema: s.optional(s.array(s.string())) },
          { name: "series_slugs", value: request.seriesSlugs, schema: s.optional(s.array(s.string())) },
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
        success: { kind: "json", schema: apiV1EdgeHunterResponseInternalSchema },
        errorFactory: Markets.GetEdgeHunterError,
      },
      options,
    );
  }

  /**
   * Get market OHLC price candles
   *
   * @remarks
   * Provider-first bucketed OHLC price candles for a market's outcome tokens, derived from our
   * stored copy of the Polymarket CLOB prices-history series (the same series the market-detail
   * chart renders; covers open and resolved markets). Because the stored data is daily, a 1d bucket
   * typically carries one point so its open/high/low/close all equal that day's close; 1w
   * aggregates real OHLC across the observed daily closes. No intraday fidelity is fabricated.
   * Query field names and recognized values are URL-decoded; duplicate recognized fields use the
   * last value and unknown fields are ignored. When both bounds are present, from must be less than
   * or equal to to; malformed or inverted bounds answer 400.
   *
   * @returns Provider-first market candles
   *
   * @throws {@link Markets.GetMarketCandlesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMarketCandles(
    request: Markets.GetMarketCandlesRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1MarketCandlesResponse, Markets.GetMarketCandlesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/market/{condition_id}/candles"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "condition_id", value: request.conditionId, schema: s.string() }],
        query: [
          {
            name: "resolution",
            value: request.resolution,
            schema: s.defaulted(resolutionGetMarketCandlesSchema, ResolutionGetMarketCandles._1D),
          },
          { name: "from", value: request.from, schema: s.optional(s.int()) },
          { name: "to", value: request.to, schema: s.optional(s.int()) },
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
        success: { kind: "json", schema: apiV1MarketCandlesResponseInternalSchema },
        errorFactory: Markets.GetMarketCandlesError,
      },
      options,
    );
  }

  /**
   * Get market context (Markdown)
   *
   * @remarks
   * Authenticated, self-contained Polymarket market evidence document. Renders the same typed data
   * as the market snapshot with trust included: identity, outcome labels and tokens, cached quotes,
   * liquidity, live sports, and per-source freshness or unavailable reasons. Provider text is
   * encoded as indented JSON data. Accepts raw or mkt_-prefixed condition IDs. Unknown markets
   * return 404. No ETag or conditional requests; use the snapshot JSON route for those.
   *
   * @returns Market evidence document (Markdown)
   *
   * @throws {@link Markets.GetMarketContextMarkdownError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMarketContextMarkdown(
    request: Markets.GetMarketContextMarkdownRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Markets.GetMarketContextMarkdownError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/market/{condition_id}/context.md"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "condition_id", value: request.conditionId, schema: s.string() }],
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
        errorFactory: Markets.GetMarketContextMarkdownError,
      },
      options,
    );
  }

  /**
   * Get a market's flow and top positions
   *
   * @remarks
   * Canonical since #16312; GET /api/v1/market/{condition_id}/intel is its deprecated alias and
   * serves the same body under object market_intel. One market's flow and top positions: the signed
   * flow of every tracked large trade in the window (net_flow_usd and its YES or NO direction), the
   * large-trade count, gross buy and sell volumes, and the top five graded trader positions.
   *
   * @returns One market's flow and top positions
   *
   * @throws {@link Markets.GetMarketFlowError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMarketFlow(
    request: Markets.GetMarketFlowRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1MarketFlowResponse, Markets.GetMarketFlowError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/market/{condition_id}/flow"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "condition_id", value: request.conditionId, schema: s.string() }],
        query: [
          {
            name: "timeframe",
            value: request.timeframe,
            schema: s.defaulted(timeframeSchema, Timeframe._24H),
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
        success: { kind: "json", schema: apiV1MarketFlowResponseInternalSchema },
        errorFactory: Markets.GetMarketFlowError,
      },
      options,
    );
  }

  /**
   * List a market's graded holders
   *
   * @remarks
   * The graded holder roster of one market, the list a Pick of the Day shows for its market, for
   * any Polymarket market: every S/A/B wallet with open shares on either outcome, from a complete
   * provider holder scan, each with its shares, Polymarket's own currentValue for the leg, its
   * grade, its win record in the market's category, and its badges. Both outcomes are listed; a
   * wallet holding both is listed once on its net side. Ordered by current_value_usd DESC, then
   * shares DESC, then address. The roster is computed at most once a minute per market and shared
   * by every caller; a page is cut from that roster, so paging is cheap and `total` is exact. An
   * answer whose scan saw no wallet at all (`scan.wallet_count` 0), on an open market before its
   * end date, is kept for up to an hour while no trade in that market is seen after the scan;
   * `meta.cache_age_s` gives its age. The route never widens past the graded cohort:
   * `scan.wallet_count` reports every wallet the walk saw, graded or not. An incomplete, unstable
   * or failed scan is a 503 with Retry-After, never a shorter list. Cold reads are shared per
   * account (#28752): a request for a market with no cached roster and no cached complete scan
   * walks Polymarket, and an account may start 6 such walks a minute, in bursts of up to 400. Over
   * that share the answer is 429 rate_limited with error.reason cold_read_limited and Retry-After,
   * and nothing is walked; a market whose roster or scan is cached, including one another caller
   * just read, still answers and spends no share. A complete scan in which no S, A or B wallet
   * holds either outcome is a 200 with an empty holders list and zero totals; retrying cannot
   * change it. The cohort is S, A and B by the wallet's current grade (`traders.latest_grade`); a
   * C, D, F or ungraded wallet is never listed here and appears only inside `scan.wallet_count`. A
   * count here will not match GET /api/v1/positions for the same market, and the cohort is only one
   * of three reasons: /positions reads the `wallet_positions` mirror rather than this live provider
   * scan, and without a `wallet` its `min_size` defaults to 100 USD, so it drops the smaller legs
   * this route keeps. Read a difference as all three, never as a grade count. This is current state
   * and takes no as-of parameter: the roster is at most 60 s old over a provider walk at most 180 s
   * old (an answer with no wallet at all, at most an hour), and `scan.fetched_at` is the only
   * timestamp on it. For a point-in-time roster, snapshot this route yourself on your own schedule;
   * the one frozen roster the API serves is `display_holders` on GET /api/v1/pick-of-the-day, for
   * that pick's market and backed side at publication.
   *
   * @returns One page of the market's graded holder roster.
   *
   * @throws {@link Markets.GetMarketHoldersError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMarketHolders(
    request: Markets.GetMarketHoldersRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1MarketHoldersResponse, Markets.GetMarketHoldersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/market/{condition_id}/holders"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "condition_id", value: request.conditionId, schema: s.string() }],
        query: [
          {
            name: "outcome",
            value: request.outcome,
            schema: s.defaulted(outcomeGetMarketHoldersSchema, OutcomeGetMarketHolders.All),
          },
          {
            name: "min_grade",
            value: request.minGrade,
            schema: s.defaulted(minGradeVariantEjgovvSchema, MinGradeVariantEjgovv.B),
          },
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
        success: { kind: "json", schema: apiV1MarketHoldersResponseInternalSchema },
        errorFactory: Markets.GetMarketHoldersError,
      },
      options,
    );
  }

  /**
   * Get market intelligence
   *
   * @remarks
   * Deprecated since #16312: use GET /api/v1/market/{condition_id}/flow, which serves the same body
   * under object market_flow. This path stays live until its sunset on 2027-02-01 (#29351), keeps
   * object market_intel, and answers with Deprecation, Sunset and successor Link headers; from that
   * date it answers 410 Gone with error.code endpoint_retired. One market's flow and top positions:
   * the signed flow of every tracked large trade in the window (net_flow_usd and its YES or NO
   * direction), the large-trade count, gross buy and sell volumes, and the top five graded trader
   * positions.
   *
   * @returns Market intelligence
   *
   * @throws {@link Markets.GetMarketIntelError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  getMarketIntel(
    request: Markets.GetMarketIntelRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1MarketIntelResponse, Markets.GetMarketIntelError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/market/{condition_id}/intel"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "condition_id", value: request.conditionId, schema: s.string() }],
        query: [
          {
            name: "timeframe",
            value: request.timeframe,
            schema: s.defaulted(timeframeSchema, Timeframe._24H),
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
        success: { kind: "json", schema: apiV1MarketIntelResponseInternalSchema },
        errorFactory: Markets.GetMarketIntelError,
      },
      options,
    );
  }

  /**
   * Get market live snapshot
   *
   * @remarks
   * Provider-first market card snapshot with canonical identity, outcome labels, cached top-of-book
   * when available, liquidity, live sports context, and explicit freshness/unavailable states.
   *
   * @returns Provider-first market snapshot
   *
   * @throws {@link Markets.GetMarketSnapshotError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMarketSnapshot(
    request: Markets.GetMarketSnapshotRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1MarketSnapshotResponse, Markets.GetMarketSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/market/{condition_id}/snapshot"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "condition_id", value: request.conditionId, schema: s.string() }],
        query: [
          {
            name: "expand[]",
            value: request.expand,
            schema: s.optional(s.array(s.lazy(() => expand0XinsiderComMarketsApiSchema))),
          },
          {
            name: "expand",
            value: request.expandQuery,
            schema: s.optional(s.array(s.lazy(() => expandGetMarketSnapshotSchema))),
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
        success: { kind: "json", schema: apiV1MarketSnapshotResponseInternalSchema },
        errorFactory: Markets.GetMarketSnapshotError,
      },
      options,
    );
  }

  /**
   * Retired sports edge endpoint
   *
   * @remarks
   * Retired permanently. Authenticated requests return 410 endpoint_retired and no sports data. Use
   * GET /api/v1/edge-hunter?view=observations with Max to retain the full records and advanced
   * query capabilities. Restart pagination at page one; retired route cursors cannot be reused.
   *
   * @throws {@link Markets.ListPreGameSideObservationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  listPreGameSideObservations(
    options?: RequestOptions,
  ): ApiPromise<undefined, Markets.ListPreGameSideObservationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/sports/pre-game-side-observations"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Markets.ListPreGameSideObservationsError,
      },
      options,
    );
  }

  /**
   * Retired sports edge endpoint
   *
   * @remarks
   * Retired permanently. Authenticated requests return 410 endpoint_retired and no sports data. Use
   * GET /api/v1/edge-hunter?view=signals with Max to retain the full records and advanced query
   * capabilities. Restart pagination at page one; retired route cursors cannot be reused.
   *
   * @throws {@link Markets.ListPreGameSidesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  listPreGameSides(options?: RequestOptions): ApiPromise<undefined, Markets.ListPreGameSidesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/sports/pre-game-sides"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Markets.ListPreGameSidesError,
      },
      options,
    );
  }

  /**
   * List ranked sharp-money flows
   *
   * @remarks
   * Canonical path for ranked sharp-money flows; /api/v1/markets/smart-money-flows remains live as
   * a deprecated byte-identical alias of it. Ranks sports and esports markets (#27306) by absolute
   * net S/A/B-grade whale flow over a requested timeframe. Use this discovery endpoint to answer
   * where sharp money is flowing before drilling into a specific market with
   * /api/v1/market/{condition_id}/flow. Pagination is anchored by an opaque cursor carrying the
   * first-page as_of timestamp, normalized effective filters, ranking revision and aggregate
   * collection revision; a changed filter or collection returns `cursor_expired` so callers request
   * the first page again.
   *
   * @returns Ranked market sharp-money flows
   *
   * @throws {@link Markets.ListSharpMoneyFlowsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSharpMoneyFlows(
    request: Markets.ListSharpMoneyFlowsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV1MarketsSharpMoneyFlowsResponse, Markets.ListSharpMoneyFlowsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/markets/sharp-money-flows"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [
          {
            name: "timeframe",
            value: request.timeframe,
            schema: s.defaulted(timeframeSchema, Timeframe._24H),
          },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "category", value: request.category, schema: s.optional(s.string()) },
          {
            name: "platform",
            value: request.platform,
            schema: s.defaulted(platformAllSchema, PlatformAll.All),
          },
          { name: "min_grade", value: request.minGrade, schema: s.defaulted(minGradeCSchema, MinGradeC.B) },
          { name: "direction", value: request.direction, schema: s.optional(s.lazy(() => directionSchema)) },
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
        success: { kind: "json", schema: apiV1MarketsSharpMoneyFlowsResponseInternalSchema },
        errorFactory: Markets.ListSharpMoneyFlowsError,
      },
      options,
    );
  }

  /**
   * List ranked sharp-money flows (deprecated alias)
   *
   * @remarks
   * Ranks sports and esports markets (#27306) by absolute net S/A/B-grade whale flow over a
   * requested timeframe. Use this discovery endpoint to answer where sharp money is flowing before
   * drilling into a specific market with /api/v1/market/{condition_id}/flow. Pagination is anchored
   * by an opaque cursor carrying the first-page as_of timestamp, normalized effective filters,
   * ranking revision and aggregate collection revision; a changed filter or collection returns
   * `cursor_expired` so callers request the first page again. Deprecated alias of GET
   * /api/v1/markets/sharp-money-flows, kept live until its sunset on 2027-02-01 (#29351); every
   * response carries `Deprecation: \@1783276950` (RFC 9745, 2026-07-05T18:42:30Z) and a `Link` to
   * the successor (`rel="successor-version"`) and to the versioning policy (`rel="deprecation"`).
   * `Sunset: Mon, 01 Feb 2027 00:00:00 GMT` (RFC 8594) names that date, after which the path
   * answers 410 Gone with error.code endpoint_retired.
   *
   * @returns Ranked market sharp-money flows
   *
   * @throws {@link Markets.ListSmartMoneyFlowsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  listSmartMoneyFlows(
    request: Markets.ListSmartMoneyFlowsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV1MarketsSmartMoneyFlowsResponse, Markets.ListSmartMoneyFlowsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/markets/smart-money-flows"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [
          {
            name: "timeframe",
            value: request.timeframe,
            schema: s.defaulted(timeframeSchema, Timeframe._24H),
          },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "category", value: request.category, schema: s.optional(s.string()) },
          {
            name: "platform",
            value: request.platform,
            schema: s.defaulted(platformAllSchema, PlatformAll.All),
          },
          { name: "min_grade", value: request.minGrade, schema: s.defaulted(minGradeCSchema, MinGradeC.B) },
          { name: "direction", value: request.direction, schema: s.optional(s.lazy(() => directionSchema)) },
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
        success: { kind: "json", schema: apiV1MarketsSmartMoneyFlowsResponseInternalSchema },
        errorFactory: Markets.ListSmartMoneyFlowsError,
      },
      options,
    );
  }

  /**
   * Retired sports edge endpoint
   *
   * @remarks
   * Retired permanently. Authenticated requests return 410 endpoint_retired and no sports data. Use
   * GET /api/v1/edge-hunter?view=observations with Max to retain the full records and advanced
   * query capabilities. Restart pagination at page one; retired route cursors cannot be reused.
   *
   * @throws {@link Markets.ListSportsEdgeObservationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  listSportsEdgeObservations(
    options?: RequestOptions,
  ): ApiPromise<undefined, Markets.ListSportsEdgeObservationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/sports-edge-observations"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Markets.ListSportsEdgeObservationsError,
      },
      options,
    );
  }

  /**
   * Retired sports edge endpoint
   *
   * @remarks
   * Retired permanently. Authenticated requests return 410 endpoint_retired and no sports data. Use
   * GET /api/v1/edge-hunter?view=signals with Max to retain the full records and advanced query
   * capabilities. Restart pagination at page one; retired route cursors cannot be reused.
   *
   * @throws {@link Markets.ListSportsEdgeSignalsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  listSportsEdgeSignals(options?: RequestOptions): ApiPromise<undefined, Markets.ListSportsEdgeSignalsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/sports-edge-signals"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Markets.ListSportsEdgeSignalsError,
      },
      options,
    );
  }

  /**
   * Search markets
   *
   * @remarks
   * Search prediction markets by keyword. Returns representative market matches with status,
   * category, and platform metadata. Cursor pagination advances over grouped market results rather
   * than raw sub-market rows. Returns sports and esports markets only (#27411).
   *
   * @returns Search results
   *
   * @throws {@link Markets.SearchMarketsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchMarkets(
    request: Markets.SearchMarketsRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1MarketsSearchResponse, Markets.SearchMarketsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/markets/search"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [
          { name: "q", value: request.q, schema: s.string() },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          {
            name: "status",
            value: request.status,
            schema: s.defaulted(statusActiveAllSchema, StatusActiveAll.All),
          },
          { name: "category", value: request.category, schema: s.optional(s.string()) },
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
        success: { kind: "json", schema: apiV1MarketsSearchResponseInternalSchema },
        errorFactory: Markets.SearchMarketsError,
      },
      options,
    );
  }
}

export namespace Markets {
  export type BatchGetMarketFlowRequest = {
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
    /** Batch market-flow request. Supply 1-25 condition IDs and an optional shared timeframe. */
    body: ApiV1MarketsFlowBatchRequest;
  };

  export class BatchGetMarketFlowError extends ApiError {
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

    static readonly errors: ErrorDecoders<BatchGetMarketFlowError> = [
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

  export type BatchGetMarketIntelRequest = {
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
    /**
     * Batch market-intelligence request. Supply 1-25 condition IDs and an optional shared
     * timeframe.
     */
    body: ApiV1MarketsIntelBatchRequest;
  };

  export class BatchGetMarketIntelError extends ApiError {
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

    static readonly errors: ErrorDecoders<BatchGetMarketIntelError> = [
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

  export type ExploreMarketsRequest = {
    /**
     * Filter by market category (case-insensitive). A canonical bucket name (e.g. Basketball)
     * matches every provider member that folds into it (NBA, WNBA, NCAAB); a raw provider value
     * also resolves to its bucket. Facet values are returned as the canonical bucket. Sports and
     * esports only (#27411): a category outside them returns 400 bad_request with param category
     * and names the accepted buckets.
     */
    category?: string;
    /**
     * Filter by market status. A market is closed once Polymarket has closed trading or it has
     * resolved, and active otherwise; all returns both.
     *
     * @default StatusActiveAll.All
     */
    status?: StatusActiveAll;
    /**
     * Filter by source platform. Explore is Polymarket-only; polymarket is the only supported value
     * and the parameter is accepted for backward-compatibility but does not change the result set.
     *
     * @default Platform0XinsiderComMarketsApi.Polymarket
     */
    platform?: Platform0XinsiderComMarketsApi;
    /**
     * Sort order for the discovery feed. `large_trades` ranks by large-trade activity; `whales` is
     * its deprecated spelling and selects the same order until its sunset on 2027-02-01 (#29352);
     * from then it answers 400 bad_request.
     *
     * @default Sort0XinsiderComMarketsApi.Trending
     */
    sort?: Sort0XinsiderComMarketsApi;
    /** Opaque pagination cursor from the previous response. */
    cursor?: string;
    /** Page size. Out-of-range values are clamped to 1..48. @default 24 */
    limit?: number;
    /** Keyword search against market titles. At most 64 characters before whitespace trimming. */
    q?: string;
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

  export const exploreMarketsRequestSchema: Schema<ExploreMarketsRequest> = s.lazySchema(() =>
    s.object<ExploreMarketsRequest>({
      category: s.optional(s.string()),
      status: s.defaulted(statusActiveAllSchema, StatusActiveAll.All),
      platform: s.defaulted(platform0XinsiderComMarketsApiSchema, Platform0XinsiderComMarketsApi.Polymarket),
      sort: s.defaulted(sort0XinsiderComMarketsApiSchema, Sort0XinsiderComMarketsApi.Trending),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(48)), 24),
      q: s.optional(s.string().check(s.maxLength(64))),
      xQueryValidation: s.optional(s.lazy(() => xQueryValidationSchema)),
      ifNoneMatch: s.optional(s.string()),
    }),
  );

  export class ExploreMarketsError extends ApiError {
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

    static readonly errors: ErrorDecoders<ExploreMarketsError> = [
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

  export type GetEdgeHunterRequest = {
    /**
     * Response mode. board preserves the full quoted board; signals exposes ranked records and
     * category evidence; observations exposes cohort measurements and accountable funnel evidence.
     * Defaults to board.
     *
     * @default View.Board
     */
    view?: View;
    /**
     * Legacy canonical bucket alias, now accepted in every view. Provider aliases canonicalize: NFL
     * reaches Football and EPL reaches Soccer. Use leagues for a league-specific selection. An
     * unmappable non-sport category returns an empty result and echoes category non_sport. Combines
     * with other selection axes using AND.
     */
    category?: string;
    /**
     * Required for view=observations; wider_holder, in_play or emerging_pile. Rejected for board
     * and signals. wider_holder covers pregame markets that view=signals does not list at its
     * widest selection (horizon_hours=48, min_grade=B, no selector), so until kickoff a market is
     * read in one view or the other. A market view=signals lists leaves wider_holder as
     * primary_slate_candidate, and is a wider_holder candidate again in the first refresh after
     * view=signals stops listing it; signals_as_of names the view=signals snapshot each refresh
     * read. Each refresh evaluates at most 8 markets per sport and cohort, wider_holder by soonest
     * kickoff (most graded holders first among equal kickoffs) and in_play by most graded holders,
     * so a market among a sport's 8 soonest stays evaluated until its game starts. wider_holder
     * also evaluates up to 8 more markets per sport that kick off within 24 hours, most graded
     * holders first, so the most-held markets appear up to a day before kickoff. Each of these
     * keeps its place in later refreshes until its game starts while its holder page still shows a
     * card or could not be read, so a more-held market waits for a free place instead of displacing
     * it. Each row's admitted_by names its place, most_held or soonest_kickoff. The rest count in
     * coverage.capacity_limited_markets. Emerging pile is a wider-holder projection with sharp_pct
     * in [0.75,0.85), complete holder scans and future kickoff, not an independent population or
     * arrival history.
     */
    cohort?: CohortGetEdgeHunter;
    /**
     * Opt-in admission rule for view=observations with cohort=wider_holder; rejected for every
     * other view and cohort. most_held_48h returns the most-held selection instead of the default
     * one: per sport, up to 8 wider_holder markets kicking off within 48 hours, most graded holders
     * first, then most volume, then soonest kickoff, at most 4 per event. It is recomputed every
     * refresh and keeps no place, so a more-held market displaces a less-held one; markets
     * view=signals lists stay excluded. Every row carries admitted_by most_held_48h, including a
     * market the default selection also evaluates, and the response echoes admission. funnel,
     * coverage, degraded and degradation_reasons describe this selection: a wider_holder candidate
     * it did not take counts as capacity_limited. Its markets that no default place covers are read
     * after every default market, at most once per 10 minutes, so a row can rest on a holder page
     * up to 15 minutes old (holder_snapshot_at). Omit for the default selection. Cursors and ETags
     * bind it.
     */
    admission?: AdmissionGetEdgeHunter;
    /**
     * Board and signals: S, A or B, default B. Requires a piled-side holder at the selected grade
     * floor or better, without removing other holders. Rejected for observations.
     */
    minGrade?: MinGradeVariantEjgovv;
    /**
     * Board row cap defaults to 30 and clamps integer values to 1..30; total counts selected
     * admitted rows before the cap. Signals and observations page size defaults to 20 and clamps to
     * 1..100.
     *
     * @default 20
     */
    limit?: number;
    /**
     * Opaque canonical Edge Hunter cursor from next_cursor. Bound to view, every normalized
     * selection axis, grade/horizon where applicable, source snapshot and ordering; observations
     * also bind cohort, admission and emerging cutoff. Changed selections or replaced snapshots
     * return cursor_expired. Rejected in board.
     */
    cursor?: string;
    /**
     * Kickoff window for board (default 48) or signals (default 12). Integer values clamp to 1..48.
     * Rejected for observations, whose pre-game universe is fixed at 48 hours with a 12-hour
     * in-play kickoff lookback.
     */
    horizonHours?: number;
    /**
     * All views: sports excludes the Esports bucket; esports selects only Esports. Omit for both.
     * Combines with other selections using AND. Selected reads echo normalized selection and
     * require frozen metadata readiness.
     */
    kind?: KindSports;
    /**
     * Canonical sport buckets, including Esports and Table Tennis, matched case-insensitively.
     * Unknown names and league aliases such as NFL are rejected in sports; use category for legacy
     * bucket aliases or leagues for exact league selection. Omission covers every sport admitted by
     * the selected view. All views. Repeat this query key or put comma-separated values inside a
     * value. Values normalize, sort and deduplicate; at most 100 supplied values before
     * deduplication. Values within this axis match OR; different selected axes match AND. An empty
     * selection is invalid. Filtering precedes the board cap or advanced pagination and is bound to
     * advanced cursors and ETags.
     */
    sports?: string[];
    /**
     * Normalized machine/provider league identities, such as nfl, cfb, nba, epl, cs2, lol, dota2 or
     * valorant. Known wire/tag aliases normalize; other provider keys match exact lowercase
     * identity. This is separate from category: category=NFL selects Football, while leagues=nfl
     * selects NFL only. Read market_context.league for authoritative values. All views. Repeat this
     * query key or put comma-separated values inside a value. Values normalize, sort and
     * deduplicate; at most 100 supplied values before deduplication. Values within this axis match
     * OR; different selected axes match AND. An empty selection is invalid. Filtering precedes the
     * board cap or advanced pagination and is bound to advanced cursors and ETags.
     */
    leagues?: string[];
    /**
     * Exact provider sports_market_type values. This is an open provider taxonomy, distinct from
     * exact market IDs. Read market_context.market_type; missing selected metadata excludes the
     * row. All views. Repeat this query key or put comma-separated values inside a value. Values
     * normalize, sort and deduplicate; at most 100 supplied values before deduplication. Values
     * within this axis match OR; different selected axes match AND. An empty selection is invalid.
     * Filtering precedes the board cap or advanced pagination and is bound to advanced cursors and
     * ETags.
     */
    marketTypes?: string[];
    /**
     * Exact market selections. Raw provider condition IDs and the existing mkt_-prefixed aliases
     * normalize to raw IDs. Unknown well-formed IDs return an empty result. All views. Repeat this
     * query key or put comma-separated values inside a value. Values normalize, sort and
     * deduplicate; at most 100 supplied values before deduplication. Values within this axis match
     * OR; different selected axes match AND. An empty selection is invalid. Filtering precedes the
     * board cap or advanced pagination and is bound to advanced cursors and ETags.
     */
    conditionIds?: string[];
    /**
     * Exact provider event slugs. Use event_slug returned on the row; no title or slug-prefix
     * guessing. All views. Repeat this query key or put comma-separated values inside a value.
     * Values normalize, sort and deduplicate; at most 100 supplied values before deduplication.
     * Values within this axis match OR; different selected axes match AND. An empty selection is
     * invalid. Filtering precedes the board cap or advanced pagination and is bound to advanced
     * cursors and ETags.
     */
    eventSlugs?: string[];
    /**
     * Exact provider series slugs. Read market_context.series_slug; a missing selected series
     * excludes the row. All views. Repeat this query key or put comma-separated values inside a
     * value. Values normalize, sort and deduplicate; at most 100 supplied values before
     * deduplication. Values within this axis match OR; different selected axes match AND. An empty
     * selection is invalid. Filtering precedes the board cap or advanced pagination and is bound to
     * advanced cursors and ETags.
     */
    seriesSlugs?: string[];
    /**
     * Set to strict to reject unsupported query names. By default, unknown query names are ignored
     * and reported in X-Query-Ignored.
     */
    xQueryValidation?: XQueryValidation;
    /**
     * Conditional validator for view=signals or view=observations only. A semantic match returns
     * 304 with no body. The default board does not emit ETag or return 304.
     */
    ifNoneMatch?: string;
  };

  export const getEdgeHunterRequestSchema: Schema<GetEdgeHunterRequest> = s.lazySchema(() =>
    s.object<GetEdgeHunterRequest>({
      view: s.defaulted(viewSchema, View.Board),
      category: s.optional(s.string()),
      cohort: s.optional(s.lazy(() => cohortGetEdgeHunterSchema)),
      admission: s.optional(s.lazy(() => admissionGetEdgeHunterSchema)),
      minGrade: s.optional(s.lazy(() => minGradeVariantEjgovvSchema)),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
      cursor: s.optional(s.string()),
      horizonHours: s.optional(s.int()),
      kind: s.optional(s.lazy(() => kindSportsSchema)),
      sports: s.optional(s.array(s.string().check(s.minLength(1))).check(s.minLength(1), s.maxLength(100))),
      leagues: s.optional(s.array(s.string().check(s.minLength(1))).check(s.minLength(1), s.maxLength(100))),
      marketTypes: s.optional(
        s.array(s.string().check(s.minLength(1))).check(s.minLength(1), s.maxLength(100)),
      ),
      conditionIds: s.optional(
        s.array(s.string().check(s.minLength(1))).check(s.minLength(1), s.maxLength(100)),
      ),
      eventSlugs: s.optional(
        s.array(s.string().check(s.minLength(1))).check(s.minLength(1), s.maxLength(100)),
      ),
      seriesSlugs: s.optional(
        s.array(s.string().check(s.minLength(1))).check(s.minLength(1), s.maxLength(100)),
      ),
      xQueryValidation: s.optional(s.lazy(() => xQueryValidationSchema)),
      ifNoneMatch: s.optional(s.string()),
    }),
  );

  export class GetEdgeHunterError extends ApiError {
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
      | Declared<"error304", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEdgeHunterError> = [
      { on: 400, kind: "apiErrorModel", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 401, kind: "apiErrorModel2", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 402, kind: "apiErrorModel3", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 403, kind: "apiErrorModel4", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 408, kind: "apiErrorModel5", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 423, kind: "apiErrorModel6", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 429, kind: "apiErrorModel7", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 500, kind: "apiErrorModel8", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 503, kind: "apiErrorModel9", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 304, kind: "error304", decode: { kind: "empty" } },
    ];
  }

  export type GetMarketCandlesRequest = {
    /**
     * Market condition ID. Accepts the raw provider-backed condition_id returned by
     * /api/v1/markets/search or /api/v1/markets/explore, or the mkt_-prefixed market.id emitted by
     * V1 responses.
     */
    conditionId: string;
    /**
     * Bucketing granularity. 1d aggregates by UTC calendar day, 1w by ISO week (Monday 00:00 UTC
     * start). Defaults to 1d.
     *
     * @default ResolutionGetMarketCandles._1D
     */
    resolution?: ResolutionGetMarketCandles;
    /**
     * Exclusive lower bound as a URL-decoded unix timestamp in seconds; points at or before this
     * timestamp are omitted (the underlying daily snapshot read filters bucket_start > from). If to
     * is also present, from must be less than or equal to to. Note: for resolution=1w a surviving
     * mid-week point can yield a weekly candle whose t (Monday 00:00 UTC) precedes from.
     */
    from?: number;
    /**
     * Inclusive upper bound as a URL-decoded unix timestamp in seconds; points after this timestamp
     * are omitted. If from is also present, from must be less than or equal to to.
     */
    to?: number;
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

  export class GetMarketCandlesError extends ApiError {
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

    static readonly errors: ErrorDecoders<GetMarketCandlesError> = [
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

  export type GetMarketContextMarkdownRequest = {
    /**
     * Market condition ID. Accepts the raw provider-backed condition_id returned by
     * /api/v1/markets/search or /api/v1/markets/explore, or the mkt_-prefixed market.id emitted by
     * V1 responses.
     */
    conditionId: string;
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
  };

  export class GetMarketContextMarkdownError extends ApiError {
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

    static readonly errors: ErrorDecoders<GetMarketContextMarkdownError> = [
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

  export type GetMarketFlowRequest = {
    /**
     * Market condition ID. Accepts the raw provider-backed condition_id returned by
     * /api/v1/markets/search or the mkt_-prefixed market.id emitted by V1 responses.
     */
    conditionId: string;
    /** Lookback window for whale flow aggregation. @default Timeframe._24H */
    timeframe?: Timeframe;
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

  export class GetMarketFlowError extends ApiError {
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

    static readonly errors: ErrorDecoders<GetMarketFlowError> = [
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

  export type GetMarketHoldersRequest = {
    /**
     * Market condition ID. Accepts the raw provider-backed condition_id returned by
     * /api/v1/markets/search or the mkt_-prefixed market.id emitted by V1 responses.
     */
    conditionId: string;
    /**
     * Keep holders netting one side. `all` (default) lists both.
     *
     * @default OutcomeGetMarketHolders.All
     */
    outcome?: OutcomeGetMarketHolders;
    /**
     * Narrow within the graded cohort: `S` keeps S, `A` keeps S and A, `B` (default) keeps S, A and
     * B. `C`, `D` and `F` are rejected with 400: the route lists the S/A/B cohort only. The cohort
     * is the wallet's current grade (`traders.latest_grade`), so no value here reaches a C, D, F or
     * ungraded holder; those are counted only in `scan.wallet_count`. `min_grade=D` on GET
     * /api/v1/positions does return C and D, which is one of the three reasons the two routes'
     * counts differ for the same market.
     *
     * @default MinGradeVariantEjgovv.B
     */
    minGrade?: MinGradeVariantEjgovv;
    /** Maximum holders per page. Out-of-range values are clamped to 1..100. @default 20 */
    limit?: number;
    /**
     * Opaque pagination cursor from the previous response's next_cursor. New cursors carry an
     * absolute next offset bound to normalized condition_id, outcome and effective min_grade, so
     * limit can change without skipping or repeating rows on the same roster. Different
     * market/filter bindings return 400 bad_request with param=cursor; omitted filters match all/B
     * and mkt_-prefixed IDs match their raw condition_id. Page-only cursors from before 2026-10-02
     * are no longer accepted and return 400 bad_request with param=cursor; restart without a
     * cursor. A cursor remains valid across roster refreshes, which can still repeat or skip
     * holders as the live roster changes.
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
     * Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with
     * an empty body.
     */
    ifNoneMatch?: string;
  };

  export const getMarketHoldersRequestSchema: Schema<GetMarketHoldersRequest> = s.lazySchema(() =>
    s.object<GetMarketHoldersRequest>({
      conditionId: s.string(),
      outcome: s.defaulted(outcomeGetMarketHoldersSchema, OutcomeGetMarketHolders.All),
      minGrade: s.defaulted(minGradeVariantEjgovvSchema, MinGradeVariantEjgovv.B),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
      cursor: s.optional(s.string()),
      xQueryValidation: s.optional(s.lazy(() => xQueryValidationSchema)),
      ifNoneMatch: s.optional(s.string()),
    }),
  );

  export class GetMarketHoldersError extends ApiError {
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

    static readonly errors: ErrorDecoders<GetMarketHoldersError> = [
      { on: 304, kind: "error304", decode: { kind: "empty" } },
      { on: 400, kind: "apiErrorModel", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 401, kind: "apiErrorModel2", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 402, kind: "apiErrorModel3", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 403, kind: "apiErrorModel4", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 404, kind: "apiErrorModel5", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 408, kind: "apiErrorModel6", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 429, kind: "apiErrorModel7", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 500, kind: "apiErrorModel8", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 503, kind: "apiErrorModel9", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }

  export type GetMarketIntelRequest = {
    /**
     * Market condition ID. Accepts the raw provider-backed condition_id returned by
     * /api/v1/markets/search or the mkt_-prefixed market.id emitted by V1 responses.
     */
    conditionId: string;
    /** Lookback window for whale flow aggregation. @default Timeframe._24H */
    timeframe?: Timeframe;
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

  export class GetMarketIntelError extends ApiError {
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

    static readonly errors: ErrorDecoders<GetMarketIntelError> = [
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

  export type GetMarketSnapshotRequest = {
    /**
     * Market condition ID. Accepts the raw provider-backed condition_id returned by
     * /api/v1/markets/search or /api/v1/markets/explore, or the mkt_-prefixed market.id emitted by
     * V1 responses.
     */
    conditionId: string;
    /** Backward-compatible alias for expand. Repeatable: trust. */
    expand?: Expand0XinsiderComMarketsApi[];
    /** Include trust metadata for current_price and spread_bps. Repeatable: trust. */
    expandQuery?: ExpandGetMarketSnapshot[];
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

  export class GetMarketSnapshotError extends ApiError {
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

    static readonly errors: ErrorDecoders<GetMarketSnapshotError> = [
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

  export class ListPreGameSideObservationsError extends ApiError {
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

    static readonly errors: ErrorDecoders<ListPreGameSideObservationsError> = [
      { on: 400, kind: "apiErrorModel", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 401, kind: "apiErrorModel2", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 402, kind: "apiErrorModel3", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 403, kind: "apiErrorModel4", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 408, kind: "apiErrorModel5", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 423, kind: "apiErrorModel6", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 429, kind: "apiErrorModel7", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 500, kind: "apiErrorModel8", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 503, kind: "apiErrorModel9", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 410, kind: "apiErrorModel10", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }

  export class ListPreGameSidesError extends ApiError {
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

    static readonly errors: ErrorDecoders<ListPreGameSidesError> = [
      { on: 400, kind: "apiErrorModel", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 401, kind: "apiErrorModel2", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 402, kind: "apiErrorModel3", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 403, kind: "apiErrorModel4", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 408, kind: "apiErrorModel5", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 423, kind: "apiErrorModel6", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 429, kind: "apiErrorModel7", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 500, kind: "apiErrorModel8", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 503, kind: "apiErrorModel9", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 410, kind: "apiErrorModel10", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }

  export type ListSharpMoneyFlowsRequest = {
    /** Lookback window for grade-filtered whale flow aggregation. @default Timeframe._24H */
    timeframe?: Timeframe;
    /** Page size. Out-of-range values are clamped to 1..100. @default 20 */
    limit?: number;
    /**
     * Opaque cursor from previous response's next_cursor. Encodes the first-page as_of timestamp,
     * normalized effective filters, ranking and aggregate collection revisions, plus the last row's
     * absolute net flow and condition_id. A changed filter or collection returns cursor_expired;
     * request the first page again.
     */
    cursor?: string;
    /**
     * Filter by market category (case-insensitive). A canonical bucket name (e.g. Basketball)
     * matches every provider member that folds into it (NBA, WNBA, NCAAB); a raw provider value
     * also resolves to its bucket. Sports and esports only (#27306): a category outside them
     * returns 400 bad_request with param category and names the accepted buckets.
     */
    category?: string;
    /** Filter by source platform. all is a request-side no-op. @default PlatformAll.All */
    platform?: PlatformAll;
    /**
     * Minimum latest trader grade included in the flow. Default B means S/A/B only; unranked
     * traders are excluded.
     *
     * @default MinGradeC.B
     */
    minGrade?: MinGradeC;
    /** Optional post-aggregate flow direction filter. */
    direction?: Direction;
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

  export const listSharpMoneyFlowsRequestSchema: Schema<ListSharpMoneyFlowsRequest> = s.lazySchema(() =>
    s.object<ListSharpMoneyFlowsRequest>({
      timeframe: s.defaulted(timeframeSchema, Timeframe._24H),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
      cursor: s.optional(s.string()),
      category: s.optional(s.string()),
      platform: s.defaulted(platformAllSchema, PlatformAll.All),
      minGrade: s.defaulted(minGradeCSchema, MinGradeC.B),
      direction: s.optional(s.lazy(() => directionSchema)),
      xQueryValidation: s.optional(s.lazy(() => xQueryValidationSchema)),
      ifNoneMatch: s.optional(s.string()),
    }),
  );

  export class ListSharpMoneyFlowsError extends ApiError {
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

    static readonly errors: ErrorDecoders<ListSharpMoneyFlowsError> = [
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

  export type ListSmartMoneyFlowsRequest = {
    /** Lookback window for grade-filtered whale flow aggregation. @default Timeframe._24H */
    timeframe?: Timeframe;
    /** Page size. Out-of-range values are clamped to 1..100. @default 20 */
    limit?: number;
    /**
     * Opaque cursor from previous response's next_cursor. Encodes the first-page as_of timestamp,
     * normalized effective filters, ranking and aggregate collection revisions, plus the last row's
     * absolute net flow and condition_id. A changed filter or collection returns cursor_expired;
     * request the first page again.
     */
    cursor?: string;
    /**
     * Filter by market category (case-insensitive). A canonical bucket name (e.g. Basketball)
     * matches every provider member that folds into it (NBA, WNBA, NCAAB); a raw provider value
     * also resolves to its bucket. Sports and esports only (#27306): a category outside them
     * returns 400 bad_request with param category and names the accepted buckets.
     */
    category?: string;
    /** Filter by source platform. all is a request-side no-op. @default PlatformAll.All */
    platform?: PlatformAll;
    /**
     * Minimum latest trader grade included in the flow. Default B means S/A/B only; unranked
     * traders are excluded.
     *
     * @default MinGradeC.B
     */
    minGrade?: MinGradeC;
    /** Optional post-aggregate flow direction filter. */
    direction?: Direction;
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

  export const listSmartMoneyFlowsRequestSchema: Schema<ListSmartMoneyFlowsRequest> = s.lazySchema(() =>
    s.object<ListSmartMoneyFlowsRequest>({
      timeframe: s.defaulted(timeframeSchema, Timeframe._24H),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
      cursor: s.optional(s.string()),
      category: s.optional(s.string()),
      platform: s.defaulted(platformAllSchema, PlatformAll.All),
      minGrade: s.defaulted(minGradeCSchema, MinGradeC.B),
      direction: s.optional(s.lazy(() => directionSchema)),
      xQueryValidation: s.optional(s.lazy(() => xQueryValidationSchema)),
      ifNoneMatch: s.optional(s.string()),
    }),
  );

  export class ListSmartMoneyFlowsError extends ApiError {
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

    static readonly errors: ErrorDecoders<ListSmartMoneyFlowsError> = [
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

  export class ListSportsEdgeObservationsError extends ApiError {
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

    static readonly errors: ErrorDecoders<ListSportsEdgeObservationsError> = [
      { on: 400, kind: "apiErrorModel", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 401, kind: "apiErrorModel2", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 402, kind: "apiErrorModel3", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 403, kind: "apiErrorModel4", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 408, kind: "apiErrorModel5", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 423, kind: "apiErrorModel6", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 429, kind: "apiErrorModel7", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 500, kind: "apiErrorModel8", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 503, kind: "apiErrorModel9", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 410, kind: "apiErrorModel10", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }

  export class ListSportsEdgeSignalsError extends ApiError {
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

    static readonly errors: ErrorDecoders<ListSportsEdgeSignalsError> = [
      { on: 400, kind: "apiErrorModel", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 401, kind: "apiErrorModel2", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 402, kind: "apiErrorModel3", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 403, kind: "apiErrorModel4", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 408, kind: "apiErrorModel5", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 423, kind: "apiErrorModel6", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 429, kind: "apiErrorModel7", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 500, kind: "apiErrorModel8", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 503, kind: "apiErrorModel9", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 410, kind: "apiErrorModel10", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }

  export type SearchMarketsRequest = {
    /**
     * Search query. Must be 1-512 characters before whitespace trimming and non-empty after
     * trimming.
     */
    q: string;
    /**
     * Maximum number of matching markets to return. Out-of-range values are clamped to 1..100.
     *
     * @default 20
     */
    limit?: number;
    /** Pagination cursor from previous response's next_cursor. */
    cursor?: string;
    /**
     * Filter by market status. A market is closed once Polymarket has closed trading or it has
     * resolved, and active otherwise; all returns both.
     *
     * @default StatusActiveAll.All
     */
    status?: StatusActiveAll;
    /**
     * Filter by category. Sports and esports only (#27411): a category outside them returns 400
     * bad_request with param category and names the accepted buckets.
     */
    category?: string;
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
  };

  export const searchMarketsRequestSchema: Schema<SearchMarketsRequest> = s.lazySchema(() =>
    s.object<SearchMarketsRequest>({
      q: s.string().check(s.minLength(1), s.maxLength(512)),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
      cursor: s.optional(s.string()),
      status: s.defaulted(statusActiveAllSchema, StatusActiveAll.All),
      category: s.optional(s.string()),
      xQueryValidation: s.optional(s.lazy(() => xQueryValidationSchema)),
    }),
  );

  export class SearchMarketsError extends ApiError {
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

    static readonly errors: ErrorDecoders<SearchMarketsError> = [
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
