<!-- Generated file — do not edit; regenerated with the SDK. -->

# LargeTrades — operations

Accessor: `client.largeTrades` · Source: `src/resources/large-trades.ts` · 10 operations · Request and error types: namespace `LargeTrades`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xinsider-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getLargeTrade

- **Signature**: `getLargeTrade(request: LargeTrades.GetLargeTradeRequest, options?: RequestOptions): ApiPromise<ApiV1LargeTradesResponseGetLargeTrade, LargeTrades.GetLargeTradeError>`
- **Wire**: `GET /api/v1/large-trades/{id}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1LargeTradesResponseGetLargeTrade`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `LargeTrades.GetLargeTradeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [408] `ApiErrorModel` · `"apiErrorModel7"` [423] `ApiErrorModel` · `"apiErrorModel8"` [429] `ApiErrorModel` · `"apiErrorModel9"` [500] `ApiErrorModel` · `"apiErrorModel10"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LargeTrades.GetLargeTradeRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1LargeTradesResponseGetLargeTrade` | `apiV1LargeTradesResponseGetLargeTradeSchema` | `src/models/api-v1-large-trades-response-get-large-trade.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### getWhaleTrade

- **Signature**: `getWhaleTrade(request: LargeTrades.GetWhaleTradeRequest, options?: RequestOptions): ApiPromise<ApiV1WhaleTradesResponseGetWhaleTrade, LargeTrades.GetWhaleTradeError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /api/v1/whale-trades/{id}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1WhaleTradesResponseGetWhaleTrade`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `LargeTrades.GetWhaleTradeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [408] `ApiErrorModel` · `"apiErrorModel7"` [423] `ApiErrorModel` · `"apiErrorModel8"` [429] `ApiErrorModel` · `"apiErrorModel9"` [500] `ApiErrorModel` · `"apiErrorModel10"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LargeTrades.GetWhaleTradeRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1WhaleTradesResponseGetWhaleTrade` | `apiV1WhaleTradesResponseGetWhaleTradeSchema` | `src/models/api-v1-whale-trades-response-get-whale-trade.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### listLargeTradeCounterpartyExecutions

- **Signature**: `listLargeTradeCounterpartyExecutions(request: LargeTrades.ListLargeTradeCounterpartyExecutionsRequest, options?: RequestOptions): ApiPromise<ApiV1LargeTradesCounterpartiesExecutionsResponse, LargeTrades.ListLargeTradeCounterpartyExecutionsError>`
- **Wire**: `GET /api/v1/large-trades/{id}/counterparties/executions`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1LargeTradesCounterpartiesExecutionsResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `LargeTrades.ListLargeTradeCounterpartyExecutionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [429] `ApiErrorModel` · `"apiErrorModel7"` [500] `ApiErrorModel` · `"apiErrorModel8"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LargeTrades.ListLargeTradeCounterpartyExecutionsRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes | — |
| `snapshotId` | `query` | `snapshot_id` | `string` | yes | — |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `100` |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1LargeTradesCounterpartiesExecutionsResponse` | `apiV1LargeTradesCounterpartiesExecutionsResponseSchema` | `src/models/api-v1-large-trades-counterparties-executions-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### listLargeTradeCounterpartyMakers

- **Signature**: `listLargeTradeCounterpartyMakers(request: LargeTrades.ListLargeTradeCounterpartyMakersRequest, options?: RequestOptions): ApiPromise<ApiV1LargeTradesCounterpartiesExecutionsMakersResponse, LargeTrades.ListLargeTradeCounterpartyMakersError>`
- **Wire**: `GET /api/v1/large-trades/{id}/counterparties/executions/{execution_id}/makers`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1LargeTradesCounterpartiesExecutionsMakersResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `LargeTrades.ListLargeTradeCounterpartyMakersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [429] `ApiErrorModel` · `"apiErrorModel7"` [500] `ApiErrorModel` · `"apiErrorModel8"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LargeTrades.ListLargeTradeCounterpartyMakersRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes | — |
| `executionId` | `path` | `execution_id` | `string` | yes | — |
| `snapshotId` | `query` | `snapshot_id` | `string` | yes | — |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `100` |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1LargeTradesCounterpartiesExecutionsMakersResponse` | `apiV1LargeTradesCounterpartiesExecutionsMakersResponseSchema` | `src/models/api-v1-large-trades-counterparties-executions-makers-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### listLargeTradeHistory

- **Signature**: `listLargeTradeHistory(request?: LargeTrades.ListLargeTradeHistoryRequest, options?: RequestOptions): ApiPromise<ApiV1LargeTradesHistoryResponse, LargeTrades.ListLargeTradeHistoryError>`
- **Wire**: `GET /api/v1/large-trades/history`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1LargeTradesHistoryResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `LargeTrades.ListLargeTradeHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [408] `ApiErrorModel` · `"apiErrorModel6"` [423] `ApiErrorModel` · `"apiErrorModel7"` [429] `ApiErrorModel` · `"apiErrorModel8"` [500] `ApiErrorModel` · `"apiErrorModel9"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LargeTrades.ListLargeTradeHistoryRequest` (15):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `limit` | `query` | — | `number` | no | `20` |
| `cursor` | `query` | — | `string` | no | — |
| `minSize` | `query` | `min_size` | `number` | no | `5000` |
| `conditionId` | `query` | `condition_id` | `string` | no | — |
| `trader` | `query` | — | `string` | no | — |
| `category` | `query` | — | `string` | no | — |
| `minGrade` | `query` | `min_grade` | `MinGrade` | no | — |
| `suspiciousOnly` | `query` | `suspicious_only` | `boolean` | no | `false` |
| `platform` | `query` | — | `Platform` | no | — |
| `from` | `query` | — | `Date` (date-time) | no | — |
| `to` | `query` | — | `Date` (date-time) | no | — |
| `minMarketVolumeShare` | `query` | `min_market_volume_share` | `number` | no | — |
| `sort` | `query` | — | `Sort0XinsiderComLargeTradesApi` | no | `Sort0XinsiderComLargeTradesApi.Recent` |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no | — |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `MinGrade` | `minGradeSchema` | `src/models/min-grade.ts` |
| `Platform` | `platformSchema` | `src/models/platform.ts` |
| `Sort0XinsiderComLargeTradesApi` | `sort0XinsiderComLargeTradesApiSchema` | `src/models/sort0-xinsider-com-large-trades-api.ts` |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1LargeTradesHistoryResponse` | `apiV1LargeTradesHistoryResponseSchema` | `src/models/api-v1-large-trades-history-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### listLargeTrades

- **Signature**: `listLargeTrades(request?: LargeTrades.ListLargeTradesRequest, options?: RequestOptions): ApiPromise<ApiV1LargeTradesResponse, LargeTrades.ListLargeTradesError>`
- **Wire**: `GET /api/v1/large-trades`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1LargeTradesResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `LargeTrades.ListLargeTradesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [408] `ApiErrorModel` · `"apiErrorModel6"` [423] `ApiErrorModel` · `"apiErrorModel7"` [429] `ApiErrorModel` · `"apiErrorModel8"` [500] `ApiErrorModel` · `"apiErrorModel9"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LargeTrades.ListLargeTradesRequest` (10):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `limit` | `query` | — | `number` | no | `20` |
| `cursor` | `query` | — | `string` | no | — |
| `minSize` | `query` | `min_size` | `number` | no | `5000` |
| `category` | `query` | — | `string` | no | — |
| `minGrade` | `query` | `min_grade` | `MinGrade` | no | — |
| `suspiciousOnly` | `query` | `suspicious_only` | `boolean` | no | `false` |
| `minMarketVolumeShare` | `query` | `min_market_volume_share` | `number` | no | — |
| `sort` | `query` | — | `Sort0XinsiderComLargeTradesApi` | no | `Sort0XinsiderComLargeTradesApi.Recent` |
| `since` | `query` | — | `string` | no | — |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `MinGrade` | `minGradeSchema` | `src/models/min-grade.ts` |
| `Sort0XinsiderComLargeTradesApi` | `sort0XinsiderComLargeTradesApiSchema` | `src/models/sort0-xinsider-com-large-trades-api.ts` |
| `ApiV1LargeTradesResponse` | `apiV1LargeTradesResponseSchema` | `src/models/api-v1-large-trades-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### listWhaleTradeCounterpartyExecutions

- **Signature**: `listWhaleTradeCounterpartyExecutions(request: LargeTrades.ListWhaleTradeCounterpartyExecutionsRequest, options?: RequestOptions): ApiPromise<ApiV1WhaleTradesCounterpartiesExecutionsResponse, LargeTrades.ListWhaleTradeCounterpartyExecutionsError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /api/v1/whale-trades/{id}/counterparties/executions`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1WhaleTradesCounterpartiesExecutionsResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `LargeTrades.ListWhaleTradeCounterpartyExecutionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [429] `ApiErrorModel` · `"apiErrorModel7"` [500] `ApiErrorModel` · `"apiErrorModel8"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LargeTrades.ListWhaleTradeCounterpartyExecutionsRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes | — |
| `snapshotId` | `query` | `snapshot_id` | `string` | yes | — |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `100` |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1WhaleTradesCounterpartiesExecutionsResponse` | `apiV1WhaleTradesCounterpartiesExecutionsResponseSchema` | `src/models/api-v1-whale-trades-counterparties-executions-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### listWhaleTradeCounterpartyMakers

- **Signature**: `listWhaleTradeCounterpartyMakers(request: LargeTrades.ListWhaleTradeCounterpartyMakersRequest, options?: RequestOptions): ApiPromise<ApiV1WhaleTradesCounterpartiesExecutionsMakersResponse, LargeTrades.ListWhaleTradeCounterpartyMakersError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /api/v1/whale-trades/{id}/counterparties/executions/{execution_id}/makers`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1WhaleTradesCounterpartiesExecutionsMakersResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `LargeTrades.ListWhaleTradeCounterpartyMakersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [429] `ApiErrorModel` · `"apiErrorModel7"` [500] `ApiErrorModel` · `"apiErrorModel8"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LargeTrades.ListWhaleTradeCounterpartyMakersRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `id` | `path` | — | `string` | yes | — |
| `executionId` | `path` | `execution_id` | `string` | yes | — |
| `snapshotId` | `query` | `snapshot_id` | `string` | yes | — |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `100` |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1WhaleTradesCounterpartiesExecutionsMakersResponse` | `apiV1WhaleTradesCounterpartiesExecutionsMakersResponseSchema` | `src/models/api-v1-whale-trades-counterparties-executions-makers-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### listWhaleTradeHistory

- **Signature**: `listWhaleTradeHistory(request?: LargeTrades.ListWhaleTradeHistoryRequest, options?: RequestOptions): ApiPromise<ApiV1WhaleTradesHistoryResponse, LargeTrades.ListWhaleTradeHistoryError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /api/v1/whale-trades/history`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1WhaleTradesHistoryResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `LargeTrades.ListWhaleTradeHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [408] `ApiErrorModel` · `"apiErrorModel6"` [423] `ApiErrorModel` · `"apiErrorModel7"` [429] `ApiErrorModel` · `"apiErrorModel8"` [500] `ApiErrorModel` · `"apiErrorModel9"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LargeTrades.ListWhaleTradeHistoryRequest` (14):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `limit` | `query` | — | `number` | no | `20` |
| `cursor` | `query` | — | `string` | no | — |
| `minSize` | `query` | `min_size` | `number` | no | `5000` |
| `conditionId` | `query` | `condition_id` | `string` | no | — |
| `trader` | `query` | — | `string` | no | — |
| `category` | `query` | — | `string` | no | — |
| `minGrade` | `query` | `min_grade` | `MinGrade` | no | — |
| `suspiciousOnly` | `query` | `suspicious_only` | `boolean` | no | `false` |
| `platform` | `query` | — | `Platform` | no | — |
| `from` | `query` | — | `Date` (date-time) | no | — |
| `to` | `query` | — | `Date` (date-time) | no | — |
| `minMarketVolumeShare` | `query` | `min_market_volume_share` | `number` | no | — |
| `sort` | `query` | — | `Sort0XinsiderComLargeTradesApi` | no | `Sort0XinsiderComLargeTradesApi.Recent` |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `MinGrade` | `minGradeSchema` | `src/models/min-grade.ts` |
| `Platform` | `platformSchema` | `src/models/platform.ts` |
| `Sort0XinsiderComLargeTradesApi` | `sort0XinsiderComLargeTradesApiSchema` | `src/models/sort0-xinsider-com-large-trades-api.ts` |
| `ApiV1WhaleTradesHistoryResponse` | `apiV1WhaleTradesHistoryResponseSchema` | `src/models/api-v1-whale-trades-history-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### listWhaleTrades

- **Signature**: `listWhaleTrades(request?: LargeTrades.ListWhaleTradesRequest, options?: RequestOptions): ApiPromise<ApiV1WhaleTradesResponse, LargeTrades.ListWhaleTradesError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /api/v1/whale-trades`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1WhaleTradesResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `LargeTrades.ListWhaleTradesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [408] `ApiErrorModel` · `"apiErrorModel6"` [423] `ApiErrorModel` · `"apiErrorModel7"` [429] `ApiErrorModel` · `"apiErrorModel8"` [500] `ApiErrorModel` · `"apiErrorModel9"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LargeTrades.ListWhaleTradesRequest` (11):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `limit` | `query` | — | `number` | no | `20` |
| `cursor` | `query` | — | `string` | no | — |
| `minSize` | `query` | `min_size` | `number` | no | `5000` |
| `category` | `query` | — | `string` | no | — |
| `minGrade` | `query` | `min_grade` | `MinGrade` | no | — |
| `suspiciousOnly` | `query` | `suspicious_only` | `boolean` | no | `false` |
| `minMarketVolumeShare` | `query` | `min_market_volume_share` | `number` | no | — |
| `sort` | `query` | — | `Sort0XinsiderComLargeTradesApi` | no | `Sort0XinsiderComLargeTradesApi.Recent` |
| `since` | `query` | — | `string` | no | — |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no | — |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `MinGrade` | `minGradeSchema` | `src/models/min-grade.ts` |
| `Sort0XinsiderComLargeTradesApi` | `sort0XinsiderComLargeTradesApiSchema` | `src/models/sort0-xinsider-com-large-trades-api.ts` |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1WhaleTradesResponse` | `apiV1WhaleTradesResponseSchema` | `src/models/api-v1-whale-trades-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

