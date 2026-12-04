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
  apiV1EventsFeedSinceResponseInternalSchema,
  type ApiV1EventsFeedSinceResponse,
} from "../models/api-v1-events-feed-since-response.js";
import {
  expandGetEventReplaySinceSchema,
  type ExpandGetEventReplaySince,
} from "../models/expand-get-event-replay-since.js";
import { expandSchema, type Expand } from "../models/expand.js";
import {
  minGradeGetEventReplaySinceSchema,
  type MinGradeGetEventReplaySince,
} from "../models/min-grade-get-event-replay-since.js";
import { minSizeInternalSchema, minSizeSchema, type MinSize } from "../models/unions/min-size.js";
import { xQueryValidationSchema, type XQueryValidation } from "../models/xquery-validation.js";
import type { Servers } from "../servers.js";

/**
 * Durable public event replay streams.
 */
export class Events {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Replay public large-trade events
   *
   * @remarks
   * Returns durable public large-trade events strictly after an opaque cursor, in commit order:
   * events are ordered by the position at which their write became visible to every reader
   * (whale_alerts.inserted_xid), then by whale_alerts.id, and a page never reaches past the oldest
   * write transaction still open when it was read. A trade whose id is lower than one already
   * delivered but whose write finished later is therefore delivered on a later request instead of
   * being skipped (#16180). This is a separate API-key contract from the browser/session
   * /api/events/feed stream: browser-only and private alert, following, radar, and position patch
   * events are excluded until they have a durable public outbox. Carries large trades on sports and
   * esports markets only (#27430).
   *
   * @returns Public event replay window
   *
   * @throws {@link Events.GetEventReplaySinceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getEventReplaySince(
    request: Events.GetEventReplaySinceRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV1EventsFeedSinceResponse, Events.GetEventReplaySinceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/events/feed/since"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 50) },
          { name: "trader", value: request.trader, schema: s.optional(s.string()) },
          { name: "condition_id", value: request.conditionId, schema: s.optional(s.string()) },
          {
            name: "min_grade",
            value: request.minGrade,
            schema: s.optional(s.lazy(() => minGradeGetEventReplaySinceSchema)),
          },
          {
            name: "min_size",
            value: request.minSize,
            schema: s.optional(s.lazy(() => minSizeInternalSchema)),
          },
          {
            name: "expand[]",
            value: request.expand,
            schema: s.optional(s.array(s.lazy(() => expandGetEventReplaySinceSchema))),
          },
          {
            name: "expand",
            value: request.expandQuery,
            schema: s.optional(s.array(s.lazy(() => expandSchema))),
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
        success: { kind: "json", schema: apiV1EventsFeedSinceResponseInternalSchema },
        errorFactory: Events.GetEventReplaySinceError,
      },
      options,
    );
  }
}

export namespace Events {
  export type GetEventReplaySinceRequest = {
    /**
     * Opaque event replay cursor returned as next_cursor by a prior response. The cursor maps to
     * the global (whale_alerts.inserted_xid, whale_alerts.id) commit-order position, is valid
     * across backend replicas, and is bound to the filter set the walk ran with (trader,
     * condition_id, min_grade, min_size): presenting it under different filters answers 400
     * bad_request with error.reason cursor_expired, and the walk restarts without a cursor. Cursors
     * issued before 2026-09-22 (id-only) stay accepted and are bound to no filters. Omit to fetch
     * the latest durable public suffix.
     */
    cursor?: string;
    /**
     * Maximum durable public whale-trade events to return. Out-of-range values are clamped to
     * 1..100.
     *
     * @default 50
     */
    limit?: number;
    /**
     * Only this wallet's trades: a wallet address, trd_-prefixed trader id or username resolved
     * against the traders table. Bound to the cursor: a cursor issued under other filters answers
     * 400 with error.reason cursor_expired. An unknown trader matches nothing and the walk still
     * advances.
     */
    trader?: string;
    /**
     * Only trades on this market: the raw provider condition_id or its mkt_-prefixed id. Bound to
     * the cursor.
     */
    conditionId?: string;
    /**
     * Only trades by wallets at this grade or better (S best), read from the wallet's newest
     * ranking at request time; a wallet with no grade never passes. Bound to the cursor.
     */
    minGrade?: MinGradeGetEventReplaySince;
    /**
     * Only trades of at least this USD amount. Decimal and scientific query spellings normalize
     * exactly to cents, rounding half away from zero; maximum 1e15 USD. Pass the dataset
     * continuation decimal string unchanged to preserve the bound. Bound to the cursor.
     */
    minSize?: MinSize;
    /** Backward-compatible alias for expand. Repeatable: trade. */
    expand?: ExpandGetEventReplaySince[];
    /**
     * Repeatable. trade adds the public trade read to every event (the object GET
     * /api/v1/whale-trades/{id} returns for it), from one query per page, so a page of 100 events
     * needs no per-event detail request. Not bound to the cursor: switch it on or off mid-walk.
     */
    expandQuery?: Expand[];
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
  };

  export const getEventReplaySinceRequestSchema: Schema<GetEventReplaySinceRequest> = s.lazySchema(() =>
    s.object<GetEventReplaySinceRequest>({
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 50),
      trader: s.optional(s.string()),
      conditionId: s.optional(s.string()),
      minGrade: s.optional(s.lazy(() => minGradeGetEventReplaySinceSchema)),
      minSize: s.optional(s.lazy(() => minSizeSchema)),
      expand: s.optional(s.array(s.lazy(() => expandGetEventReplaySinceSchema))),
      expandQuery: s.optional(s.array(s.lazy(() => expandSchema))),
      xQueryValidation: s.optional(s.lazy(() => xQueryValidationSchema)),
    }),
  );

  export class GetEventReplaySinceError extends ApiError {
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

    static readonly errors: ErrorDecoders<GetEventReplaySinceError> = [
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
