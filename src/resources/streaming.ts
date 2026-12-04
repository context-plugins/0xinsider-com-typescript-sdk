import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { anyAuth } from "../core/auth/schemes.js";
import type { EventStream } from "../core/event-stream.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { apiErrorModelInternalSchema, type ApiErrorModel } from "../models/api-error-model.js";
import { minGradeSchema, type MinGrade } from "../models/min-grade.js";
import { xQueryValidationSchema, type XQueryValidation } from "../models/xquery-validation.js";
import type { Servers } from "../servers.js";

/**
 * Resumable real-time Server-Sent Events stream of live feed envelopes.
 */
export class Streaming {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Resumable real-time event stream (SSE)
   *
   * @remarks
   * Server-Sent Events stream of the live feed envelopes the platform already broadcasts
   * (whale-trade pulses and other public/Pro feed events). Forwards the same backend-owned envelope
   * shape as the internal feed; no provider data is recomputed. LiveScoreChanged frames may include
   * optional live_score.tennis_points from API-Tennis in scoreboard order. This group has
   * independent source_revision, observed_at, expires_at, set_number, and games; serving_side is
   * omitted when unknown. Discard the group at expiry or set/game mismatch, and never compare its
   * revision with the enclosing Polymarket score revision. Use event=LiveScoreChanged without
   * market, wallet, grade, or size filters to receive these frames, which carry event_slug rather
   * than condition_id. Authenticated via the oxi_sk Bearer key like every other /api/v1 endpoint,
   * and limited to a small number of concurrent connections per API key and a cluster-wide ceiling
   * across all keys (HTTP 429 with Retry-After when either cap is exceeded; HTTP 503 with
   * Retry-After if a required Redis service is briefly unavailable). Each delivered frame carries
   * an SSE id from one cluster-shared sequence that remains valid across backend replicas and
   * process restarts. Reconnect with the Last-Event-ID header (or the last_event_id / seq query
   * fallback) to replay the missed window before resuming live. When the requested resume point is
   * older than the retained window, ahead of the current sequence, separated from live delivery by
   * an uncovered gap, or the server's sequence counter restarts mid-stream (a completeness.status
   * of truncated, lagged, or reset), the stream emits a resync marker event (event: resync) instead
   * of silently skipping frames. Idle connections receive periodic ': keep-alive' comment lines.
   * This is a long-lived response: keep the connection open and read frames as they arrive.
   * Authorization is re-checked for as long as the stream is open: checks become due every 30
   * seconds and the credential cache has a 10-second TTL. Body polling and lookup I/O can delay
   * terminal delivery. A key that is revoked, expired or rotated, or an account that is deleted,
   * locked or no longer subscribed, ends the stream with one terminal 'event: error' frame and then
   * closes the connection. The frame's JSON is { type: 'error', error: , retry: }; retry is false
   * for every credential and account refusal (a reconnect is refused with the same 401, 402, 403 or
   * 423), and true only when the credential store stopped answering (code rate_limit_unavailable
   * with reason database_unavailable when protected-delivery grace expires 90 seconds after the
   * last confirmed check; terminal arrival depends on body polling), in which case reconnect after
   * the error's retry_at with Last-Event-ID set to the frame's id to resume. Replay uses the same
   * ongoing authorization as live delivery. When a paused response resumes, due authorization and
   * terminal controls run before another protected replay frame is emitted; bytes already handed to
   * HTTP cannot be recalled. A healthy response paused beyond the grace period must complete one
   * fresh check before protected delivery resumes. Compatible unexpired tennis_points survives
   * temporary supplemental snapshot unavailability or contention; expiry and set/game mismatch
   * still clear it.
   *
   * @returns Open Server-Sent Events stream. The body is an unbounded text/event-stream of frames;
   * each data frame is a JSON feed envelope (with cluster-shared seq, published_at, type, and
   * event-specific fields) and carries an SSE id equal to seq. resync marker frames use event:
   * resync for expired, future, lagged, sequence-reset, or otherwise uncovered cursors. A terminal
   * event: error frame (id: <last observed seq>, data: { type: 'error', error: { code, message, ...
   * }, retry: <boolean> }) ends the stream when the key or account it was opened with no longer
   * authorizes it, or when the credential store has not confirmed it within 90 seconds; the
   * connection closes after it.
   *
   * @throws {@link Streaming.GetStreamError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getStream(
    request: Streaming.GetStreamRequest = {},
    options?: RequestOptions,
  ): ApiPromise<EventStream<string>, Streaming.GetStreamError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/stream"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [
          { name: "last_event_id", value: request.lastEventIdQuery, schema: s.optional(s.string()) },
          { name: "seq", value: request.seq, schema: s.optional(s.string()) },
          { name: "event", value: request.event, schema: s.optional(s.string()) },
          { name: "condition_id", value: request.conditionId, schema: s.optional(s.string()) },
          { name: "min_grade", value: request.minGrade, schema: s.optional(s.lazy(() => minGradeSchema)) },
          { name: "wallet", value: request.wallet, schema: s.optional(s.string()) },
          { name: "min_size", value: request.minSize, schema: s.optional(s.string()) },
        ],
        headers: [
          {
            name: "X-Query-Validation",
            value: request.xQueryValidation,
            schema: s.optional(s.lazy(() => xQueryValidationSchema)),
          },
          { name: "Last-Event-ID", value: request.lastEventId, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "eventStreamText", dataSchema: s.string() },
        errorFactory: Streaming.GetStreamError,
      },
      options,
    );
  }
}

export namespace Streaming {
  export type GetStreamRequest = {
    /**
     * Query-string fallback for the Last-Event-ID resume cursor when the client cannot set the
     * request header. Numeric cluster-shared sequence id; non-numeric or absent attaches live with
     * no replay. A future or expired id emits resync.
     */
    lastEventIdQuery?: string;
    /**
     * Alias for last_event_id. Numeric cluster-shared sequence id to resume after; non-numeric or
     * absent attaches live with no replay. A future or expired id emits resync.
     */
    seq?: string;
    /**
     * Optional per-connection subscribe-time filter. Comma-separated list of frame wire types (the
     * SSE 'type' discriminator, e.g. WhaleTradesInserted,wallet_grade_changed); a frame passes only
     * when its type is in the set. An unknown token returns HTTP 400 naming the offending value. An
     * empty/all-whitespace value is treated as absent (no constraint). Applied to BOTH the replay
     * window and live frames, and always AFTER the per-subscriber privacy gate, so it can never
     * widen visibility beyond what the key may already see. Combines with condition_id and
     * min_grade as a logical AND; an absent param adds no constraint.
     */
    event?: string;
    /**
     * Optional per-connection subscribe-time filter. Raw provider condition_id or mkt_-prefixed
     * market id (normalized the same way the other v1 market endpoints normalize). A frame passes
     * only when it carries a matching condition_id field; frames that carry no condition_id (e.g.
     * whale-pulse events) are EXCLUDED while this is set. An empty value after normalization
     * returns HTTP 400. Combines with event and min_grade as a logical AND; an absent param adds no
     * constraint.
     */
    conditionId?: string;
    /**
     * Optional per-connection subscribe-time filter. A frame passes only when it carries a grade
     * field whose grade is better-or-equal to this minimum (S is best). Frames without a grade
     * (every frame except wallet_grade_changed and LargeTradeInsertedV2) are excluded. An invalid
     * grade returns HTTP 400. Combines with the other filters as a logical AND.
     */
    minGrade?: MinGrade;
    /**
     * Filter LargeTradeInsertedV2 frames to this Polymarket wallet. Other event types have no
     * wallet and are excluded when set. Applied to live and retained Redis frames after privacy
     * checks.
     */
    wallet?: string;
    /**
     * Filter LargeTradeInsertedV2 frames to trades at or above this USD notional. Positive decimal
     * with at most six places; other event types are excluded when set.
     */
    minSize?: string;
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
    /**
     * Cluster-shared sequence id of the last frame the client successfully processed. The stream
     * replays the strictly-newer retained window before resuming live, even when reconnect routing
     * changes replicas. A future or expired id emits resync. Browser EventSource clients send this
     * automatically on reconnect. Omit to attach live from now.
     */
    lastEventId?: string;
  };

  export const getStreamRequestSchema: Schema<GetStreamRequest> = s.lazySchema(() =>
    s.object<GetStreamRequest>({
      lastEventIdQuery: s.optional(s.string()),
      seq: s.optional(s.string()),
      event: s.optional(s.string()),
      conditionId: s.optional(s.string()),
      minGrade: s.optional(s.lazy(() => minGradeSchema)),
      wallet: s.optional(s.string().check(s.pattern("^0x[a-fA-F0-9]{40}$"))),
      minSize: s.optional(s.string().check(s.pattern("^[0-9]+(\\.[0-9]{1,6})?$"))),
      xQueryValidation: s.optional(s.lazy(() => xQueryValidationSchema)),
      lastEventId: s.optional(s.string()),
    }),
  );

  export class GetStreamError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorModel", ApiErrorModel>
      | Declared<"apiErrorModel2", ApiErrorModel>
      | Declared<"apiErrorModel3", ApiErrorModel>
      | Declared<"apiErrorModel4", ApiErrorModel>
      | Declared<"apiErrorModel5", ApiErrorModel>
      | Declared<"apiErrorModel6", ApiErrorModel>
      | Declared<"apiErrorModel7", ApiErrorModel>
      | Declared<"apiErrorModel8", ApiErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetStreamError> = [
      { on: 400, kind: "apiErrorModel", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 401, kind: "apiErrorModel2", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 402, kind: "apiErrorModel3", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 403, kind: "apiErrorModel4", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 423, kind: "apiErrorModel5", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 429, kind: "apiErrorModel6", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 500, kind: "apiErrorModel7", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 503, kind: "apiErrorModel8", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }
}
