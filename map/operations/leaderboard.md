<!-- Generated file — do not edit; regenerated with the SDK. -->

# Leaderboard — operations

Accessor: `client.leaderboard` · Source: `src/resources/leaderboard.ts` · 2 operations · Request and error types: namespace `Leaderboard`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xinsider-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listLeaderboard

- **Signature**: `listLeaderboard(request?: Leaderboard.ListLeaderboardRequest, options?: RequestOptions): ApiPromise<ApiV1LeaderboardResponse, Leaderboard.ListLeaderboardError>`
- **Wire**: `GET /api/v1/leaderboard`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1LeaderboardResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Leaderboard.ListLeaderboardError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [408] `ApiErrorModel` · `"apiErrorModel6"` [423] `ApiErrorModel` · `"apiErrorModel7"` [429] `ApiErrorModel` · `"apiErrorModel8"` [500] `ApiErrorModel` · `"apiErrorModel9"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Leaderboard.ListLeaderboardRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `limit` | `query` | — | `number` | no | `20` |
| `cursor` | `query` | — | `string` | no | — |
| `category` | `query` | — | `string` | no | — |
| `strategy` | `query` | — | `Strategy` | no | — |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no | — |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Strategy` | `strategySchema` | `src/models/strategy.ts` |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1LeaderboardResponse` | `apiV1LeaderboardResponseSchema` | `src/models/api-v1-leaderboard-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### listTrendingWallets

- **Signature**: `listTrendingWallets(request?: Leaderboard.ListTrendingWalletsRequest, options?: RequestOptions): ApiPromise<ApiV1LeaderboardTrendingResponse, Leaderboard.ListTrendingWalletsError>`
- **Wire**: `GET /api/v1/leaderboard/trending`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1LeaderboardTrendingResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Leaderboard.ListTrendingWalletsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [408] `ApiErrorModel` · `"apiErrorModel6"` [423] `ApiErrorModel` · `"apiErrorModel7"` [429] `ApiErrorModel` · `"apiErrorModel8"` [500] `ApiErrorModel` · `"apiErrorModel9"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Leaderboard.ListTrendingWalletsRequest` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `limit` | `query` | — | `number` | no | `20` |
| `cursor` | `query` | — | `string` | no | — |
| `window` | `query` | — | `Window0XinsiderComLeaderboardApi` | no | `Window0XinsiderComLeaderboardApi._7D` |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Window0XinsiderComLeaderboardApi` | `window0XinsiderComLeaderboardApiSchema` | `src/models/window0-xinsider-com-leaderboard-api.ts` |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1LeaderboardTrendingResponse` | `apiV1LeaderboardTrendingResponseSchema` | `src/models/api-v1-leaderboard-trending-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

