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
  apiV1WebhooksDeliveriesRedeliverResponseInternalSchema,
  type ApiV1WebhooksDeliveriesRedeliverResponse,
} from "../models/api-v1-webhooks-deliveries-redeliver-response.js";
import {
  apiV1WebhooksDeliveriesResponseInternalSchema,
  type ApiV1WebhooksDeliveriesResponse,
} from "../models/api-v1-webhooks-deliveries-response.js";
import {
  apiV1WebhooksEventsResponseInternalSchema,
  type ApiV1WebhooksEventsResponse,
} from "../models/api-v1-webhooks-events-response.js";
import {
  apiV1WebhooksResponseWithoutHasMoreInternalSchema,
  type ApiV1WebhooksResponseWithoutHasMore,
} from "../models/api-v1-webhooks-response-without-has-more.js";
import {
  apiV1WebhooksResponseInternalSchema,
  type ApiV1WebhooksResponse,
} from "../models/api-v1-webhooks-response.js";
import {
  apiV1WebhooksRotateSecretActivateResponseInternalSchema,
  type ApiV1WebhooksRotateSecretActivateResponse,
} from "../models/api-v1-webhooks-rotate-secret-activate-response.js";
import {
  apiV1WebhooksRotateSecretPrepareResponseInternalSchema,
  type ApiV1WebhooksRotateSecretPrepareResponse,
} from "../models/api-v1-webhooks-rotate-secret-prepare-response.js";
import {
  apiV1WebhooksRotateSecretResponseInternalSchema,
  type ApiV1WebhooksRotateSecretResponse,
} from "../models/api-v1-webhooks-rotate-secret-response.js";
import {
  apiV1WebhooksRotateSecretRetireResponseInternalSchema,
  type ApiV1WebhooksRotateSecretRetireResponse,
} from "../models/api-v1-webhooks-rotate-secret-retire-response.js";
import {
  apiV1WebhooksVerificationAttemptsResponseInternalSchema,
  type ApiV1WebhooksVerificationAttemptsResponse,
} from "../models/api-v1-webhooks-verification-attempts-response.js";
import {
  apiV1WebhooksVerifyResponseInternalSchema,
  type ApiV1WebhooksVerifyResponse,
} from "../models/api-v1-webhooks-verify-response.js";
import {
  createWebhookRequestInternalSchema,
  createWebhookRequestSchema,
  type CreateWebhookRequest,
} from "../models/create-webhook-request.js";
import {
  createWebhookVerificationAttemptRequestInternalSchema,
  createWebhookVerificationAttemptRequestSchema,
  type CreateWebhookVerificationAttemptRequest,
} from "../models/create-webhook-verification-attempt-request.js";
import {
  updateWebhookRequestInternalSchema,
  updateWebhookRequestSchema,
  type UpdateWebhookRequest,
} from "../models/update-webhook-request.js";
import { verifyWebhookRequestSchema, type VerifyWebhookRequest } from "../models/verify-webhook-request.js";
import { xQueryValidationSchema, type XQueryValidation } from "../models/xquery-validation.js";
import type { Servers } from "../servers.js";

/**
 * Signed builder webhook destinations and delivery controls.
 */
export class Webhooks {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Activate a staged builder webhook signing secret
   *
   * @remarks
   * Promotes the prepared signing secret to current, returns it once, and signs every delivery with
   * both the new and previous secrets for one hour. Call retire after the receiver has completed
   * its rollout. The current secret remains available through the existing immediate rotate-secret
   * route for emergency replacement.
   *
   * @returns Webhook destination with the activated signing secret
   *
   * @throws {@link Webhooks.ActivateWebhookSecretError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  activateWebhookSecret(
    request: Webhooks.ActivateWebhookSecretRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1WebhooksRotateSecretActivateResponse, Webhooks.ActivateWebhookSecretError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/webhooks/{id}/rotate-secret/activate"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiV1WebhooksRotateSecretActivateResponseInternalSchema },
        errorFactory: Webhooks.ActivateWebhookSecretError,
      },
      options,
    );
  }

  /**
   * Create a builder webhook destination
   *
   * @remarks
   * Creates a pending HTTPS webhook destination. The response includes one-time signing_secret and
   * verification.token values. Deliveries are not sent until the endpoint is verified, and
   * verification requires the destination to answer 2xx to a signed webhook.verification challenge
   * (see POST /api/v1/webhooks/{id}/verify). The subscribable event_types and their data payload
   * shapes are described by GET /api/v1/webhooks/events; the per-endpoint delivery log is GET
   * /api/v1/webhooks/{id}/deliveries. Export lifecycle event types (export_job_ready,
   * export_job_failed, export_job_expired, export_job_cancelled) are delivered only to the API-key
   * account that created the export and contain no download URL; use the authorized export status
   * and download routes. Four subscribable event types are Pro-only and only deliver to API keys on
   * an active Pro subscription. whale_trades_inserted is one of them, gated by the same
   * SubscriberScope::InsiderOnly mechanism as the other three (each type carries its own
   * LiveEventContract entry; they share the scope value). The other three: wallet_grade_changed
   * (data: wallet, trader_id, old_grade, new_grade, direction (upgrade|downgrade), skill_index,
   * final_score, date) fires on a Pass-2 grade transition; insider_radar_flag_raised (data:
   * trade_id, wallet, trader_id, condition_id, suspicion_score, track, side (yes|no), size, price)
   * fires the first time a trade's suspicion score crosses the radar flag threshold;
   * sharp_money_flow_detected (data: condition_id, net_flow_usd, abs_net_flow_usd, dominant_side
   * (yes|no), grade_floor (S|A|B|C|D|F), whale_trade_count, window) fires when a scheduled scanner
   * detects ranked-trader net flow crossing a threshold (up or down) on a market, and
   * smart_money_flow_detected is its deprecated spelling of the same event. live_sports_updated
   * (data: event_slug, game_id, league, version, changed, observed_at, published_at, status,
   * period, clock, live, ended, scores, series_format, snapshot_url) is ungated and fires as a
   * bounded per-game pulse when a live game's scores, status, period or live/ended state moves: at
   * most one delivery per game per 20 seconds, with a live or ended transition exempt from that
   * interval, and the game clock alone never firing one. version is a durable per-game ordinal,
   * changed lists the material fields that moved since that game's previous delivered pulse, and
   * snapshot_url is where to re-read the whole game after a gap. Delivery signing: each delivery
   * request carries one or more HMAC-SHA256 signatures in the x-0xinsider-signature header as
   * comma-separated v1= candidates. During staged rotation, the current and previous signing
   * secrets are both signed for one hour; while 0xinsider rotates the key every signing secret is
   * derived from, each also signs under the previous key, so the secret you hold keeps verifying.
   * Up to four candidates; accept any valid candidate. Each candidate is
   * HMAC-SHA256(signing_secret, "."). The signed is sent separately as x-0xinsider-timestamp (unix
   * seconds). To verify a delivery: read x-0xinsider-timestamp, reject it if it differs from the
   * current time by more than 300 seconds, recompute each candidate over "." with the active
   * secrets, and compare using a constant-time comparison. Each delivery also carries
   * x-0xinsider-event-id, x-0xinsider-event-type, x-0xinsider-delivery-id, and
   * x-0xinsider-delivery-attempt headers. Retries and disabling: ordinary transient delivery
   * failures use stable jitter between half and the existing 60, 120, 240, 480, 960, 1920 and
   * 3600-second upper bounds (retry_policy.retry_horizon_seconds = 7380); on 408, 429, or 5xx, a
   * valid Retry-After delta-seconds or HTTP-date replaces that one wait and is clamped to 60–3600
   * seconds, while missing, malformed, past, or non-retryable-response hints use the ordinary
   * schedule. The delivery still has eight attempts (retry_policy.max_attempts), and an eighth
   * failure becomes dead_letter.
   *
   * @returns Webhook destination
   *
   * @throws {@link Webhooks.CreateWebhookError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createWebhook(
    request: Webhooks.CreateWebhookRequestParams,
    options?: RequestOptions,
  ): ApiPromise<ApiV1WebhooksResponseWithoutHasMore, Webhooks.CreateWebhookError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/webhooks"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Query-Validation",
            value: request.xQueryValidation,
            schema: s.optional(s.lazy(() => xQueryValidationSchema)),
          },
          { name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) },
        ],
        body: { kind: "json", value: request.body, schema: createWebhookRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: apiV1WebhooksResponseWithoutHasMoreInternalSchema },
        errorFactory: Webhooks.CreateWebhookError,
      },
      options,
    );
  }

  /**
   * Admit asynchronous webhook verification
   *
   * @remarks
   * Additive asynchronous consent flow; the legacy POST /verify keeps its synchronous 200/422
   * behavior and retry policy. Commits one durable attempt and returns 202 without awaiting DNS or
   * the receiver. Send the original verification_token. Optional Idempotency-Key replays the
   * original admission response for the same endpoint/token identity; a changed request returns 422
   * and an in-flight matching key returns 409. Different keys for the same token revision recover
   * the same attempt, including terminal attempts, without new receiver work. Poll status_url for
   * current state; 202 is admission, not activation. A supervised worker sends the existing signed
   * webhook.verification body with an additional verification_attempt_id and
   * x-0xinsider-verification-attempt header, stable across at-least-once retries. Verify the
   * timestamp/raw-body HMAC and answer 2xx. DNS is public-address-pinned; redirects and proxies are
   * refused and response bodies are not read. Timeout/transport/429/5xx failures retry at most 4
   * attempts, with 5/15/45-second waits, until the earlier token deadline or 15-minute horizon.
   * Other receiver statuses and URL/security refusals are terminal. Activation requires current
   * owner eligibility, endpoint/token/URL/signing identity, unexpired attempt/token and valid
   * lease. Configuration changes or disable/delete cancel obsolete work. Terminal ciphertext is
   * erased; status exposes no token, signing secret, address or receiver body. History is available
   * for 7 days.
   *
   * @returns Durable admission; poll status_url for activation or terminal outcome.
   *
   * @throws {@link Webhooks.CreateWebhookVerificationAttemptError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createWebhookVerificationAttempt(
    request: Webhooks.CreateWebhookVerificationAttemptRequestParams,
    options?: RequestOptions,
  ): ApiPromise<ApiV1WebhooksVerificationAttemptsResponse, Webhooks.CreateWebhookVerificationAttemptError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/webhooks/{id}/verification-attempts"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [
          {
            name: "X-Query-Validation",
            value: request.xQueryValidation,
            schema: s.optional(s.lazy(() => xQueryValidationSchema)),
          },
          { name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: createWebhookVerificationAttemptRequestInternalSchema,
        },
      },
      {
        success: { kind: "json", schema: apiV1WebhooksVerificationAttemptsResponseInternalSchema },
        errorFactory: Webhooks.CreateWebhookVerificationAttemptError,
      },
      options,
    );
  }

  /**
   * Disable a builder webhook destination
   *
   * @remarks
   * Soft-deletes a webhook destination owned by the authenticated API key user. Existing delivery
   * audit rows remain retained.
   *
   * @returns Webhook destination
   *
   * @throws {@link Webhooks.DeleteWebhookError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteWebhook(
    request: Webhooks.DeleteWebhookRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1WebhooksResponseWithoutHasMore, Webhooks.DeleteWebhookError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/v1/webhooks/{id}"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [
          {
            name: "X-Query-Validation",
            value: request.xQueryValidation,
            schema: s.optional(s.lazy(() => xQueryValidationSchema)),
          },
          { name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiV1WebhooksResponseWithoutHasMoreInternalSchema },
        errorFactory: Webhooks.DeleteWebhookError,
      },
      options,
    );
  }

  /**
   * Get one builder webhook destination
   *
   * @remarks
   * Returns one webhook destination owned by the authenticated API key user.
   *
   * @returns Webhook destination
   *
   * @throws {@link Webhooks.GetWebhookError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getWebhook(
    request: Webhooks.GetWebhookRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1WebhooksResponseWithoutHasMore, Webhooks.GetWebhookError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/webhooks/{id}"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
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
        success: { kind: "json", schema: apiV1WebhooksResponseWithoutHasMoreInternalSchema },
        errorFactory: Webhooks.GetWebhookError,
      },
      options,
    );
  }

  /**
   * Read webhook verification attempt status
   *
   * @remarks
   * Fresh primary-database status for one attempt owned by the authenticated account and webhook.
   * queued/running means consent is pending; only verified activates the unchanged endpoint after
   * receiver 2xx. failed/cancelled/expired are terminal. Polling never issues a challenge or
   * restarts work. At expiry the read reports expired immediately, even before the worker persists
   * expiry. A missing, deleted or cross-owner endpoint/attempt returns 404. Outcomes and actual
   * HTTP status are sanitized; no token, ciphertext, signing secret, destination address or
   * receiver response body is returned. Terminal history is retained for 7 days.
   *
   * @returns Current sanitized attempt state
   *
   * @throws {@link Webhooks.GetWebhookVerificationAttemptError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getWebhookVerificationAttempt(
    request: Webhooks.GetWebhookVerificationAttemptRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1WebhooksVerificationAttemptsResponse, Webhooks.GetWebhookVerificationAttemptError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/webhooks/{id}/verification-attempts/{attempt_id}"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [
          { name: "id", value: request.id, schema: s.int() },
          { name: "attempt_id", value: request.attemptId, schema: s.string() },
        ],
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
        success: { kind: "json", schema: apiV1WebhooksVerificationAttemptsResponseInternalSchema },
        errorFactory: Webhooks.GetWebhookVerificationAttemptError,
      },
      options,
    );
  }

  /**
   * List webhook delivery log
   *
   * @remarks
   * Recent delivery attempts for one webhook destination owned by the authenticated API key user,
   * newest first, with opaque cursor pagination. Returns 404 (identical to an unknown id) when the
   * endpoint is not owned by the caller, so a non-owner cannot tell an owned-but-empty log apart
   * from someone else's endpoint. Delivery rows omit the request body and signing secret.
   * next_attempt_at is when a pending or retry delivery is next attempted; retry_schedule_reason
   * says whether the queue is following receiver_retry_after, transient_failure,
   * permanent_or_auth_failure, manual_redelivery, or configuration_changed; both are null while an
   * attempt is in flight and once the delivery is delivered or dead_letter. A delivery keeps the
   * existing eight-attempt budget, endpoint failure budget, fairness limits, and ordinary
   * 7380-second upper-bound schedule; see POST /api/v1/webhooks for the bounded Retry-After policy.
   * Resend a dead_letter delivery with POST
   * /api/v1/webhooks/{id}/deliveries/{delivery_id}/redeliver.
   *
   * @returns Webhook delivery log page
   *
   * @throws {@link Webhooks.ListWebhookDeliveriesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listWebhookDeliveries(
    request: Webhooks.ListWebhookDeliveriesRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1WebhooksDeliveriesResponse, Webhooks.ListWebhookDeliveriesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/webhooks/{id}/deliveries"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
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
        success: { kind: "json", schema: apiV1WebhooksDeliveriesResponseInternalSchema },
        errorFactory: Webhooks.ListWebhookDeliveriesError,
      },
      options,
    );
  }

  /**
   * List webhook event catalog
   *
   * @remarks
   * Self-describing catalog of every webhook event type: its description, data payload shape, and
   * whether it is active (has a firing producer) or dormant (subscribable but not yet delivered; no
   * event type is dormant today). The catalog is identical for every authenticated key and exposes
   * no owner-scoped data. Pro-only event types (large_trades_inserted, whale_trades_inserted,
   * wallet_grade_changed, suspicious_trade_flagged, insider_radar_flag_raised,
   * sharp_money_flow_detected, smart_money_flow_detected) appear in the catalog but only deliver to
   * API keys on an active Pro subscription. Export lifecycle event types (export_job_ready,
   * export_job_failed, export_job_expired, export_job_cancelled) are owner-scoped to the API-key
   * account that created the export and contain no download URL; use the authorized export status
   * and download routes.
   *
   * @returns Webhook event catalog
   *
   * @throws {@link Webhooks.ListWebhookEventsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listWebhookEvents(
    request: Webhooks.ListWebhookEventsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV1WebhooksEventsResponse, Webhooks.ListWebhookEventsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/webhooks/events"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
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
        success: { kind: "json", schema: apiV1WebhooksEventsResponseInternalSchema },
        errorFactory: Webhooks.ListWebhookEventsError,
      },
      options,
    );
  }

  /**
   * List builder webhook destinations
   *
   * @remarks
   * Returns webhook destinations owned by the authenticated API key user. Deleted endpoints are
   * omitted; an endpoint paused with PATCH or disabled after consecutive failures is listed with
   * status disabled. Subscribable event_types and their payload shapes are described by GET
   * /api/v1/webhooks/events. Export lifecycle event types (export_job_ready, export_job_failed,
   * export_job_expired, export_job_cancelled) are delivered only to the API-key account that
   * created the export and contain no download URL; use the authorized export status and download
   * routes. Four subscribable event types are Pro-only and only deliver to API keys on an active
   * Pro subscription. whale_trades_inserted is one of them, gated by the same
   * SubscriberScope::InsiderOnly mechanism as the other three (each type carries its own
   * LiveEventContract entry; they share the scope value). The other three: wallet_grade_changed
   * (data: wallet, trader_id, old_grade, new_grade, direction (upgrade|downgrade), skill_index,
   * final_score, date) fires on a Pass-2 grade transition; insider_radar_flag_raised (data:
   * trade_id, wallet, trader_id, condition_id, suspicion_score, track, side (yes|no), size, price)
   * fires the first time a trade's suspicion score crosses the radar flag threshold;
   * sharp_money_flow_detected (data: condition_id, net_flow_usd, abs_net_flow_usd, dominant_side
   * (yes|no), grade_floor (S|A|B|C|D|F), whale_trade_count, window) fires when a scheduled scanner
   * detects ranked-trader net flow crossing a threshold (up or down) on a market, and
   * smart_money_flow_detected is its deprecated spelling of the same event. live_sports_updated
   * (data: event_slug, game_id, league, version, changed, observed_at, published_at, status,
   * period, clock, live, ended, scores, series_format, snapshot_url) is ungated and fires as a
   * bounded per-game pulse when a live game's scores, status, period or live/ended state moves: at
   * most one delivery per game per 20 seconds, with a live or ended transition exempt from that
   * interval, and the game clock alone never firing one. version is a durable per-game ordinal,
   * changed lists the material fields that moved since that game's previous delivered pulse, and
   * snapshot_url is where to re-read the whole game after a gap.
   *
   * @returns Webhook destination list
   *
   * @throws {@link Webhooks.ListWebhooksError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listWebhooks(
    request: Webhooks.ListWebhooksRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV1WebhooksResponse, Webhooks.ListWebhooksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/webhooks"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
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
        success: { kind: "json", schema: apiV1WebhooksResponseInternalSchema },
        errorFactory: Webhooks.ListWebhooksError,
      },
      options,
    );
  }

  /**
   * Prepare a staged builder webhook signing secret
   *
   * @remarks
   * Creates a pending signing secret while the current secret remains active. Deploy the returned
   * one-time signing_secret to the receiver before calling activate. The response exposes
   * secret_rotation.status=pending; an existing pending secret is returned again so a lost response
   * can be recovered safely.
   *
   * @returns Webhook destination with the prepared signing secret
   *
   * @throws {@link Webhooks.PrepareWebhookSecretError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  prepareWebhookSecret(
    request: Webhooks.PrepareWebhookSecretRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1WebhooksRotateSecretPrepareResponse, Webhooks.PrepareWebhookSecretError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/webhooks/{id}/rotate-secret/prepare"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiV1WebhooksRotateSecretPrepareResponseInternalSchema },
        errorFactory: Webhooks.PrepareWebhookSecretError,
      },
      options,
    );
  }

  /**
   * Redeliver a dead-lettered webhook delivery
   *
   * @remarks
   * Returns one dead_letter delivery to the delivery queue with a fresh attempt budget: status
   * becomes pending, attempt_count resets to 0, and next_attempt_at is now, so the delivery worker
   * claims it like any queued delivery, under the same per-owner and per-origin concurrency limits.
   * Use it after a failed delivery exhausts its retries, or after re-enabling an endpoint whose
   * queued deliveries were dead-lettered when it was disabled: PATCH /api/v1/webhooks/{id}
   * {"enabled": true} resends nothing by itself. The resend is signed with the endpoint's current
   * signing secret and sent to its current URL, and keeps the delivery's event_id and
   * idempotency-key header, so a receiver that already processed the event can deduplicate it;
   * x-0xinsider-delivery-attempt starts again at 1. last_response_status and last_error keep the
   * previous failure until the next attempt records its own. Returns 409 when the delivery is
   * already delivered or still queued (pending, retry, or processing), or when the endpoint would
   * not receive it (disabled, not verified, or no longer subscribed to the delivery's event_type);
   * error.message names the step that lets the same request succeed. Returns 404 for an endpoint or
   * delivery the caller does not own, including a delivery removed by the seven-day retention of
   * delivered and dead_letter history.
   *
   * @returns The requeued delivery, in the same shape as one GET /api/v1/webhooks/{id}/deliveries
   * row.
   *
   * @throws {@link Webhooks.RedeliverWebhookDeliveryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  redeliverWebhookDelivery(
    request: Webhooks.RedeliverWebhookDeliveryRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1WebhooksDeliveriesRedeliverResponse, Webhooks.RedeliverWebhookDeliveryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/webhooks/{id}/deliveries/{delivery_id}/redeliver"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [
          { name: "id", value: request.id, schema: s.int() },
          { name: "delivery_id", value: request.deliveryId, schema: s.int() },
        ],
        query: [],
        headers: [
          {
            name: "X-Query-Validation",
            value: request.xQueryValidation,
            schema: s.optional(s.lazy(() => xQueryValidationSchema)),
          },
          { name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiV1WebhooksDeliveriesRedeliverResponseInternalSchema },
        errorFactory: Webhooks.RedeliverWebhookDeliveryError,
      },
      options,
    );
  }

  /**
   * Retire the previous builder webhook signing secret
   *
   * @remarks
   * Ends the one-hour dual-signature overlap and removes the previous signing secret from future
   * delivery authorization. Call this after the receiver accepts the activated secret. The
   * operation is idempotent and does not return signing_secret.
   *
   * @returns Webhook destination after the previous signing secret is retired
   *
   * @throws {@link Webhooks.RetireWebhookSecretError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retireWebhookSecret(
    request: Webhooks.RetireWebhookSecretRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1WebhooksRotateSecretRetireResponse, Webhooks.RetireWebhookSecretError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/webhooks/{id}/rotate-secret/retire"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiV1WebhooksRotateSecretRetireResponseInternalSchema },
        errorFactory: Webhooks.RetireWebhookSecretError,
      },
      options,
    );
  }

  /**
   * Rotate a builder webhook signing secret
   *
   * @remarks
   * Rotates the endpoint signing secret and returns the new signing_secret once in the response.
   * Returns 409 with error.reason=webhook_delivery_in_progress while a live delivery freezes the
   * current signing nonce; retry after it completes.
   *
   * @returns Webhook destination
   *
   * @throws {@link Webhooks.RotateWebhookSecretError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  rotateWebhookSecret(
    request: Webhooks.RotateWebhookSecretRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1WebhooksRotateSecretResponse, Webhooks.RotateWebhookSecretError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/webhooks/{id}/rotate-secret"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [
          {
            name: "X-Query-Validation",
            value: request.xQueryValidation,
            schema: s.optional(s.lazy(() => xQueryValidationSchema)),
          },
          { name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiV1WebhooksRotateSecretResponseInternalSchema },
        errorFactory: Webhooks.RotateWebhookSecretError,
      },
      options,
    );
  }

  /**
   * Update a builder webhook destination
   *
   * @remarks
   * Updates name, HTTPS URL, event types, or enabled state. URL changes force pending_verification
   * and return a new verification token; the new destination must answer 2xx to the signed
   * webhook.verification challenge before deliveries resume. A URL change returns 409 with
   * error.reason=webhook_delivery_in_progress while this destination has an active delivery; retry
   * the same mutation after that request completes.
   *
   * @returns Webhook destination
   *
   * @throws {@link Webhooks.UpdateWebhookError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateWebhook(
    request: Webhooks.UpdateWebhookRequestParams,
    options?: RequestOptions,
  ): ApiPromise<ApiV1WebhooksResponseWithoutHasMore, Webhooks.UpdateWebhookError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/v1/webhooks/{id}"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [
          {
            name: "X-Query-Validation",
            value: request.xQueryValidation,
            schema: s.optional(s.lazy(() => xQueryValidationSchema)),
          },
          { name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) },
        ],
        body: { kind: "json", value: request.body, schema: updateWebhookRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: apiV1WebhooksResponseWithoutHasMoreInternalSchema },
        errorFactory: Webhooks.UpdateWebhookError,
      },
      options,
    );
  }

  /**
   * Verify a builder webhook destination
   *
   * @remarks
   * Activates a pending webhook destination. Two conditions must both hold: the one-time
   * verification token matches and has not expired, AND the destination answers 2xx to a signed
   * challenge this operation POSTs to the endpoint's stored url. The challenge body is
   * {"type":"webhook.verification","token":"","webhook_id":}. It carries x-0xinsider-event-type:
   * webhook.verification plus the same x-0xinsider-timestamp and x-0xinsider-signature headers a
   * delivery carries, signed with that endpoint's signing_secret, so verify it exactly as you
   * verify a delivery. Answer any 2xx within 10 seconds; the challenge response body is never read,
   * and the challenge follows no redirects. A status outside 2xx, no answer within 10 seconds, or a
   * url that does not resolve to a publicly routable address leaves status at pending_verification
   * and returns 422. The token alone never activates an endpoint.
   *
   * @returns Webhook destination
   *
   * @throws {@link Webhooks.VerifyWebhookError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  verifyWebhook(
    request: Webhooks.VerifyWebhookRequestParams,
    options?: RequestOptions,
  ): ApiPromise<ApiV1WebhooksVerifyResponse, Webhooks.VerifyWebhookError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/webhooks/{id}/verify"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [
          {
            name: "X-Query-Validation",
            value: request.xQueryValidation,
            schema: s.optional(s.lazy(() => xQueryValidationSchema)),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: verifyWebhookRequestSchema },
      },
      {
        success: { kind: "json", schema: apiV1WebhooksVerifyResponseInternalSchema },
        errorFactory: Webhooks.VerifyWebhookError,
      },
      options,
    );
  }
}

export namespace Webhooks {
  export type ActivateWebhookSecretRequest = {
    /** Webhook endpoint id owned by the authenticated API key user. */
    id: number;
    /**
     * Optional safe-retry key. Reuse the same value only when retrying the exact same mutation
     * request body; a different body returns 422 and an in-flight matching request returns 409.
     */
    idempotencyKey?: string;
  };

  export const activateWebhookSecretRequestSchema: Schema<ActivateWebhookSecretRequest> = s.lazySchema(() =>
    s.object<ActivateWebhookSecretRequest>({
      id: s.int(),
      idempotencyKey: s.optional(s.string().check(s.minLength(1), s.maxLength(255))),
    }),
  );

  export class ActivateWebhookSecretError extends ApiError {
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
      | Declared<"apiErrorModel12", ApiErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<ActivateWebhookSecretError> = [
      { on: 400, kind: "apiErrorModel", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 401, kind: "apiErrorModel2", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 402, kind: "apiErrorModel3", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 403, kind: "apiErrorModel4", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 404, kind: "apiErrorModel5", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 408, kind: "apiErrorModel6", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 409, kind: "apiErrorModel7", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 422, kind: "apiErrorModel8", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 423, kind: "apiErrorModel9", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 429, kind: "apiErrorModel10", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 500, kind: "apiErrorModel11", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 503, kind: "apiErrorModel12", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }

  export type CreateWebhookRequestParams = {
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
    /**
     * Optional safe-retry key. Reuse the same value only when retrying the exact same mutation
     * request body; a different body returns 422 and an in-flight matching request returns 409.
     */
    idempotencyKey?: string;
    /** Webhook destination to create. */
    body: CreateWebhookRequest;
  };

  export const createWebhookRequestParamsSchema: Schema<CreateWebhookRequestParams> = s.lazySchema(() =>
    s.object<CreateWebhookRequestParams>({
      xQueryValidation: s.optional(s.lazy(() => xQueryValidationSchema)),
      idempotencyKey: s.optional(s.string().check(s.minLength(1), s.maxLength(255))),
      body: createWebhookRequestSchema,
    }),
  );

  export class CreateWebhookError extends ApiError {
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
      | Declared<"apiErrorModel12", ApiErrorModel>
      | Declared<"apiErrorModel13", ApiErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateWebhookError> = [
      { on: 400, kind: "apiErrorModel", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 401, kind: "apiErrorModel2", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 402, kind: "apiErrorModel3", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 403, kind: "apiErrorModel4", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 408, kind: "apiErrorModel5", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 413, kind: "apiErrorModel6", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 415, kind: "apiErrorModel7", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 409, kind: "apiErrorModel8", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 422, kind: "apiErrorModel9", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 423, kind: "apiErrorModel10", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 429, kind: "apiErrorModel11", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 500, kind: "apiErrorModel12", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 503, kind: "apiErrorModel13", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }

  export type CreateWebhookVerificationAttemptRequestParams = {
    /** Webhook endpoint id owned by the authenticated API key user. */
    id: number;
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
    /**
     * Optional safe-retry key. Reuse the same value only when retrying the exact same mutation
     * request body; a different body returns 422 and an in-flight matching request returns 409.
     */
    idempotencyKey?: string;
    /** Original verification token; never use the signing secret here. */
    body: CreateWebhookVerificationAttemptRequest;
  };

  export const createWebhookVerificationAttemptRequestParamsSchema: Schema<CreateWebhookVerificationAttemptRequestParams> =
    s.lazySchema(() =>
      s.object<CreateWebhookVerificationAttemptRequestParams>({
        id: s.int(),
        xQueryValidation: s.optional(s.lazy(() => xQueryValidationSchema)),
        idempotencyKey: s.optional(s.string().check(s.minLength(1), s.maxLength(255))),
        body: createWebhookVerificationAttemptRequestSchema,
      }),
    );

  export class CreateWebhookVerificationAttemptError extends ApiError {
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
      | Declared<"apiErrorModel12", ApiErrorModel>
      | Declared<"apiErrorModel13", ApiErrorModel>
      | Declared<"apiErrorModel14", ApiErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateWebhookVerificationAttemptError> = [
      { on: 400, kind: "apiErrorModel", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 401, kind: "apiErrorModel2", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 402, kind: "apiErrorModel3", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 403, kind: "apiErrorModel4", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 404, kind: "apiErrorModel5", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 408, kind: "apiErrorModel6", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 413, kind: "apiErrorModel7", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 415, kind: "apiErrorModel8", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 422, kind: "apiErrorModel9", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 423, kind: "apiErrorModel10", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 429, kind: "apiErrorModel11", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 500, kind: "apiErrorModel12", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 503, kind: "apiErrorModel13", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 409, kind: "apiErrorModel14", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }

  export type DeleteWebhookRequest = {
    /** Webhook endpoint id owned by the authenticated API key user. */
    id: number;
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
    /**
     * Optional safe-retry key. Reuse the same value only when retrying the exact same mutation
     * request body; a different body returns 422 and an in-flight matching request returns 409.
     */
    idempotencyKey?: string;
  };

  export const deleteWebhookRequestSchema: Schema<DeleteWebhookRequest> = s.lazySchema(() =>
    s.object<DeleteWebhookRequest>({
      id: s.int(),
      xQueryValidation: s.optional(s.lazy(() => xQueryValidationSchema)),
      idempotencyKey: s.optional(s.string().check(s.minLength(1), s.maxLength(255))),
    }),
  );

  export class DeleteWebhookError extends ApiError {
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

    static readonly errors: ErrorDecoders<DeleteWebhookError> = [
      { on: 401, kind: "apiErrorModel", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 402, kind: "apiErrorModel2", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 403, kind: "apiErrorModel3", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 404, kind: "apiErrorModel4", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 408, kind: "apiErrorModel5", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 409, kind: "apiErrorModel6", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 422, kind: "apiErrorModel7", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 423, kind: "apiErrorModel8", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 429, kind: "apiErrorModel9", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 500, kind: "apiErrorModel10", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 503, kind: "apiErrorModel11", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }

  export type GetWebhookRequest = {
    /** Webhook endpoint id owned by the authenticated API key user. */
    id: number;
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
  };

  export class GetWebhookError extends ApiError {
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

    static readonly errors: ErrorDecoders<GetWebhookError> = [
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

  export type GetWebhookVerificationAttemptRequest = {
    /** Webhook endpoint id owned by the authenticated API key user. */
    id: number;
    /** Verification attempt UUID returned by admission. Must belong to this webhook and account. */
    attemptId: string;
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
  };

  export class GetWebhookVerificationAttemptError extends ApiError {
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
      | Declared<"apiErrorModel12", ApiErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetWebhookVerificationAttemptError> = [
      { on: 400, kind: "apiErrorModel", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 401, kind: "apiErrorModel2", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 402, kind: "apiErrorModel3", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 403, kind: "apiErrorModel4", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 404, kind: "apiErrorModel5", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 408, kind: "apiErrorModel6", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 413, kind: "apiErrorModel7", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 415, kind: "apiErrorModel8", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 423, kind: "apiErrorModel9", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 429, kind: "apiErrorModel10", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 500, kind: "apiErrorModel11", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 503, kind: "apiErrorModel12", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }

  export type ListWebhookDeliveriesRequest = {
    /** Webhook endpoint id owned by the authenticated API key user. */
    id: number;
    /**
     * Opaque pagination cursor returned as next_cursor by a prior response. Omit to fetch the
     * newest page.
     */
    cursor?: string;
    /**
     * Maximum delivery rows to return per page. Out-of-range values are clamped to 1..100.
     *
     * @default 20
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

  export const listWebhookDeliveriesRequestSchema: Schema<ListWebhookDeliveriesRequest> = s.lazySchema(() =>
    s.object<ListWebhookDeliveriesRequest>({
      id: s.int(),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
      xQueryValidation: s.optional(s.lazy(() => xQueryValidationSchema)),
    }),
  );

  export class ListWebhookDeliveriesError extends ApiError {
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

    static readonly errors: ErrorDecoders<ListWebhookDeliveriesError> = [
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

  export type ListWebhookEventsRequest = {
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
  };

  export class ListWebhookEventsError extends ApiError {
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

    static readonly errors: ErrorDecoders<ListWebhookEventsError> = [
      { on: 401, kind: "apiErrorModel", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 402, kind: "apiErrorModel2", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 403, kind: "apiErrorModel3", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 408, kind: "apiErrorModel4", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 423, kind: "apiErrorModel5", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 429, kind: "apiErrorModel6", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 500, kind: "apiErrorModel7", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 503, kind: "apiErrorModel8", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }

  export type ListWebhooksRequest = {
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
  };

  export class ListWebhooksError extends ApiError {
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

    static readonly errors: ErrorDecoders<ListWebhooksError> = [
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

  export type PrepareWebhookSecretRequest = {
    /** Webhook endpoint id owned by the authenticated API key user. */
    id: number;
    /**
     * Optional safe-retry key. Reuse the same value only when retrying the exact same mutation
     * request body; a different body returns 422 and an in-flight matching request returns 409.
     */
    idempotencyKey?: string;
  };

  export const prepareWebhookSecretRequestSchema: Schema<PrepareWebhookSecretRequest> = s.lazySchema(() =>
    s.object<PrepareWebhookSecretRequest>({
      id: s.int(),
      idempotencyKey: s.optional(s.string().check(s.minLength(1), s.maxLength(255))),
    }),
  );

  export class PrepareWebhookSecretError extends ApiError {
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
      | Declared<"apiErrorModel12", ApiErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<PrepareWebhookSecretError> = [
      { on: 400, kind: "apiErrorModel", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 401, kind: "apiErrorModel2", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 402, kind: "apiErrorModel3", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 403, kind: "apiErrorModel4", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 404, kind: "apiErrorModel5", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 408, kind: "apiErrorModel6", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 409, kind: "apiErrorModel7", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 422, kind: "apiErrorModel8", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 423, kind: "apiErrorModel9", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 429, kind: "apiErrorModel10", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 500, kind: "apiErrorModel11", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 503, kind: "apiErrorModel12", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }

  export type RedeliverWebhookDeliveryRequest = {
    /** Webhook endpoint id owned by the authenticated API key user. */
    id: number;
    /**
     * Delivery id from GET /api/v1/webhooks/{id}/deliveries. It must belong to the webhook endpoint
     * named by id.
     */
    deliveryId: number;
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
    /**
     * Optional safe-retry key. Reuse the same value only when retrying the exact same mutation
     * request body; a different body returns 422 and an in-flight matching request returns 409.
     */
    idempotencyKey?: string;
  };

  export const redeliverWebhookDeliveryRequestSchema: Schema<RedeliverWebhookDeliveryRequest> = s.lazySchema(
    () =>
      s.object<RedeliverWebhookDeliveryRequest>({
        id: s.int(),
        deliveryId: s.int(),
        xQueryValidation: s.optional(s.lazy(() => xQueryValidationSchema)),
        idempotencyKey: s.optional(s.string().check(s.minLength(1), s.maxLength(255))),
      }),
  );

  export class RedeliverWebhookDeliveryError extends ApiError {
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
      | Declared<"apiErrorModel12", ApiErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<RedeliverWebhookDeliveryError> = [
      { on: 400, kind: "apiErrorModel", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 401, kind: "apiErrorModel2", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 402, kind: "apiErrorModel3", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 403, kind: "apiErrorModel4", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 404, kind: "apiErrorModel5", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 408, kind: "apiErrorModel6", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 409, kind: "apiErrorModel7", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 422, kind: "apiErrorModel8", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 423, kind: "apiErrorModel9", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 429, kind: "apiErrorModel10", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 500, kind: "apiErrorModel11", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 503, kind: "apiErrorModel12", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }

  export type RetireWebhookSecretRequest = {
    /** Webhook endpoint id owned by the authenticated API key user. */
    id: number;
    /**
     * Optional safe-retry key. Reuse the same value only when retrying the exact same mutation
     * request body; a different body returns 422 and an in-flight matching request returns 409.
     */
    idempotencyKey?: string;
  };

  export const retireWebhookSecretRequestSchema: Schema<RetireWebhookSecretRequest> = s.lazySchema(() =>
    s.object<RetireWebhookSecretRequest>({
      id: s.int(),
      idempotencyKey: s.optional(s.string().check(s.minLength(1), s.maxLength(255))),
    }),
  );

  export class RetireWebhookSecretError extends ApiError {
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
      | Declared<"apiErrorModel12", ApiErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<RetireWebhookSecretError> = [
      { on: 400, kind: "apiErrorModel", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 401, kind: "apiErrorModel2", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 402, kind: "apiErrorModel3", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 403, kind: "apiErrorModel4", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 404, kind: "apiErrorModel5", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 408, kind: "apiErrorModel6", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 409, kind: "apiErrorModel7", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 422, kind: "apiErrorModel8", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 423, kind: "apiErrorModel9", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 429, kind: "apiErrorModel10", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 500, kind: "apiErrorModel11", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 503, kind: "apiErrorModel12", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }

  export type RotateWebhookSecretRequest = {
    /** Webhook endpoint id owned by the authenticated API key user. */
    id: number;
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
    /**
     * Optional safe-retry key. Reuse the same value only when retrying the exact same mutation
     * request body; a different body returns 422 and an in-flight matching request returns 409.
     */
    idempotencyKey?: string;
  };

  export const rotateWebhookSecretRequestSchema: Schema<RotateWebhookSecretRequest> = s.lazySchema(() =>
    s.object<RotateWebhookSecretRequest>({
      id: s.int(),
      xQueryValidation: s.optional(s.lazy(() => xQueryValidationSchema)),
      idempotencyKey: s.optional(s.string().check(s.minLength(1), s.maxLength(255))),
    }),
  );

  export class RotateWebhookSecretError extends ApiError {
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
      | Declared<"apiErrorModel12", ApiErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<RotateWebhookSecretError> = [
      { on: 400, kind: "apiErrorModel", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 401, kind: "apiErrorModel2", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 402, kind: "apiErrorModel3", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 403, kind: "apiErrorModel4", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 404, kind: "apiErrorModel5", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 408, kind: "apiErrorModel6", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 409, kind: "apiErrorModel7", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 422, kind: "apiErrorModel8", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 423, kind: "apiErrorModel9", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 429, kind: "apiErrorModel10", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 500, kind: "apiErrorModel11", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 503, kind: "apiErrorModel12", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }

  export type UpdateWebhookRequestParams = {
    /** Webhook endpoint id owned by the authenticated API key user. */
    id: number;
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
    /**
     * Optional safe-retry key. Reuse the same value only when retrying the exact same mutation
     * request body; a different body returns 422 and an in-flight matching request returns 409.
     */
    idempotencyKey?: string;
    /** Webhook fields to replace or preserve. */
    body: UpdateWebhookRequest;
  };

  export const updateWebhookRequestParamsSchema: Schema<UpdateWebhookRequestParams> = s.lazySchema(() =>
    s.object<UpdateWebhookRequestParams>({
      id: s.int(),
      xQueryValidation: s.optional(s.lazy(() => xQueryValidationSchema)),
      idempotencyKey: s.optional(s.string().check(s.minLength(1), s.maxLength(255))),
      body: updateWebhookRequestSchema,
    }),
  );

  export class UpdateWebhookError extends ApiError {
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
      | Declared<"apiErrorModel12", ApiErrorModel>
      | Declared<"apiErrorModel13", ApiErrorModel>
      | Declared<"apiErrorModel14", ApiErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateWebhookError> = [
      { on: 400, kind: "apiErrorModel", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 401, kind: "apiErrorModel2", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 402, kind: "apiErrorModel3", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 403, kind: "apiErrorModel4", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 404, kind: "apiErrorModel5", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 408, kind: "apiErrorModel6", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 413, kind: "apiErrorModel7", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 415, kind: "apiErrorModel8", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 409, kind: "apiErrorModel9", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 422, kind: "apiErrorModel10", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 423, kind: "apiErrorModel11", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 429, kind: "apiErrorModel12", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 500, kind: "apiErrorModel13", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 503, kind: "apiErrorModel14", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }

  export type VerifyWebhookRequestParams = {
    /** Webhook endpoint id owned by the authenticated API key user. */
    id: number;
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
    /** One-time verification token for the pending webhook. */
    body: VerifyWebhookRequest;
  };

  export class VerifyWebhookError extends ApiError {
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
      | Declared<"apiErrorModel12", ApiErrorModel>
      | Declared<"apiErrorModel13", ApiErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<VerifyWebhookError> = [
      { on: 400, kind: "apiErrorModel", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 401, kind: "apiErrorModel2", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 402, kind: "apiErrorModel3", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 403, kind: "apiErrorModel4", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 404, kind: "apiErrorModel5", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 408, kind: "apiErrorModel6", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 413, kind: "apiErrorModel7", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 415, kind: "apiErrorModel8", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 422, kind: "apiErrorModel9", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 423, kind: "apiErrorModel10", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 429, kind: "apiErrorModel11", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 500, kind: "apiErrorModel12", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 503, kind: "apiErrorModel13", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }
}
