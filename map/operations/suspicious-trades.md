<!-- Generated file — do not edit; regenerated with the SDK. -->

# SuspiciousTrades — operations

Accessor: `client.suspiciousTrades` · Source: `src/resources/suspicious-trades.ts` · 2 operations · Request and error types: namespace `SuspiciousTrades`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xinsider-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getSuspiciousTrade

- **Signature**: `getSuspiciousTrade(request: SuspiciousTrades.GetSuspiciousTradeRequest, options?: RequestOptions): ApiPromise<ApiV1SuspiciousTradesResponseGetSuspiciousTrade, SuspiciousTrades.GetSuspiciousTradeError>`
- **Wire**: `GET /api/v1/suspicious-trades/{id}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1SuspiciousTradesResponseGetSuspiciousTrade`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `SuspiciousTrades.GetSuspiciousTradeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [408] `ApiErrorModel` · `"apiErrorModel7"` [423] `ApiErrorModel` · `"apiErrorModel8"` [429] `ApiErrorModel` · `"apiErrorModel9"` [500] `ApiErrorModel` · `"apiErrorModel10"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SuspiciousTrades.GetSuspiciousTradeRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1SuspiciousTradesResponseGetSuspiciousTrade` | `apiV1SuspiciousTradesResponseGetSuspiciousTradeSchema` | `src/models/api-v1-suspicious-trades-response-get-suspicious-trade.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### listSuspiciousTrades

- **Signature**: `listSuspiciousTrades(request?: SuspiciousTrades.ListSuspiciousTradesRequest, options?: RequestOptions): ApiPromise<ApiV1SuspiciousTradesResponse, SuspiciousTrades.ListSuspiciousTradesError>`
- **Wire**: `GET /api/v1/suspicious-trades`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1SuspiciousTradesResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `SuspiciousTrades.ListSuspiciousTradesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [408] `ApiErrorModel` · `"apiErrorModel6"` [423] `ApiErrorModel` · `"apiErrorModel7"` [429] `ApiErrorModel` · `"apiErrorModel8"` [500] `ApiErrorModel` · `"apiErrorModel9"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SuspiciousTrades.ListSuspiciousTradesRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `limit` | `query` | — | `number` | no | `20` |
| `cursor` | `query` | — | `string` | no | — |
| `minSuspicion` | `query` | `min_suspicion` | `number` | no | `0` |
| `severity` | `query` | — | `Severity` | no | — |
| `mode` | `query` | — | `Mode` | no | `Mode.Live` |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no | — |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Severity` | `severitySchema` | `src/models/severity.ts` |
| `Mode` | `modeSchema` | `src/models/mode.ts` |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1SuspiciousTradesResponse` | `apiV1SuspiciousTradesResponseSchema` | `src/models/api-v1-suspicious-trades-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

