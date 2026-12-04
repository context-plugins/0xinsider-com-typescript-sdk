import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { anyAuth, noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { apiErrorModelInternalSchema, type ApiErrorModel } from "../models/api-error-model.js";
import {
  apiV1PickOfTheDayArchiveResponseInternalSchema,
  type ApiV1PickOfTheDayArchiveResponse,
} from "../models/api-v1-pick-of-the-day-archive-response.js";
import {
  apiV1PickOfTheDayLedgerResponseGetPickOfTheDayLedgerEntryInternalSchema,
  type ApiV1PickOfTheDayLedgerResponseGetPickOfTheDayLedgerEntry,
} from "../models/api-v1-pick-of-the-day-ledger-response-get-pick-of-the-day-ledger-entry.js";
import {
  apiV1PickOfTheDayLedgerResponseInternalSchema,
  type ApiV1PickOfTheDayLedgerResponse,
} from "../models/api-v1-pick-of-the-day-ledger-response.js";
import {
  apiV1PickOfTheDayResponseInternalSchema,
  type ApiV1PickOfTheDayResponse,
} from "../models/api-v1-pick-of-the-day-response.js";
import { xQueryValidationSchema, type XQueryValidation } from "../models/xquery-validation.js";
import type { Servers } from "../servers.js";

/**
 * One sourced sharp-money call a day: the side profitable wallets are backing, with pre-game odds,
 * the holders, and the track record.
 */
export class PickOfTheDayApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get today's Pick of the Day
   *
   * @remarks
   * Returns entitled published picks for the current product day. Pro includes five selections in
   * total: the designated free selection and the first four non-free selections in publication
   * order. Max opens every available selection, up to twenty-five. A day can include multiple
   * selections from the same game. Same-game picks share exposure and need not be independent;
   * retain each `pick_id` instead of deduplicating by game. Both read resolved picks. Publication
   * prices and backing are frozen; a prior day never appears here, so use the archive.
   *
   * Stable `pick_id` values identify selections. `publication_order` describes presentation and
   * `is_free_selection` describes access; neither is a quality rating. Standing selections retain
   * their identity, slot, and release schedule. Later additions fill available slots. Historical
   * IDs, order, and proof bytes remain unchanged.
   *
   * Unauthorized unresolved selections appear only as identity-free `locked_picks` containing
   * `pick_rank` and `required_tier`. When only locked selections are published, HTTP 200 carries
   * `state=none`, `picks=[]`, `pick_count=0`, and an Upgrade to Max message. Proof warming applies
   * only to entitled picks.
   *
   * `scheduled_picks` contains only entitled slots and retains required `release_at` and `kickoff`.
   * Unauthorized scheduled selections expose no game identity or release time.
   *
   * When no active pick is available, including after cancelled recommendations are withdrawn, HTTP
   * 404 carries `error.code="not_found"` and `error.reason="pick_not_released"`. Branch on the
   * reason and schedule one request using `Retry-After` or `error.retry_at` instead of polling.
   * This advisory retry does not reveal an unauthorized game's release time.
   *
   * Final sporting scores are retained for resolved picks after the event is confirmed ended and
   * both sides have verified scores. A result without a verified final stays unavailable; a
   * win/loss outcome alone does not establish a sporting score. Existing sports_context fields and
   * return calculations are unchanged.
   *
   * Withdrawn picks are excluded from current and dated recommendations, the archive, and its
   * statistics, even after market settlement. The public ledger retains every published commitment
   * under its original identity and proof bytes. Provider settlement still determines the recorded
   * result. Request and response fields are unchanged.
   *
   * @returns Today's entitled Pick of the Day slate, or an identity-free locked response when no
   * entitled picks are published.
   *
   * @throws {@link PickOfTheDayApi.GetPickOfTheDayError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPickOfTheDay(
    request: PickOfTheDayApi.GetPickOfTheDayRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV1PickOfTheDayResponse, PickOfTheDayApi.GetPickOfTheDayError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/pick-of-the-day"),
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
        success: { kind: "json", schema: apiV1PickOfTheDayResponseInternalSchema },
        errorFactory: PickOfTheDayApi.GetPickOfTheDayError,
      },
      options,
    );
  }

  /**
   * Get the Pick of the Day track record
   *
   * @remarks
   * Returns published picks that have not been withdrawn, with their outcome, modeled return, unit
   * score, closing-line value, and cumulative record. Resolved game details and results are public.
   * For unauthorized unresolved selections, game identity, category, image, publication time, and
   * backed facts are omitted; `required_tier` and `backed_side_locked` provide an upgrade action.
   * Pro includes the designated free selection and the first four non-free selections in
   * publication order, five in total. Max opens every available selection, up to twenty-five.
   *
   * Stable `pick_id` values identify selections. Historical picks retain their original IDs, order,
   * and proof bytes. `publication_order` describes presentation and `is_free_selection` records
   * access designation; neither is a quality rating. New selections use a neutral presentation
   * order, while standing selections retain their identity, slot, and release schedule.
   *
   * Each row carries measured CLV or the reason it was not measured. Coverage is the share of
   * resolved picks published before kickoff that have measured CLV. A post-kickoff publication is
   * `not_applicable`.
   *
   * Withdrawn recommendations are excluded from archive rows, daily counts, and all track-record
   * statistics, including CLV, financial aggregates, and the cumulative series. Later market
   * settlement does not restore them to the archive. The public ledger retains every published
   * commitment under its original pick_id and proof bytes. Request and response fields are
   * unchanged.
   *
   * @returns Pick of the Day track record
   *
   * @throws {@link PickOfTheDayApi.GetPickOfTheDayArchiveError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPickOfTheDayArchive(
    request: PickOfTheDayApi.GetPickOfTheDayArchiveRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV1PickOfTheDayArchiveResponse, PickOfTheDayApi.GetPickOfTheDayArchiveError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/pick-of-the-day/archive"),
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
        success: { kind: "json", schema: apiV1PickOfTheDayArchiveResponseInternalSchema },
        errorFactory: PickOfTheDayApi.GetPickOfTheDayArchiveError,
      },
      options,
    );
  }

  /**
   * Get the Pick of the Day commitment ledger
   *
   * @remarks
   * Returns the pre-game commitment for every published pick, so the public track record can be
   * checked by someone who was not watching when the pick dropped.
   *
   * One entry per (pick_date, pick_rank), ascending by pick_date then pick_rank, in one of three
   * states. `sealed` is an unresolved pick: the hash, the algorithm, the seal instant, and nothing
   * that states a side or a price. `opened` is a settled pick: the nonce and the exact canonical
   * payload the hash was taken over. `uncommitted` is a pick with no commitment -- published before
   * the scheme existed, or one that reached kickoff unsealed -- named rather than omitted.
   *
   * To verify an opened entry: serialize nothing. Take the bytes of the `payload` object exactly as
   * received, append the `commitment_nonce` decoded from hex, and sha256 the result; it equals
   * `commitment_hash`. The payload is canonical JSON -- keys sorted by UTF-8 byte value, no
   * insignificant whitespace, decimals as strings at full stored precision, timestamps whole-second
   * UTC with a literal Z -- and it is served byte for byte as it was hashed.
   *
   * This is a proof contract, not the archive's display contract: nothing here is formatted for
   * rendering, so an entry changes only when the pick does. Unresolved ledger entries omit game
   * identity and kickoff; sealed_at remains public commitment provenance. A commitment is never
   * written after kickoff and never rewritten by an outcome correction; `resolved_at` moving under
   * an unchanged `commitment_hash` is a corrected market re-mapping an already-settled pick.
   *
   * Withdrawal from current recommendations or the product archive does not remove a published
   * ledger entry. The ledger retains every published commitment under its original identity and
   * proof bytes; canonical market settlement still determines the recorded result.
   *
   * @returns Pick of the Day commitment ledger
   *
   * @throws {@link PickOfTheDayApi.GetPickOfTheDayLedgerError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPickOfTheDayLedger(
    request: PickOfTheDayApi.GetPickOfTheDayLedgerRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV1PickOfTheDayLedgerResponse, PickOfTheDayApi.GetPickOfTheDayLedgerError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/pick-of-the-day/ledger"),
        auth: noneAuth,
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
        success: { kind: "json", schema: apiV1PickOfTheDayLedgerResponseInternalSchema },
        errorFactory: PickOfTheDayApi.GetPickOfTheDayLedgerError,
      },
      options,
    );
  }

  /**
   * Read a pick proof by stable id
   *
   * @remarks
   * Public read of one published pick by its stable decimal-string pick_id. Same proof gating,
   * canonical bytes, ETag and integrity failures as the ledger. Invalid ids return 400; absent or
   * unpublished picks return 404. Withdrawal from recommendations or the archive does not remove a
   * published ledger entry.
   *
   * @returns Pick of the Day commitment ledger
   *
   * @throws {@link PickOfTheDayApi.GetPickOfTheDayLedgerEntryError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPickOfTheDayLedgerEntry(
    request: PickOfTheDayApi.GetPickOfTheDayLedgerEntryRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiV1PickOfTheDayLedgerResponseGetPickOfTheDayLedgerEntry,
    PickOfTheDayApi.GetPickOfTheDayLedgerEntryError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/pick-of-the-day/ledger/{pick_id}"),
        auth: noneAuth,
        pathParams: [{ name: "pick_id", value: request.pickId, schema: s.string() }],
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
        success: {
          kind: "json",
          schema: apiV1PickOfTheDayLedgerResponseGetPickOfTheDayLedgerEntryInternalSchema,
        },
        errorFactory: PickOfTheDayApi.GetPickOfTheDayLedgerEntryError,
      },
      options,
    );
  }
}

export namespace PickOfTheDayApi {
  export type GetPickOfTheDayRequest = {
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

  export class GetPickOfTheDayError extends ApiError {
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

    static readonly errors: ErrorDecoders<GetPickOfTheDayError> = [
      { on: 304, kind: "error304", decode: { kind: "empty" } },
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

  export type GetPickOfTheDayArchiveRequest = {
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

  export class GetPickOfTheDayArchiveError extends ApiError {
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

    static readonly errors: ErrorDecoders<GetPickOfTheDayArchiveError> = [
      { on: 304, kind: "error304", decode: { kind: "empty" } },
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

  export type GetPickOfTheDayLedgerRequest = {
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

  export class GetPickOfTheDayLedgerError extends ApiError {
    declare readonly payload:
      | Declared<"error304", undefined>
      | Declared<"apiErrorModel", ApiErrorModel>
      | Declared<"apiErrorModel2", ApiErrorModel>
      | Declared<"apiErrorModel3", ApiErrorModel>
      | Declared<"apiErrorModel4", ApiErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPickOfTheDayLedgerError> = [
      { on: 304, kind: "error304", decode: { kind: "empty" } },
      { on: 408, kind: "apiErrorModel", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 429, kind: "apiErrorModel2", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 500, kind: "apiErrorModel3", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 503, kind: "apiErrorModel4", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }

  export type GetPickOfTheDayLedgerEntryRequest = {
    /** Stable positive pick row id as canonical decimal text. */
    pickId: string;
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

  export const getPickOfTheDayLedgerEntryRequestSchema: Schema<GetPickOfTheDayLedgerEntryRequest> =
    s.lazySchema(() =>
      s.object<GetPickOfTheDayLedgerEntryRequest>({
        pickId: s.string().check(s.pattern("^[1-9][0-9]*$")),
        xQueryValidation: s.optional(s.lazy(() => xQueryValidationSchema)),
        ifNoneMatch: s.optional(s.string()),
      }),
    );

  export class GetPickOfTheDayLedgerEntryError extends ApiError {
    declare readonly payload:
      | Declared<"error304", undefined>
      | Declared<"apiErrorModel", ApiErrorModel>
      | Declared<"apiErrorModel2", ApiErrorModel>
      | Declared<"apiErrorModel3", ApiErrorModel>
      | Declared<"apiErrorModel4", ApiErrorModel>
      | Declared<"apiErrorModel5", ApiErrorModel>
      | Declared<"apiErrorModel6", ApiErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPickOfTheDayLedgerEntryError> = [
      { on: 304, kind: "error304", decode: { kind: "empty" } },
      { on: 408, kind: "apiErrorModel", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 429, kind: "apiErrorModel2", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 500, kind: "apiErrorModel3", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 503, kind: "apiErrorModel4", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 400, kind: "apiErrorModel5", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 404, kind: "apiErrorModel6", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }
}
