import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import { apiErrorModelInternalSchema, type ApiErrorModel } from "../models/api-error-model.js";
import {
  apiV1CoverageResponseInternalSchema,
  type ApiV1CoverageResponse,
} from "../models/api-v1-coverage-response.js";
import {
  apiV1HealthResponseInternalSchema,
  type ApiV1HealthResponse,
} from "../models/api-v1-health-response.js";
import {
  apiV1PlatformsResponseInternalSchema,
  type ApiV1PlatformsResponse,
} from "../models/api-v1-platforms-response.js";
import { apiV1ResponseInternalSchema, type ApiV1Response } from "../models/api-v1-response.js";
import { xQueryValidationSchema, type XQueryValidation } from "../models/xquery-validation.js";
import type { Servers } from "../servers.js";

/**
 * Health and operational status checks.
 */
export class System {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * API discovery
   *
   * @remarks
   * Unauthenticated API-origin discovery document pointing agents to the canonical API base URL,
   * full docs, web-origin OpenAPI spec, health check, and the COMPLETE index of authenticated data
   * routes. data.authenticated_routes is the whole authenticated route surface, not a sample: it
   * carries every authenticated route this spec documents, so an agent that starts here never has
   * to guess a path. The index is a hand-maintained const in backend/src/api_v1/discovery.rs kept
   * in step with this spec by review; no automated check compares the two, so treat this spec as
   * authoritative if they ever disagree.
   *
   * @returns API discovery document
   *
   * @throws {@link System.GetApiDiscoveryError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApiDiscovery(
    request: System.GetApiDiscoveryRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV1Response, System.GetApiDiscoveryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1"),
        auth: noneAuth,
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
        success: { kind: "json", schema: apiV1ResponseInternalSchema },
        errorFactory: System.GetApiDiscoveryError,
      },
      options,
    );
  }

  /**
   * Which reads the API serves for Polymarket
   *
   * @remarks
   * Unauthenticated discovery endpoint that declares which V1 data surfaces the API serves for
   * Polymarket, the one venue it covers. Every capability reports supported. Coverage is sports and
   * esports markets only (#27299): a market outside them answers 404 not_found with error.reason
   * market_out_of_scope, and a category filter outside them answers 400 bad_request with param
   * category on the reads that filter by it: large trades and their history, large positions, the
   * leaderboard, market search and explore, and sharp-money flows. GET /api/v1/positions and GET
   * /api/v1/trader/{address}/categories do not refuse a category value (#27581). Canonical since
   * #16315; GET /api/v1/platforms is its deprecated alias with the same body.
   *
   * @returns Polymarket coverage
   *
   * @throws {@link System.GetCoverageError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCoverage(
    request: System.GetCoverageRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV1CoverageResponse, System.GetCoverageError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/coverage"),
        auth: noneAuth,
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
        success: { kind: "json", schema: apiV1CoverageResponseInternalSchema },
        errorFactory: System.GetCoverageError,
      },
      options,
    );
  }

  /**
   * Health check
   *
   * @remarks
   * Returns API health status. No authentication required. Limited to 120 requests per minute per
   * IP.
   *
   * @returns Health status
   *
   * @throws {@link System.GetHealthError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHealth(
    request: System.GetHealthRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV1HealthResponse, System.GetHealthError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/health"),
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
        success: { kind: "json", schema: apiV1HealthResponseInternalSchema },
        errorFactory: System.GetHealthError,
      },
      options,
    );
  }

  /**
   * Get platform capability matrix
   *
   * @remarks
   * Deprecated since #16315: use GET /api/v1/coverage, which serves the same body. This path stays
   * live until its sunset on 2027-02-01 (#29351) and answers with Deprecation, Sunset and successor
   * Link headers; from that date it answers 410 Gone with error.code endpoint_retired.
   * Unauthenticated discovery endpoint that declares which V1 data surfaces the API serves for
   * Polymarket, the one venue it covers. Every capability reports supported. Coverage is sports and
   * esports markets only (#27299): a market outside them answers 404 not_found with error.reason
   * market_out_of_scope, and a category filter outside them answers 400 bad_request with param
   * category on the reads that filter by it: large trades and their history, large positions, the
   * leaderboard, market search and explore, and sharp-money flows. GET /api/v1/positions and GET
   * /api/v1/trader/{address}/categories do not refuse a category value (#27581).
   *
   * @returns Platform capability matrix
   *
   * @throws {@link System.GetPlatformsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  getPlatforms(
    request: System.GetPlatformsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV1PlatformsResponse, System.GetPlatformsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/platforms"),
        auth: noneAuth,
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
        success: { kind: "json", schema: apiV1PlatformsResponseInternalSchema },
        errorFactory: System.GetPlatformsError,
      },
      options,
    );
  }

  /**
   * Redirect to the canonical OpenAPI spec
   *
   * @remarks
   * Unauthenticated API-origin compatibility redirect to the canonical web-origin OpenAPI JSON
   * document at https://0xinsider.com/api/v1/openapi.json.
   *
   * @throws {@link System.RedirectApiOpenapiSpecError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  redirectApiOpenapiSpec(
    request: System.RedirectApiOpenapiSpecRequest = {},
    options?: RequestOptions,
  ): ApiPromise<undefined, System.RedirectApiOpenapiSpecError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/openapi.json"),
        auth: noneAuth,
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
        success: { kind: "empty" },
        errorFactory: System.RedirectApiOpenapiSpecError,
      },
      options,
    );
  }
}

export namespace System {
  export type GetApiDiscoveryRequest = {
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
  };

  export class GetApiDiscoveryError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorModel", ApiErrorModel>
      | Declared<"apiErrorModel2", ApiErrorModel>
      | Declared<"apiErrorModel3", ApiErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApiDiscoveryError> = [
      { on: 408, kind: "apiErrorModel", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 429, kind: "apiErrorModel2", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 500, kind: "apiErrorModel3", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }

  export type GetCoverageRequest = {
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
  };

  export class GetCoverageError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorModel", ApiErrorModel>
      | Declared<"apiErrorModel2", ApiErrorModel>
      | Declared<"apiErrorModel3", ApiErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCoverageError> = [
      { on: 408, kind: "apiErrorModel", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 429, kind: "apiErrorModel2", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 500, kind: "apiErrorModel3", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }

  export type GetHealthRequest = {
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

  export class GetHealthError extends ApiError {
    declare readonly payload:
      | Declared<"error304", undefined>
      | Declared<"apiErrorModel", ApiErrorModel>
      | Declared<"apiErrorModel2", ApiErrorModel>
      | Declared<"apiErrorModel3", ApiErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHealthError> = [
      { on: 304, kind: "error304", decode: { kind: "empty" } },
      { on: 408, kind: "apiErrorModel", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 429, kind: "apiErrorModel2", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 500, kind: "apiErrorModel3", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }

  export type GetPlatformsRequest = {
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
  };

  export class GetPlatformsError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorModel", ApiErrorModel>
      | Declared<"apiErrorModel2", ApiErrorModel>
      | Declared<"apiErrorModel3", ApiErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPlatformsError> = [
      { on: 408, kind: "apiErrorModel", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 429, kind: "apiErrorModel2", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 500, kind: "apiErrorModel3", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }

  export type RedirectApiOpenapiSpecRequest = {
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
  };

  export class RedirectApiOpenapiSpecError extends ApiError {
    declare readonly payload:
      | Declared<"error307", undefined>
      | Declared<"apiErrorModel", ApiErrorModel>
      | Declared<"apiErrorModel2", ApiErrorModel>
      | Declared<"apiErrorModel3", ApiErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<RedirectApiOpenapiSpecError> = [
      { on: 307, kind: "error307", decode: { kind: "empty" } },
      { on: 408, kind: "apiErrorModel", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 429, kind: "apiErrorModel2", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 500, kind: "apiErrorModel3", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }
}
