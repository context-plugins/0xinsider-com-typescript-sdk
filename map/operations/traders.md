<!-- Generated file — do not edit; regenerated with the SDK. -->

# Traders — operations

Accessor: `client.traders` · Source: `src/resources/traders.ts` · 18 operations · Request and error types: namespace `Traders`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xinsider-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchGetTraders

- **Signature**: `batchGetTraders(request: Traders.BatchGetTradersRequest, options?: RequestOptions): ApiPromise<ApiV1TradersBatchResponse, Traders.BatchGetTradersError>`
- **Wire**: `POST /api/v1/traders/batch`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1TradersBatchResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Traders.BatchGetTradersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [408] `ApiErrorModel` · `"apiErrorModel6"` [413] `ApiErrorModel` · `"apiErrorModel7"` [415] `ApiErrorModel` · `"apiErrorModel8"` [423] `ApiErrorModel` · `"apiErrorModel9"` [429] `ApiErrorModel` · `"apiErrorModel10"` [500] `ApiErrorModel` · `"apiErrorModel11"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Traders.BatchGetTradersRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |
| `body` | `body` | — | `ApiV1TradersBatchRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1TradersBatchRequest` | `apiV1TradersBatchRequestSchema` | `src/models/api-v1-traders-batch-request.ts` |
| `ApiV1TradersBatchResponse` | `apiV1TradersBatchResponseSchema` | `src/models/api-v1-traders-batch-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### cancelTraderExport

- **Signature**: `cancelTraderExport(request: Traders.CancelTraderExportRequest, options?: RequestOptions): ApiPromise<TraderExportJob, Traders.CancelTraderExportError>`
- **Wire**: `POST /api/v1/trader/{address}/export/cancel`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TraderExportJob`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Traders.CancelTraderExportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [408] `ApiErrorModel` · `"apiErrorModel7"` [423] `ApiErrorModel` · `"apiErrorModel8"` [429] `ApiErrorModel` · `"apiErrorModel9"` [500] `ApiErrorModel` · `"apiErrorModel10"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Traders.CancelTraderExportRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `address` | `path` | — | `string` | yes |
| `jobId` | `query` | `job_id` | `number` | yes |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `TraderExportJob` | `traderExportJobSchema` | `src/models/trader-export-job.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### cancelWhaleDataset

- **Signature**: `cancelWhaleDataset(request: Traders.CancelWhaleDatasetRequest, options?: RequestOptions): ApiPromise<WhaleDatasetJob, Traders.CancelWhaleDatasetError>`
- **Wire**: `POST /api/v1/datasets/whale-trades/{job_id}/cancel`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `WhaleDatasetJob`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Traders.CancelWhaleDatasetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [408] `ApiErrorModel` · `"apiErrorModel7"` [423] `ApiErrorModel` · `"apiErrorModel8"` [429] `ApiErrorModel` · `"apiErrorModel9"` [500] `ApiErrorModel` · `"apiErrorModel10"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Traders.CancelWhaleDatasetRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `jobId` | `path` | `job_id` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `WhaleDatasetJob` | `whaleDatasetJobSchema` | `src/models/whale-dataset-job.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### downloadTraderExport

- **Signature**: `downloadTraderExport(request: Traders.DownloadTraderExportRequest, options?: RequestOptions): ApiPromise<undefined, Traders.DownloadTraderExportError>`
- **Wire**: `GET /api/v1/trader/{address}/export/download`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Traders.DownloadTraderExportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error302"` [302] no body · `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [408] `ApiErrorModel` · `"apiErrorModel7"` [410] `ApiErrorModel` · `"apiErrorModel8"` [423] `ApiErrorModel` · `"apiErrorModel9"` [429] `ApiErrorModel` · `"apiErrorModel10"` [500] `ApiErrorModel` · `"apiErrorModel11"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Traders.DownloadTraderExportRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `address` | `path` | — | `string` | yes |
| `jobId` | `query` | `job_id` | `number` | yes |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### downloadWhaleDataset

- **Signature**: `downloadWhaleDataset(request: Traders.DownloadWhaleDatasetRequest, options?: RequestOptions): ApiPromise<undefined, Traders.DownloadWhaleDatasetError>`
- **Wire**: `GET /api/v1/datasets/whale-trades/{job_id}/download`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Traders.DownloadWhaleDatasetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [408] `ApiErrorModel` · `"apiErrorModel7"` [423] `ApiErrorModel` · `"apiErrorModel8"` [429] `ApiErrorModel` · `"apiErrorModel9"` [500] `ApiErrorModel` · `"apiErrorModel10"` [503] `ApiErrorModel` · `"error302"` [302] no body · `"apiErrorModel11"` [410] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Traders.DownloadWhaleDatasetRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `jobId` | `path` | `job_id` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### getPositionTimeline

- **Signature**: `getPositionTimeline(request: Traders.GetPositionTimelineRequest, options?: RequestOptions): ApiPromise<ApiV1TraderPositionTimelineResponse, Traders.GetPositionTimelineError>`
- **Wire**: `GET /api/v1/trader/{address}/position-timeline`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1TraderPositionTimelineResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Traders.GetPositionTimelineError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [408] `ApiErrorModel` · `"apiErrorModel7"` [423] `ApiErrorModel` · `"apiErrorModel8"` [429] `ApiErrorModel` · `"apiErrorModel9"` [500] `ApiErrorModel` · `"apiErrorModel10"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Traders.GetPositionTimelineRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `address` | `path` | — | `string` | yes | — |
| `conditionId` | `query` | `condition_id` | `string` | yes | — |
| `limit` | `query` | — | `number` | no | `20` |
| `cursor` | `query` | — | `string` | no | — |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no | — |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1TraderPositionTimelineResponse` | `apiV1TraderPositionTimelineResponseSchema` | `src/models/api-v1-trader-position-timeline-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### getPositionTimelineById

- **Signature**: `getPositionTimelineById(request: Traders.GetPositionTimelineByIdRequest, options?: RequestOptions): ApiPromise<ApiV1TradersPositionTimelineResponse, Traders.GetPositionTimelineByIdError>`
- **Wire**: `GET /api/v1/traders/{trader}/position-timeline`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1TradersPositionTimelineResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Traders.GetPositionTimelineByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [408] `ApiErrorModel` · `"apiErrorModel7"` [423] `ApiErrorModel` · `"apiErrorModel8"` [429] `ApiErrorModel` · `"apiErrorModel9"` [500] `ApiErrorModel` · `"apiErrorModel10"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Traders.GetPositionTimelineByIdRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `trader` | `path` | — | `string` | yes | — |
| `conditionId` | `query` | `condition_id` | `string` | yes | — |
| `limit` | `query` | — | `number` | no | `20` |
| `cursor` | `query` | — | `string` | no | — |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no | — |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1TradersPositionTimelineResponse` | `apiV1TradersPositionTimelineResponseSchema` | `src/models/api-v1-traders-position-timeline-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### getTrader

- **Signature**: `getTrader(request: Traders.GetTraderRequest, options?: RequestOptions): ApiPromise<ApiV1TraderResponse, Traders.GetTraderError>`
- **Wire**: `GET /api/v1/trader/{address}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1TraderResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Traders.GetTraderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [409] `ApiErrorModel` · `"error304"` [304] no body · `"apiErrorModel2"` [400] `ApiErrorModel` · `"apiErrorModel3"` [401] `ApiErrorModel` · `"apiErrorModel4"` [402] `ApiErrorModel` · `"apiErrorModel5"` [403] `ApiErrorModel` · `"apiErrorModel6"` [404] `ApiErrorModel` · `"apiErrorModel7"` [408] `ApiErrorModel` · `"apiErrorModel8"` [423] `ApiErrorModel` · `"apiErrorModel9"` [429] `ApiErrorModel` · `"apiErrorModel10"` [500] `ApiErrorModel` · `"apiErrorModel11"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Traders.GetTraderRequest` (6):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `address` | `path` | — | `string` | yes |
| `expand` | `query` | `expand[]` | `Expand0XinsiderComTradersApi[]` | no |
| `expandQuery` | `query` | `expand` | `ExpandVariantKiupkc[]` | no |
| `maxAgeS` | `query` | `max_age_s` | `number` | no |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Expand0XinsiderComTradersApi` | `expand0XinsiderComTradersApiSchema` | `src/models/expand0-xinsider-com-traders-api.ts` |
| `ExpandVariantKiupkc` | `expandVariantKiupkcSchema` | `src/models/expand-variant-kiupkc.ts` |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1TraderResponse` | `apiV1TraderResponseSchema` | `src/models/api-v1-trader-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### getTraderCategoryRecords

- **Signature**: `getTraderCategoryRecords(request: Traders.GetTraderCategoryRecordsRequest, options?: RequestOptions): ApiPromise<ApiV1TraderCategoriesResponse, Traders.GetTraderCategoryRecordsError>`
- **Wire**: `GET /api/v1/trader/{address}/categories`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1TraderCategoriesResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Traders.GetTraderCategoryRecordsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [408] `ApiErrorModel` · `"apiErrorModel7"` [423] `ApiErrorModel` · `"apiErrorModel8"` [429] `ApiErrorModel` · `"apiErrorModel9"` [500] `ApiErrorModel` · `"apiErrorModel10"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Traders.GetTraderCategoryRecordsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `address` | `path` | — | `string` | yes |
| `category` | `query` | — | `string` | no |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1TraderCategoriesResponse` | `apiV1TraderCategoriesResponseSchema` | `src/models/api-v1-trader-categories-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### getTraderContext

- **Signature**: `getTraderContext(request: Traders.GetTraderContextRequest, options?: RequestOptions): ApiPromise<ApiV1TraderContextResponse, Traders.GetTraderContextError>`
- **Wire**: `GET /api/v1/trader/{address}/context`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1TraderContextResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Traders.GetTraderContextError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [408] `ApiErrorModel` · `"apiErrorModel7"` [423] `ApiErrorModel` · `"apiErrorModel8"` [429] `ApiErrorModel` · `"apiErrorModel9"` [500] `ApiErrorModel` · `"apiErrorModel10"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Traders.GetTraderContextRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `address` | `path` | — | `string` | yes |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1TraderContextResponse` | `apiV1TraderContextResponseSchema` | `src/models/api-v1-trader-context-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### getTraderContextMarkdown

- **Signature**: `getTraderContextMarkdown(request: Traders.GetTraderContextMarkdownRequest, options?: RequestOptions): ApiPromise<string, Traders.GetTraderContextMarkdownError>`
- **Wire**: `GET /api/v1/trader/{address}/context.md`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `string` — `text/plain;charset=utf-8`, decoded by the plain-text scalar decoder, not by a model
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Traders.GetTraderContextMarkdownError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [408] `ApiErrorModel` · `"apiErrorModel7"` [423] `ApiErrorModel` · `"apiErrorModel8"` [429] `ApiErrorModel` · `"apiErrorModel9"` [500] `ApiErrorModel` · `"apiErrorModel10"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Traders.GetTraderContextMarkdownRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `address` | `path` | — | `string` | yes |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### getTraderExportSnapshot

- **Signature**: `getTraderExportSnapshot(request: Traders.GetTraderExportSnapshotRequest, options?: RequestOptions): ApiPromise<ApiV1TraderExportResponse, Traders.GetTraderExportSnapshotError>`
- **Wire**: `GET /api/v1/trader/{address}/export`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1TraderExportResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Traders.GetTraderExportSnapshotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [408] `ApiErrorModel` · `"apiErrorModel7"` [423] `ApiErrorModel` · `"apiErrorModel8"` [429] `ApiErrorModel` · `"apiErrorModel9"` [500] `ApiErrorModel` · `"apiErrorModel10"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Traders.GetTraderExportSnapshotRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `address` | `path` | — | `string` | yes |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1TraderExportResponse` | `apiV1TraderExportResponseSchema` | `src/models/api-v1-trader-export-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### getTraderExportStatus

- **Signature**: `getTraderExportStatus(request: Traders.GetTraderExportStatusRequest, options?: RequestOptions): ApiPromise<TraderExportJob, Traders.GetTraderExportStatusError>`
- **Wire**: `GET /api/v1/trader/{address}/export/status`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TraderExportJob`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Traders.GetTraderExportStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [401] `ApiErrorModel` · `"apiErrorModel2"` [402] `ApiErrorModel` · `"apiErrorModel3"` [403] `ApiErrorModel` · `"apiErrorModel4"` [404] `ApiErrorModel` · `"apiErrorModel5"` [408] `ApiErrorModel` · `"apiErrorModel6"` [423] `ApiErrorModel` · `"apiErrorModel7"` [429] `ApiErrorModel` · `"apiErrorModel8"` [500] `ApiErrorModel` · `"apiErrorModel9"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Traders.GetTraderExportStatusRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `address` | `path` | — | `string` | yes |
| `jobId` | `query` | `job_id` | `number` | yes |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `TraderExportJob` | `traderExportJobSchema` | `src/models/trader-export-job.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### getTraderGradeAt

- **Signature**: `getTraderGradeAt(request: Traders.GetTraderGradeAtRequest, options?: RequestOptions): ApiPromise<ApiV1TraderGradeAtResponse, Traders.GetTraderGradeAtError>`
- **Wire**: `GET /api/v1/trader/{address}/grade-at`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1TraderGradeAtResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Traders.GetTraderGradeAtError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [408] `ApiErrorModel` · `"apiErrorModel7"` [423] `ApiErrorModel` · `"apiErrorModel8"` [429] `ApiErrorModel` · `"apiErrorModel9"` [500] `ApiErrorModel` · `"apiErrorModel10"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Traders.GetTraderGradeAtRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `address` | `path` | — | `string` | yes |
| `asOf` | `query` | `as_of` | `Date` (date-time) | yes |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1TraderGradeAtResponse` | `apiV1TraderGradeAtResponseSchema` | `src/models/api-v1-trader-grade-at-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### getTraderPnl

- **Signature**: `getTraderPnl(request: Traders.GetTraderPnlRequest, options?: RequestOptions): ApiPromise<ApiV1TraderPnlResponse, Traders.GetTraderPnlError>`
- **Wire**: `GET /api/v1/trader/{address}/pnl`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1TraderPnlResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Traders.GetTraderPnlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [408] `ApiErrorModel` · `"apiErrorModel7"` [423] `ApiErrorModel` · `"apiErrorModel8"` [429] `ApiErrorModel` · `"apiErrorModel9"` [500] `ApiErrorModel` · `"apiErrorModel10"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Traders.GetTraderPnlRequest` (6):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `address` | `path` | — | `string` | yes |
| `from` | `query` | — | `string` | no |
| `to` | `query` | — | `string` | no |
| `sections` | `query` | — | `Section[]` | no |
| `sectionsQuery` | `query` | `sections[]` | `Sections[]` | no |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Section` | `sectionSchema` | `src/models/section.ts` |
| `Sections` | `sectionsSchema` | `src/models/sections.ts` |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1TraderPnlResponse` | `apiV1TraderPnlResponseSchema` | `src/models/api-v1-trader-pnl-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### getWhaleDatasetStatus

- **Signature**: `getWhaleDatasetStatus(request: Traders.GetWhaleDatasetStatusRequest, options?: RequestOptions): ApiPromise<WhaleDatasetJob, Traders.GetWhaleDatasetStatusError>`
- **Wire**: `GET /api/v1/datasets/whale-trades/{job_id}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `WhaleDatasetJob`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Traders.GetWhaleDatasetStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [408] `ApiErrorModel` · `"apiErrorModel7"` [423] `ApiErrorModel` · `"apiErrorModel8"` [429] `ApiErrorModel` · `"apiErrorModel9"` [500] `ApiErrorModel` · `"apiErrorModel10"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Traders.GetWhaleDatasetStatusRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `jobId` | `path` | `job_id` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `WhaleDatasetJob` | `whaleDatasetJobSchema` | `src/models/whale-dataset-job.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### submitTraderExport

- **Signature**: `submitTraderExport(request: Traders.SubmitTraderExportRequest, options?: RequestOptions): ApiPromise<TraderExportJob, Traders.SubmitTraderExportError>`
- **Wire**: `POST /api/v1/trader/{address}/export`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TraderExportJob`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Traders.SubmitTraderExportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [408] `ApiErrorModel` · `"apiErrorModel7"` [423] `ApiErrorModel` · `"apiErrorModel8"` [429] `ApiErrorModel` · `"apiErrorModel9"` [500] `ApiErrorModel` · `"apiErrorModel10"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Traders.SubmitTraderExportRequest` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `address` | `path` | — | `string` | yes | — |
| `format` | `query` | — | `Format` | no | `Format.Json` |
| `fresh` | `query` | — | `boolean` | no | `false` |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `TraderExportJob` | `traderExportJobSchema` | `src/models/trader-export-job.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### submitWhaleDataset

- **Signature**: `submitWhaleDataset(request: Traders.SubmitWhaleDatasetRequest, options?: RequestOptions): ApiPromise<WhaleDatasetJob, Traders.SubmitWhaleDatasetError>`
- **Wire**: `POST /api/v1/datasets/whale-trades`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `WhaleDatasetJob`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Traders.SubmitWhaleDatasetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [408] `ApiErrorModel` · `"apiErrorModel7"` [423] `ApiErrorModel` · `"apiErrorModel8"` [429] `ApiErrorModel` · `"apiErrorModel9"` [500] `ApiErrorModel` · `"apiErrorModel10"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Traders.SubmitWhaleDatasetRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ApiV1DatasetsWhaleTradesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1DatasetsWhaleTradesRequest` | `apiV1DatasetsWhaleTradesRequestSchema` | `src/models/api-v1-datasets-whale-trades-request.ts` |
| `WhaleDatasetJob` | `whaleDatasetJobSchema` | `src/models/whale-dataset-job.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

