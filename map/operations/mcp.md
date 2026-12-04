<!-- Generated file — do not edit; regenerated with the SDK. -->

# Mcp — operations

Accessor: `client.mcp` · Source: `src/resources/mcp.ts` · 2 operations · Request and error types: namespace `Mcp`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xinsider-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createMcpJsonRpcResponse

- **Signature**: `createMcpJsonRpcResponse(request: Mcp.CreateMcpJsonRpcResponseRequest, options?: RequestOptions): ApiPromise<ApiV1McpResponse, Mcp.CreateMcpJsonRpcResponseError>`
- **Wire**: `POST /api/v1/mcp`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1McpResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Mcp.CreateMcpJsonRpcResponseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"mcpJsonRpcError"` [400] `McpJsonRpcError` · `"apiError0XinsiderComMcpApi"` [401] `ApiError0XinsiderComMcpApi` · `"apiError0XinsiderComMcpApi2"` [402] `ApiError0XinsiderComMcpApi` · `"apiError0XinsiderComMcpApi3"` [403] `ApiError0XinsiderComMcpApi` · `"apiError0XinsiderComMcpApi4"` [429] `ApiError0XinsiderComMcpApi` · `"apiError0XinsiderComMcpApi5"` [500] `ApiError0XinsiderComMcpApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Mcp.CreateMcpJsonRpcResponseRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |
| `mcpSessionId` | `header` | `Mcp-Session-Id` | `string` | no |
| `mcpProtocolVersion` | `header` | `MCP-Protocol-Version` | `McpProtocolVersion` | no |
| `body` | `body` | — | `ApiV1McpRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `McpProtocolVersion` | `mcpProtocolVersionSchema` | `src/models/mcp-protocol-version.ts` |
| `ApiV1McpRequest` | `apiV1McpRequestSchema` | `src/models/api-v1-mcp-request.ts` |
| `ApiV1McpResponse` | `apiV1McpResponseSchema` | `src/models/api-v1-mcp-response.ts` |
| `McpJsonRpcError` | `mcpJsonRpcErrorSchema` | `src/models/mcp-json-rpc-error.ts` |
| `ApiError0XinsiderComMcpApi` | `apiError0XinsiderComMcpApiSchema` | `src/models/api-error0-xinsider-com-mcp-api.ts` |

### openMcpEventStream

- **Signature**: `openMcpEventStream(request?: Mcp.OpenMcpEventStreamRequest, options?: RequestOptions): ApiPromise<undefined, Mcp.OpenMcpEventStreamError>`
- **Wire**: `GET /api/v1/mcp`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Mcp.OpenMcpEventStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"mcpJsonRpcError"` [405] `McpJsonRpcError` · `"apiError0XinsiderComMcpApi"` [401] `ApiError0XinsiderComMcpApi` · `"apiError0XinsiderComMcpApi2"` [403] `ApiError0XinsiderComMcpApi` · `"apiError0XinsiderComMcpApi3"` [429] `ApiError0XinsiderComMcpApi` · `"apiError0XinsiderComMcpApi4"` [500] `ApiError0XinsiderComMcpApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Mcp.OpenMcpEventStreamRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |
| `mcpSessionId` | `header` | `Mcp-Session-Id` | `string` | no |
| `mcpProtocolVersion` | `header` | `MCP-Protocol-Version` | `McpProtocolVersion` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `McpProtocolVersion` | `mcpProtocolVersionSchema` | `src/models/mcp-protocol-version.ts` |
| `McpJsonRpcError` | `mcpJsonRpcErrorSchema` | `src/models/mcp-json-rpc-error.ts` |
| `ApiError0XinsiderComMcpApi` | `apiError0XinsiderComMcpApiSchema` | `src/models/api-error0-xinsider-com-mcp-api.ts` |

