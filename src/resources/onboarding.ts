import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { apiErrorModelInternalSchema, type ApiErrorModel } from "../models/api-error-model.js";
import {
  apiV1AgentsRegisterResponseInternalSchema,
  type ApiV1AgentsRegisterResponse,
} from "../models/api-v1-agents-register-response.js";
import { xQueryValidationSchema, type XQueryValidation } from "../models/xquery-validation.js";
import type { Servers } from "../servers.js";

/**
 * Self-serve agent registration: a sandbox key with no account, and the path to live access.
 */
export class Onboarding {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Register an agent for a sandbox key
   *
   * @remarks
   * Self-serve agent onboarding: no account, no request body, no human step. Returns a sandbox API
   * key (oxi_sk_test_...) and the path to live access. The key works only on the sandbox server
   * (https://0xinsider.com/sandbox/api/v1), where it is optional: send it as Authorization: Bearer
   * to exercise the credential path, and the sandbox answers a malformed key with the production
   * 401. Nothing is stored, so the key cannot be listed or revoked and does not expire; register
   * again for a new one. The live API answers a sandbox key with 401 invalid_api_key and
   * error.reason sandbox_api_key. Live data needs an account with an active Pro subscription, and
   * either an oxi_sk_live_ key from https://0xinsider.com/developers or an OAuth access token
   * (https://0xinsider.com/auth.md). The request body is not read.
   *
   * @returns A new sandbox key. Every call returns a different key, with Cache-Control: private,
   * no-store.
   *
   * @throws {@link Onboarding.RegisterAgentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  registerAgent(
    request: Onboarding.RegisterAgentRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiV1AgentsRegisterResponse, Onboarding.RegisterAgentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/agents/register"),
        auth: noneAuth,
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
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiV1AgentsRegisterResponseInternalSchema },
        errorFactory: Onboarding.RegisterAgentError,
      },
      options,
    );
  }
}

export namespace Onboarding {
  export type RegisterAgentRequest = {
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
  };

  export class RegisterAgentError extends ApiError {
    declare readonly payload:
      | Declared<"apiErrorModel", ApiErrorModel>
      | Declared<"apiErrorModel2", ApiErrorModel>
      | Declared<"apiErrorModel3", ApiErrorModel>
      | Undeclared;

    static readonly errors: ErrorDecoders<RegisterAgentError> = [
      { on: 408, kind: "apiErrorModel", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 429, kind: "apiErrorModel2", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
      { on: 500, kind: "apiErrorModel3", decode: { kind: "json", schema: apiErrorModelInternalSchema } },
    ];
  }
}
