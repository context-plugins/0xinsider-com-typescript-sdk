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
  apiV1ReportsDailyResponseInternalSchema,
  type ApiV1ReportsDailyResponse,
} from "../models/api-v1-reports-daily-response.js";
import {
  apiV1ReportsMonthlyResponseInternalSchema,
  type ApiV1ReportsMonthlyResponse,
} from "../models/api-v1-reports-monthly-response.js";
import {
  apiV1ReportsResponseInternalSchema,
  type ApiV1ReportsResponse,
} from "../models/api-v1-reports-response.js";
import {
  apiV1ReportsWeeklyResponseInternalSchema,
  type ApiV1ReportsWeeklyResponse,
} from "../models/api-v1-reports-weekly-response.js";
import { granularitySchema, type Granularity } from "../models/granularity.js";
import { xQueryValidationSchema, type XQueryValidation } from "../models/xquery-validation.js";
import type { Servers } from "../servers.js";

/**
 * Daily, weekly, monthly, and trader export report snapshots.
 */
export class Reports {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Daily report snapshot
   *
   * @remarks
   * Returns a dated daily whale-activity report snapshot with source_range, snapshot.status,
   * completeness, and reconciliation metadata. Report whale volume is local whale-alert activity
   * volume, not provider lifetime trader volume.
   *
   * @returns Daily report snapshot
   *
   * @throws {@link Reports.GetDailyReportSnapshotError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDailyReportSnapshot(
    request: Reports.GetDailyReportSnapshotRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1ReportsDailyResponse, Reports.GetDailyReportSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/reports/daily"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [{ name: "date", value: request.date, schema: s.string() }],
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
        success: { kind: "json", schema: apiV1ReportsDailyResponseInternalSchema },
        errorFactory: Reports.GetDailyReportSnapshotError,
      },
      options,
    );
  }

  /**
   * Monthly report snapshot
   *
   * @remarks
   * Returns a UTC monthly whale-activity report snapshot with source_range, completeness, and
   * reconciliation metadata.
   *
   * @returns Monthly report snapshot
   *
   * @throws {@link Reports.GetMonthlyReportSnapshotError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMonthlyReportSnapshot(
    request: Reports.GetMonthlyReportSnapshotRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1ReportsMonthlyResponse, Reports.GetMonthlyReportSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/reports/monthly"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [{ name: "month", value: request.month, schema: s.string() }],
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
        success: { kind: "json", schema: apiV1ReportsMonthlyResponseInternalSchema },
        errorFactory: Reports.GetMonthlyReportSnapshotError,
      },
      options,
    );
  }

  /**
   * Unified report snapshot (granularity selector)
   *
   * @remarks
   * Unified convenience route (#4975) that consolidates the three singular report routes.
   * Dispatches to the exact per-granularity cap (daily 50, weekly 100, monthly 200) and date window
   * the legacy /api/v1/reports/{daily,weekly,monthly} routes use, so the response body is
   * byte-identical to the matching legacy route for the same period. An ISO weekly period is a
   * durable canonical snapshot; an explicit weekly from,to pair is an exact ephemeral range limited
   * to 31 inclusive UTC days and never creates a persisted snapshot identity. A wider explicit
   * range returns 400 invalid_query. The three legacy routes stay live. Also reachable via the MCP
   * get_report selector.
   *
   * @returns Daily report snapshot
   *
   * @throws {@link Reports.GetReportsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getReports(
    request: Reports.GetReportsRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1ReportsResponse, Reports.GetReportsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/reports"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [
          { name: "granularity", value: request.granularity, schema: granularitySchema },
          { name: "period", value: request.period, schema: s.string() },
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
        success: { kind: "json", schema: apiV1ReportsResponseInternalSchema },
        errorFactory: Reports.GetReportsError,
      },
      options,
    );
  }

  /**
   * Weekly report snapshot
   *
   * @remarks
   * Returns a weekly whale-activity report snapshot. Pass an ISO YYYY-WW token for a durable
   * canonical snapshot, or an exact from/to UTC range of at most 31 inclusive days for an ephemeral
   * response. The response identifies closed ranges as final and current ranges as rolling.
   *
   * @returns Weekly report snapshot
   *
   * @throws {@link Reports.GetWeeklyReportSnapshotError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getWeeklyReportSnapshot(
    request: Reports.GetWeeklyReportSnapshotRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV1ReportsWeeklyResponse, Reports.GetWeeklyReportSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/reports/weekly"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [
          { name: "from", value: request.from, schema: s.optional(s.string()) },
          { name: "to", value: request.to, schema: s.optional(s.string()) },
          { name: "week", value: request.week, schema: s.optional(s.string()) },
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
        success: { kind: "json", schema: apiV1ReportsWeeklyResponseInternalSchema },
        errorFactory: Reports.GetWeeklyReportSnapshotError,
      },
      options,
    );
  }
}

export namespace Reports {
  export type GetDailyReportSnapshotRequest = {
    /**
     * UTC report date in YYYY-MM-DD format, from 2024-03-01 (the first day report data covers)
     * through tomorrow UTC. Any other date returns 400 bad_request with error.param=date.
     */
    date: string;
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
  };

  export const getDailyReportSnapshotRequestSchema: Schema<GetDailyReportSnapshotRequest> = s.lazySchema(() =>
    s.object<GetDailyReportSnapshotRequest>({
      date: s.string().check(s.pattern("^\\d{4}-\\d{2}-\\d{2}$")),
      xQueryValidation: s.optional(s.lazy(() => xQueryValidationSchema)),
    }),
  );

  export class GetDailyReportSnapshotError extends ApiError {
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

    static readonly errors: ErrorDecoders<GetDailyReportSnapshotError> = [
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

  export type GetMonthlyReportSnapshotRequest = {
    /**
     * UTC report month in YYYY-MM format. A month that ends before 2024-03-01, the first day report
     * data covers, or starts after tomorrow UTC returns 400 bad_request with error.param=month.
     */
    month: string;
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
  };

  export const getMonthlyReportSnapshotRequestSchema: Schema<GetMonthlyReportSnapshotRequest> = s.lazySchema(
    () =>
      s.object<GetMonthlyReportSnapshotRequest>({
        month: s.string().check(s.pattern("^\\d{4}-\\d{2}$")),
        xQueryValidation: s.optional(s.lazy(() => xQueryValidationSchema)),
      }),
  );

  export class GetMonthlyReportSnapshotError extends ApiError {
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

    static readonly errors: ErrorDecoders<GetMonthlyReportSnapshotError> = [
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

  export type GetReportsRequest = {
    /** Report granularity selector. */
    granularity: Granularity;
    /**
     * Period token for the granularity. daily: UTC date YYYY-MM-DD. weekly: ISO week YYYY-WW for a
     * durable canonical snapshot, or a from,to YYYY-MM-DD pair for an exact ephemeral range limited
     * to 31 inclusive UTC days. A wider explicit range returns 400 invalid_query. monthly: UTC
     * month YYYY-MM. A period that ends before 2024-03-01, the first day report data covers, or
     * starts after tomorrow UTC returns 400 bad_request with error.param=period.
     */
    period: string;
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
  };

  export const getReportsRequestSchema: Schema<GetReportsRequest> = s.lazySchema(() =>
    s.object<GetReportsRequest>({
      granularity: granularitySchema,
      period: s.string().check(s.minLength(1)),
      xQueryValidation: s.optional(s.lazy(() => xQueryValidationSchema)),
    }),
  );

  export class GetReportsError extends ApiError {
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

    static readonly errors: ErrorDecoders<GetReportsError> = [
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

  export type GetWeeklyReportSnapshotRequest = {
    /**
     * UTC source-range start in YYYY-MM-DD format; required with to. Together with to, selects an
     * exact ephemeral range of at most 31 inclusive UTC days. A start after tomorrow UTC returns
     * 400 bad_request with error.param=from.
     */
    from?: string;
    /**
     * UTC source-range end in YYYY-MM-DD format; required with from. Together with from, selects an
     * exact ephemeral range of at most 31 inclusive UTC days. An end before 2024-03-01, the first
     * day report data covers, returns 400 bad_request with error.param=to.
     */
    to?: string;
    /**
     * ISO week selector in YYYY-WW format; alternative to from/to. Selects a durable canonical
     * snapshot. A week that ends before 2024-03-01, the first day report data covers, or starts
     * after tomorrow UTC returns 400 bad_request with error.param=week.
     */
    week?: string;
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
  };

  export const getWeeklyReportSnapshotRequestSchema: Schema<GetWeeklyReportSnapshotRequest> = s.lazySchema(
    () =>
      s.object<GetWeeklyReportSnapshotRequest>({
        from: s.optional(s.string().check(s.pattern("^\\d{4}-\\d{2}-\\d{2}$"))),
        to: s.optional(s.string().check(s.pattern("^\\d{4}-\\d{2}-\\d{2}$"))),
        week: s.optional(s.string().check(s.pattern("^\\d{4}-\\d{2}$"))),
        xQueryValidation: s.optional(s.lazy(() => xQueryValidationSchema)),
      }),
  );

  export class GetWeeklyReportSnapshotError extends ApiError {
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

    static readonly errors: ErrorDecoders<GetWeeklyReportSnapshotError> = [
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
