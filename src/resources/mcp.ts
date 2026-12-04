import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { anyAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  apiError0XinsiderComMcpApiInternalSchema,
  type ApiError0XinsiderComMcpApi,
} from "../models/api-error0-xinsider-com-mcp-api.js";
import { apiV1McpRequestSchema, type ApiV1McpRequest } from "../models/api-v1-mcp-request.js";
import { apiV1McpResponseSchema, type ApiV1McpResponse } from "../models/api-v1-mcp-response.js";
import { mcpJsonRpcErrorSchema, type McpJsonRpcError } from "../models/mcp-json-rpc-error.js";
import { mcpProtocolVersionSchema, type McpProtocolVersion } from "../models/mcp-protocol-version.js";
import { xQueryValidationSchema, type XQueryValidation } from "../models/xquery-validation.js";
import type { Servers } from "../servers.js";

/**
 * Remote Model Context Protocol transport.
 */
export class Mcp {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Remote MCP endpoint (JSON-RPC)
   *
   * @remarks
   * Model Context Protocol (MCP) Streamable HTTP transport. Accepts one JSON-RPC 2.0 request or
   * notification. ID-bearing initialize, ping, tools/list, and tools/call requests receive one
   * same-ID JSON-RPC response. ID-less ping, notifications/initialized, and notifications/cancelled
   * receive HTTP 202 with no body; other ID-less methods and unsolicited response messages receive
   * HTTP 400 with no body. Unknown cancellation IDs are ignored; cancellation does not stop running
   * tool work. Only tools/call is counted against the per-minute request budget, the monthly quota
   * and pay-as-you-go usage; every other message, with or without a key, spends none of them and
   * reports the per-IP budget in RateLimit-* (since 2026-10-18). Remote MCP exposes 55 read-only
   * tools for public V1 read operations: get_leaderboard, get_trader, batch_get_traders,
   * get_large_trades, get_large_trade, get_large_trades_history, get_whale_trades, get_whale_trade,
   * get_whale_trades_history, get_edge_hunter, list_games, get_game, get_market_flow,
   * batch_get_market_flow, get_market_intel, batch_get_market_intel, get_sharp_money_flows,
   * get_smart_money_flows, get_market_snapshot, get_suspicious_trades, get_suspicious_trade,
   * get_insider_radar, get_insider_radar_flag, get_positions, get_position_timeline,
   * get_position_timeline_by_id, search_markets, search_content, explore_markets,
   * get_event_replay_since, list_webhooks, get_webhook, get_daily_report_snapshot,
   * get_weekly_report_snapshot, get_monthly_report_snapshot, get_report,
   * get_trader_export_snapshot, get_coverage, get_platforms, get_large_positions,
   * get_trending_wallets, get_trader_pnl, get_pick_of_the_day, get_pick_of_the_day_ledger_entry,
   * get_pick_of_the_day_archive, get_trader_context, get_trader_categories, get_trader_grade_at,
   * get_market_holders, get_market_candles, get_combo_fills, get_combos_summary, get_combo,
   * get_large_trade_counterparty_executions, get_large_trade_counterparty_makers. Webhook
   * create/update/delete/verify/rotate operations are intentionally not exposed as remote MCP
   * tools. The remote endpoint advertises tools only; it does not implement resources/list,
   * resources/read, prompts/list, or prompts/get. Each tool dispatches to the matching /api/v1/*
   * handler in-process so auth, rate limits, and payload shape match. initialize,
   * notifications/initialized, ping and tools/list answer without a credential; tools/call (and any
   * GET) need Authorization: Bearer with an OAuth 2.1 access token (see the oauth2 security scheme;
   * a tool outside the token's scopes returns isError) or an API key, and without one answer HTTP
   * 401 with a WWW-Authenticate challenge whose resource_metadata names the RFC 9728 document at
   * /.well-known/oauth-protected-resource/api/v1/mcp. A key in a ?token= query parameter is
   * rejected on every authenticated route (the public routes ignore it) with 401 invalid_api_key
   * and error.reason api_key_in_query, because URLs land in shell history, browser history, and
   * logs; a client that can only take a URL can run the \@0xinsider/mcp stdio package.
   * Mcp-Session-Id is minted on initialize and echoed on every response. Origin header, when
   * present, is validated against the 0xinsider + localhost allowlist. tools/call arguments are
   * validated against the tool's advertised inputSchema before anything runs: a non-object, an
   * unknown key, a wrong type, an out-of-range number, a value outside an enum or an argument
   * combination outside a oneOf answers a tool result with isError true whose text names the field,
   * never a query built from the arguments that fit.
   *
   * @returns JSON-RPC response
   *
   * @throws {@link Mcp.CreateMcpJsonRpcResponseError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createMcpJsonRpcResponse(
    request: Mcp.CreateMcpJsonRpcResponseRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiV1McpResponse, Mcp.CreateMcpJsonRpcResponseError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/v1/mcp"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Query-Validation",
            value: request.xQueryValidation,
            schema: s.optional(s.lazy(() => xQueryValidationSchema)),
          },
          { name: "Mcp-Session-Id", value: request.mcpSessionId, schema: s.optional(s.string()) },
          {
            name: "MCP-Protocol-Version",
            value: request.mcpProtocolVersion,
            schema: s.optional(s.lazy(() => mcpProtocolVersionSchema)),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: apiV1McpRequestSchema },
      },
      {
        success: { kind: "json", schema: apiV1McpResponseSchema },
        errorFactory: Mcp.CreateMcpJsonRpcResponseError,
      },
      options,
    );
  }

  /**
   * MCP GET: no server-to-client stream (405)
   *
   * @remarks
   * The MCP Streamable HTTP transport lets a client GET the endpoint to open a server-to-client
   * text/event-stream, and lets the server answer 405 Method Not Allowed when it offers no such
   * stream. This server sends no notifications, so an authenticated GET answers 405 with Allow:
   * POST, a JSON-RPC error body (code -32004) and X-Mcp-Error-Code: -32004; a conforming client
   * (the reference \@modelcontextprotocol/sdk included) reads the 405 as no stream here and does
   * not retry. Without a credential the GET answers 401 with the WWW-Authenticate challenge naming
   * /.well-known/oauth-protected-resource/api/v1/mcp, which is where a client that has only run the
   * public handshake learns to start the OAuth flow. Until 2026-09-22 an authenticated GET answered
   * 200 text/event-stream and closed the body at once, which conforming clients reconnected to
   * every second. Every JSON-RPC request goes over POST. Since 2026-10-18 the authenticated 405
   * spends no per-minute request, monthly quota or pay-as-you-go usage, and reports the per-IP
   * budget in RateLimit-*.
   *
   * @throws {@link Mcp.OpenMcpEventStreamError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link XinsiderCom0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  openMcpEventStream(
    request: Mcp.OpenMcpEventStreamRequest = {},
    options?: RequestOptions,
  ): ApiPromise<undefined, Mcp.OpenMcpEventStreamError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/v1/mcp"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.oauth2),
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Query-Validation",
            value: request.xQueryValidation,
            schema: s.optional(s.lazy(() => xQueryValidationSchema)),
          },
          { name: "Mcp-Session-Id", value: request.mcpSessionId, schema: s.optional(s.string()) },
          {
            name: "MCP-Protocol-Version",
            value: request.mcpProtocolVersion,
            schema: s.optional(s.lazy(() => mcpProtocolVersionSchema)),
          },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Mcp.OpenMcpEventStreamError,
      },
      options,
    );
  }
}

export namespace Mcp {
  export type CreateMcpJsonRpcResponseRequest = {
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
    /** Session ID minted by the server on initialize; echoed on every subsequent request. */
    mcpSessionId?: string;
    /**
     * The negotiated MCP protocol revision, sent on every request after initialize (MCP Streamable
     * HTTP transport). Accepted values: 2025-11-25, 2025-06-18, 2025-03-26, 2024-11-05. Any other
     * value answers HTTP 400 with JSON-RPC error -32600. Absent, the request is served as
     * 2025-03-26.
     */
    mcpProtocolVersion?: McpProtocolVersion;
    /** MCP JSON-RPC 2.0 request or notification envelope. Omit id for supported notifications. */
    body: ApiV1McpRequest;
  };

  export class CreateMcpJsonRpcResponseError extends ApiError {
    declare readonly payload:
      | Declared<"mcpJsonRpcError", McpJsonRpcError>
      | Declared<"apiError0XinsiderComMcpApi", ApiError0XinsiderComMcpApi>
      | Declared<"apiError0XinsiderComMcpApi2", ApiError0XinsiderComMcpApi>
      | Declared<"apiError0XinsiderComMcpApi3", ApiError0XinsiderComMcpApi>
      | Declared<"apiError0XinsiderComMcpApi4", ApiError0XinsiderComMcpApi>
      | Declared<"apiError0XinsiderComMcpApi5", ApiError0XinsiderComMcpApi>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateMcpJsonRpcResponseError> = [
      { on: 400, kind: "mcpJsonRpcError", decode: { kind: "json", schema: mcpJsonRpcErrorSchema } },
      {
        on: 401,
        kind: "apiError0XinsiderComMcpApi",
        decode: { kind: "json", schema: apiError0XinsiderComMcpApiInternalSchema },
      },
      {
        on: 402,
        kind: "apiError0XinsiderComMcpApi2",
        decode: { kind: "json", schema: apiError0XinsiderComMcpApiInternalSchema },
      },
      {
        on: 403,
        kind: "apiError0XinsiderComMcpApi3",
        decode: { kind: "json", schema: apiError0XinsiderComMcpApiInternalSchema },
      },
      {
        on: 429,
        kind: "apiError0XinsiderComMcpApi4",
        decode: { kind: "json", schema: apiError0XinsiderComMcpApiInternalSchema },
      },
      {
        on: 500,
        kind: "apiError0XinsiderComMcpApi5",
        decode: { kind: "json", schema: apiError0XinsiderComMcpApiInternalSchema },
      },
    ];
  }

  export type OpenMcpEventStreamRequest = {
    /**
     * Opt into strict query-name validation. The default is compatible: unknown names are ignored
     * and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with
     * error.reason unknown_query_parameter before the handler runs, including when its percent
     * escape is incomplete.
     */
    xQueryValidation?: XQueryValidation;
    /** Session ID minted by the server on initialize. */
    mcpSessionId?: string;
    /**
     * The negotiated MCP protocol revision, sent on every request after initialize (MCP Streamable
     * HTTP transport). Accepted values: 2025-11-25, 2025-06-18, 2025-03-26, 2024-11-05. Any other
     * value answers HTTP 400 with JSON-RPC error -32600. Absent, the request is served as
     * 2025-03-26.
     */
    mcpProtocolVersion?: McpProtocolVersion;
  };

  export class OpenMcpEventStreamError extends ApiError {
    declare readonly payload:
      | Declared<"mcpJsonRpcError", McpJsonRpcError>
      | Declared<"apiError0XinsiderComMcpApi", ApiError0XinsiderComMcpApi>
      | Declared<"apiError0XinsiderComMcpApi2", ApiError0XinsiderComMcpApi>
      | Declared<"apiError0XinsiderComMcpApi3", ApiError0XinsiderComMcpApi>
      | Declared<"apiError0XinsiderComMcpApi4", ApiError0XinsiderComMcpApi>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpenMcpEventStreamError> = [
      { on: 405, kind: "mcpJsonRpcError", decode: { kind: "json", schema: mcpJsonRpcErrorSchema } },
      {
        on: 401,
        kind: "apiError0XinsiderComMcpApi",
        decode: { kind: "json", schema: apiError0XinsiderComMcpApiInternalSchema },
      },
      {
        on: 403,
        kind: "apiError0XinsiderComMcpApi2",
        decode: { kind: "json", schema: apiError0XinsiderComMcpApiInternalSchema },
      },
      {
        on: 429,
        kind: "apiError0XinsiderComMcpApi3",
        decode: { kind: "json", schema: apiError0XinsiderComMcpApiInternalSchema },
      },
      {
        on: 500,
        kind: "apiError0XinsiderComMcpApi4",
        decode: { kind: "json", schema: apiError0XinsiderComMcpApiInternalSchema },
      },
    ];
  }
}
