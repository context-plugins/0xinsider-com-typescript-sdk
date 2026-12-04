<!-- Generated file — do not edit; regenerated with the SDK. -->

# Markets — operations

Accessor: `client.markets` · Source: `src/resources/markets.ts` · 17 operations · Request and error types: namespace `Markets`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xinsider-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchGetMarketFlow

- **Signature**: `batchGetMarketFlow(request: Markets.BatchGetMarketFlowRequest, options?: RequestOptions): ApiPromise<ApiV1MarketsFlowBatchResponse, Markets.BatchGetMarketFlowError>`
- **Wire**: `POST /api/v1/markets/flow/batch`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1MarketsFlowBatchResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Markets.BatchGetMarketFlowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [408] `ApiErrorModel` · `"apiErrorModel6"` [413] `ApiErrorModel` · `"apiErrorModel7"` [415] `ApiErrorModel` · `"apiErrorModel8"` [423] `ApiErrorModel` · `"apiErrorModel9"` [429] `ApiErrorModel` · `"apiErrorModel10"` [500] `ApiErrorModel` · `"apiErrorModel11"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Markets.BatchGetMarketFlowRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |
| `body` | `body` | — | `ApiV1MarketsFlowBatchRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1MarketsFlowBatchRequest` | `apiV1MarketsFlowBatchRequestSchema` | `src/models/api-v1-markets-flow-batch-request.ts` |
| `ApiV1MarketsFlowBatchResponse` | `apiV1MarketsFlowBatchResponseSchema` | `src/models/api-v1-markets-flow-batch-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### batchGetMarketIntel

- **Signature**: `batchGetMarketIntel(request: Markets.BatchGetMarketIntelRequest, options?: RequestOptions): ApiPromise<ApiV1MarketsIntelBatchResponse, Markets.BatchGetMarketIntelError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /api/v1/markets/intel/batch`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1MarketsIntelBatchResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Markets.BatchGetMarketIntelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [408] `ApiErrorModel` · `"apiErrorModel6"` [413] `ApiErrorModel` · `"apiErrorModel7"` [415] `ApiErrorModel` · `"apiErrorModel8"` [423] `ApiErrorModel` · `"apiErrorModel9"` [429] `ApiErrorModel` · `"apiErrorModel10"` [500] `ApiErrorModel` · `"apiErrorModel11"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Markets.BatchGetMarketIntelRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |
| `body` | `body` | — | `ApiV1MarketsIntelBatchRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1MarketsIntelBatchRequest` | `apiV1MarketsIntelBatchRequestSchema` | `src/models/api-v1-markets-intel-batch-request.ts` |
| `ApiV1MarketsIntelBatchResponse` | `apiV1MarketsIntelBatchResponseSchema` | `src/models/api-v1-markets-intel-batch-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### exploreMarkets

- **Signature**: `exploreMarkets(request?: Markets.ExploreMarketsRequest, options?: RequestOptions): ApiPromise<ApiV1MarketsExploreResponse, Markets.ExploreMarketsError>`
- **Wire**: `GET /api/v1/markets/explore`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1MarketsExploreResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Markets.ExploreMarketsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [408] `ApiErrorModel` · `"apiErrorModel6"` [423] `ApiErrorModel` · `"apiErrorModel7"` [429] `ApiErrorModel` · `"apiErrorModel8"` [500] `ApiErrorModel` · `"apiErrorModel9"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Markets.ExploreMarketsRequest` (9):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `category` | `query` | — | `string` | no | — |
| `status` | `query` | — | `StatusActiveAll` | no | `StatusActiveAll.All` |
| `platform` | `query` | — | `Platform0XinsiderComMarketsApi` | no | `Platform0XinsiderComMarketsApi.Polymarket` |
| `sort` | `query` | — | `Sort0XinsiderComMarketsApi` | no | `Sort0XinsiderComMarketsApi.Trending` |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `24` |
| `q` | `query` | — | `string` | no | — |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no | — |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusActiveAll` | `statusActiveAllSchema` | `src/models/status-active-all.ts` |
| `Platform0XinsiderComMarketsApi` | `platform0XinsiderComMarketsApiSchema` | `src/models/platform0-xinsider-com-markets-api.ts` |
| `Sort0XinsiderComMarketsApi` | `sort0XinsiderComMarketsApiSchema` | `src/models/sort0-xinsider-com-markets-api.ts` |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1MarketsExploreResponse` | `apiV1MarketsExploreResponseSchema` | `src/models/api-v1-markets-explore-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### getEdgeHunter

- **Signature**: `getEdgeHunter(request?: Markets.GetEdgeHunterRequest, options?: RequestOptions): ApiPromise<ApiV1EdgeHunterResponse, Markets.GetEdgeHunterError>`
- **Wire**: `GET /api/v1/edge-hunter`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1EdgeHunterResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Markets.GetEdgeHunterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [408] `ApiErrorModel` · `"apiErrorModel6"` [423] `ApiErrorModel` · `"apiErrorModel7"` [429] `ApiErrorModel` · `"apiErrorModel8"` [500] `ApiErrorModel` · `"apiErrorModel9"` [503] `ApiErrorModel` · `"error304"` [304] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Markets.GetEdgeHunterRequest` (17):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `view` | `query` | — | `View` | no | `View.Board` |
| `category` | `query` | — | `string` | no | — |
| `cohort` | `query` | — | `CohortGetEdgeHunter` | no | — |
| `admission` | `query` | — | `AdmissionGetEdgeHunter` | no | — |
| `minGrade` | `query` | `min_grade` | `MinGradeVariantEjgovv` | no | — |
| `limit` | `query` | — | `number` | no | `20` |
| `cursor` | `query` | — | `string` | no | — |
| `horizonHours` | `query` | `horizon_hours` | `number` | no | — |
| `kind` | `query` | — | `KindSports` | no | — |
| `sports` | `query` | — | `string[]` | no | — |
| `leagues` | `query` | — | `string[]` | no | — |
| `marketTypes` | `query` | `market_types` | `string[]` | no | — |
| `conditionIds` | `query` | `condition_ids` | `string[]` | no | — |
| `eventSlugs` | `query` | `event_slugs` | `string[]` | no | — |
| `seriesSlugs` | `query` | `series_slugs` | `string[]` | no | — |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no | — |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `View` | `viewSchema` | `src/models/view.ts` |
| `CohortGetEdgeHunter` | `cohortGetEdgeHunterSchema` | `src/models/cohort-get-edge-hunter.ts` |
| `AdmissionGetEdgeHunter` | `admissionGetEdgeHunterSchema` | `src/models/admission-get-edge-hunter.ts` |
| `MinGradeVariantEjgovv` | `minGradeVariantEjgovvSchema` | `src/models/min-grade-variant-ejgovv.ts` |
| `KindSports` | `kindSportsSchema` | `src/models/kind-sports.ts` |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1EdgeHunterResponse` | `apiV1EdgeHunterResponseSchema` | `src/models/unions/api-v1-edge-hunter-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### getMarketCandles

- **Signature**: `getMarketCandles(request: Markets.GetMarketCandlesRequest, options?: RequestOptions): ApiPromise<ApiV1MarketCandlesResponse, Markets.GetMarketCandlesError>`
- **Wire**: `GET /api/v1/market/{condition_id}/candles`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1MarketCandlesResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Markets.GetMarketCandlesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [408] `ApiErrorModel` · `"apiErrorModel7"` [423] `ApiErrorModel` · `"apiErrorModel8"` [429] `ApiErrorModel` · `"apiErrorModel9"` [500] `ApiErrorModel` · `"apiErrorModel10"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Markets.GetMarketCandlesRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `conditionId` | `path` | `condition_id` | `string` | yes | — |
| `resolution` | `query` | — | `ResolutionGetMarketCandles` | no | `ResolutionGetMarketCandles._1D` |
| `from` | `query` | — | `number` | no | — |
| `to` | `query` | — | `number` | no | — |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no | — |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResolutionGetMarketCandles` | `resolutionGetMarketCandlesSchema` | `src/models/resolution-get-market-candles.ts` |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1MarketCandlesResponse` | `apiV1MarketCandlesResponseSchema` | `src/models/api-v1-market-candles-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### getMarketContextMarkdown

- **Signature**: `getMarketContextMarkdown(request: Markets.GetMarketContextMarkdownRequest, options?: RequestOptions): ApiPromise<string, Markets.GetMarketContextMarkdownError>`
- **Wire**: `GET /api/v1/market/{condition_id}/context.md`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `string` — `text/plain;charset=utf-8`, decoded by the plain-text scalar decoder, not by a model
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Markets.GetMarketContextMarkdownError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [408] `ApiErrorModel` · `"apiErrorModel7"` [423] `ApiErrorModel` · `"apiErrorModel8"` [429] `ApiErrorModel` · `"apiErrorModel9"` [500] `ApiErrorModel` · `"apiErrorModel10"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Markets.GetMarketContextMarkdownRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `conditionId` | `path` | `condition_id` | `string` | yes |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### getMarketFlow

- **Signature**: `getMarketFlow(request: Markets.GetMarketFlowRequest, options?: RequestOptions): ApiPromise<ApiV1MarketFlowResponse, Markets.GetMarketFlowError>`
- **Wire**: `GET /api/v1/market/{condition_id}/flow`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1MarketFlowResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Markets.GetMarketFlowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [408] `ApiErrorModel` · `"apiErrorModel7"` [423] `ApiErrorModel` · `"apiErrorModel8"` [429] `ApiErrorModel` · `"apiErrorModel9"` [500] `ApiErrorModel` · `"apiErrorModel10"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Markets.GetMarketFlowRequest` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `conditionId` | `path` | `condition_id` | `string` | yes | — |
| `timeframe` | `query` | — | `Timeframe` | no | `Timeframe._24H` |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no | — |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Timeframe` | `timeframeSchema` | `src/models/timeframe.ts` |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1MarketFlowResponse` | `apiV1MarketFlowResponseSchema` | `src/models/api-v1-market-flow-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### getMarketHolders

- **Signature**: `getMarketHolders(request: Markets.GetMarketHoldersRequest, options?: RequestOptions): ApiPromise<ApiV1MarketHoldersResponse, Markets.GetMarketHoldersError>`
- **Wire**: `GET /api/v1/market/{condition_id}/holders`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1MarketHoldersResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Markets.GetMarketHoldersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [408] `ApiErrorModel` · `"apiErrorModel7"` [429] `ApiErrorModel` · `"apiErrorModel8"` [500] `ApiErrorModel` · `"apiErrorModel9"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Markets.GetMarketHoldersRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `conditionId` | `path` | `condition_id` | `string` | yes | — |
| `outcome` | `query` | — | `OutcomeGetMarketHolders` | no | `OutcomeGetMarketHolders.All` |
| `minGrade` | `query` | `min_grade` | `MinGradeVariantEjgovv` | no | `MinGradeVariantEjgovv.B` |
| `limit` | `query` | — | `number` | no | `20` |
| `cursor` | `query` | — | `string` | no | — |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no | — |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `OutcomeGetMarketHolders` | `outcomeGetMarketHoldersSchema` | `src/models/outcome-get-market-holders.ts` |
| `MinGradeVariantEjgovv` | `minGradeVariantEjgovvSchema` | `src/models/min-grade-variant-ejgovv.ts` |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1MarketHoldersResponse` | `apiV1MarketHoldersResponseSchema` | `src/models/api-v1-market-holders-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### getMarketIntel

- **Signature**: `getMarketIntel(request: Markets.GetMarketIntelRequest, options?: RequestOptions): ApiPromise<ApiV1MarketIntelResponse, Markets.GetMarketIntelError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /api/v1/market/{condition_id}/intel`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1MarketIntelResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Markets.GetMarketIntelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [408] `ApiErrorModel` · `"apiErrorModel7"` [423] `ApiErrorModel` · `"apiErrorModel8"` [429] `ApiErrorModel` · `"apiErrorModel9"` [500] `ApiErrorModel` · `"apiErrorModel10"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Markets.GetMarketIntelRequest` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `conditionId` | `path` | `condition_id` | `string` | yes | — |
| `timeframe` | `query` | — | `Timeframe` | no | `Timeframe._24H` |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no | — |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Timeframe` | `timeframeSchema` | `src/models/timeframe.ts` |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1MarketIntelResponse` | `apiV1MarketIntelResponseSchema` | `src/models/api-v1-market-intel-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### getMarketSnapshot

- **Signature**: `getMarketSnapshot(request: Markets.GetMarketSnapshotRequest, options?: RequestOptions): ApiPromise<ApiV1MarketSnapshotResponse, Markets.GetMarketSnapshotError>`
- **Wire**: `GET /api/v1/market/{condition_id}/snapshot`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1MarketSnapshotResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Markets.GetMarketSnapshotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [408] `ApiErrorModel` · `"apiErrorModel7"` [423] `ApiErrorModel` · `"apiErrorModel8"` [429] `ApiErrorModel` · `"apiErrorModel9"` [500] `ApiErrorModel` · `"apiErrorModel10"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Markets.GetMarketSnapshotRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `conditionId` | `path` | `condition_id` | `string` | yes |
| `expand` | `query` | `expand[]` | `Expand0XinsiderComMarketsApi[]` | no |
| `expandQuery` | `query` | `expand` | `ExpandGetMarketSnapshot[]` | no |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Expand0XinsiderComMarketsApi` | `expand0XinsiderComMarketsApiSchema` | `src/models/expand0-xinsider-com-markets-api.ts` |
| `ExpandGetMarketSnapshot` | `expandGetMarketSnapshotSchema` | `src/models/expand-get-market-snapshot.ts` |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1MarketSnapshotResponse` | `apiV1MarketSnapshotResponseSchema` | `src/models/api-v1-market-snapshot-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### listPreGameSideObservations

- **Signature**: `listPreGameSideObservations(options?: RequestOptions): ApiPromise<undefined, Markets.ListPreGameSideObservationsError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /api/v1/sports/pre-game-side-observations`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Markets.ListPreGameSideObservationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [408] `ApiErrorModel` · `"apiErrorModel6"` [423] `ApiErrorModel` · `"apiErrorModel7"` [429] `ApiErrorModel` · `"apiErrorModel8"` [500] `ApiErrorModel` · `"apiErrorModel9"` [503] `ApiErrorModel` · `"apiErrorModel10"` [410] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### listPreGameSides

- **Signature**: `listPreGameSides(options?: RequestOptions): ApiPromise<undefined, Markets.ListPreGameSidesError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /api/v1/sports/pre-game-sides`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Markets.ListPreGameSidesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [408] `ApiErrorModel` · `"apiErrorModel6"` [423] `ApiErrorModel` · `"apiErrorModel7"` [429] `ApiErrorModel` · `"apiErrorModel8"` [500] `ApiErrorModel` · `"apiErrorModel9"` [503] `ApiErrorModel` · `"apiErrorModel10"` [410] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### listSharpMoneyFlows

- **Signature**: `listSharpMoneyFlows(request?: Markets.ListSharpMoneyFlowsRequest, options?: RequestOptions): ApiPromise<ApiV1MarketsSharpMoneyFlowsResponse, Markets.ListSharpMoneyFlowsError>`
- **Wire**: `GET /api/v1/markets/sharp-money-flows`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1MarketsSharpMoneyFlowsResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Markets.ListSharpMoneyFlowsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [408] `ApiErrorModel` · `"apiErrorModel6"` [423] `ApiErrorModel` · `"apiErrorModel7"` [429] `ApiErrorModel` · `"apiErrorModel8"` [500] `ApiErrorModel` · `"apiErrorModel9"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Markets.ListSharpMoneyFlowsRequest` (9):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `timeframe` | `query` | — | `Timeframe` | no | `Timeframe._24H` |
| `limit` | `query` | — | `number` | no | `20` |
| `cursor` | `query` | — | `string` | no | — |
| `category` | `query` | — | `string` | no | — |
| `platform` | `query` | — | `PlatformAll` | no | `PlatformAll.All` |
| `minGrade` | `query` | `min_grade` | `MinGradeC` | no | `MinGradeC.B` |
| `direction` | `query` | — | `Direction` | no | — |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no | — |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Timeframe` | `timeframeSchema` | `src/models/timeframe.ts` |
| `PlatformAll` | `platformAllSchema` | `src/models/platform-all.ts` |
| `MinGradeC` | `minGradeCSchema` | `src/models/min-grade-c.ts` |
| `Direction` | `directionSchema` | `src/models/direction.ts` |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1MarketsSharpMoneyFlowsResponse` | `apiV1MarketsSharpMoneyFlowsResponseSchema` | `src/models/api-v1-markets-sharp-money-flows-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### listSmartMoneyFlows

- **Signature**: `listSmartMoneyFlows(request?: Markets.ListSmartMoneyFlowsRequest, options?: RequestOptions): ApiPromise<ApiV1MarketsSmartMoneyFlowsResponse, Markets.ListSmartMoneyFlowsError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /api/v1/markets/smart-money-flows`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1MarketsSmartMoneyFlowsResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Markets.ListSmartMoneyFlowsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [408] `ApiErrorModel` · `"apiErrorModel6"` [423] `ApiErrorModel` · `"apiErrorModel7"` [429] `ApiErrorModel` · `"apiErrorModel8"` [500] `ApiErrorModel` · `"apiErrorModel9"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Markets.ListSmartMoneyFlowsRequest` (9):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `timeframe` | `query` | — | `Timeframe` | no | `Timeframe._24H` |
| `limit` | `query` | — | `number` | no | `20` |
| `cursor` | `query` | — | `string` | no | — |
| `category` | `query` | — | `string` | no | — |
| `platform` | `query` | — | `PlatformAll` | no | `PlatformAll.All` |
| `minGrade` | `query` | `min_grade` | `MinGradeC` | no | `MinGradeC.B` |
| `direction` | `query` | — | `Direction` | no | — |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no | — |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Timeframe` | `timeframeSchema` | `src/models/timeframe.ts` |
| `PlatformAll` | `platformAllSchema` | `src/models/platform-all.ts` |
| `MinGradeC` | `minGradeCSchema` | `src/models/min-grade-c.ts` |
| `Direction` | `directionSchema` | `src/models/direction.ts` |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1MarketsSmartMoneyFlowsResponse` | `apiV1MarketsSmartMoneyFlowsResponseSchema` | `src/models/api-v1-markets-smart-money-flows-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### listSportsEdgeObservations

- **Signature**: `listSportsEdgeObservations(options?: RequestOptions): ApiPromise<undefined, Markets.ListSportsEdgeObservationsError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /api/v1/sports-edge-observations`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Markets.ListSportsEdgeObservationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [408] `ApiErrorModel` · `"apiErrorModel6"` [423] `ApiErrorModel` · `"apiErrorModel7"` [429] `ApiErrorModel` · `"apiErrorModel8"` [500] `ApiErrorModel` · `"apiErrorModel9"` [503] `ApiErrorModel` · `"apiErrorModel10"` [410] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### listSportsEdgeSignals

- **Signature**: `listSportsEdgeSignals(options?: RequestOptions): ApiPromise<undefined, Markets.ListSportsEdgeSignalsError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /api/v1/sports-edge-signals`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Markets.ListSportsEdgeSignalsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [408] `ApiErrorModel` · `"apiErrorModel6"` [423] `ApiErrorModel` · `"apiErrorModel7"` [429] `ApiErrorModel` · `"apiErrorModel8"` [500] `ApiErrorModel` · `"apiErrorModel9"` [503] `ApiErrorModel` · `"apiErrorModel10"` [410] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### searchMarkets

- **Signature**: `searchMarkets(request: Markets.SearchMarketsRequest, options?: RequestOptions): ApiPromise<ApiV1MarketsSearchResponse, Markets.SearchMarketsError>`
- **Wire**: `GET /api/v1/markets/search`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1MarketsSearchResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Markets.SearchMarketsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [408] `ApiErrorModel` · `"apiErrorModel6"` [423] `ApiErrorModel` · `"apiErrorModel7"` [429] `ApiErrorModel` · `"apiErrorModel8"` [500] `ApiErrorModel` · `"apiErrorModel9"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Markets.SearchMarketsRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `q` | `query` | — | `string` | yes | — |
| `limit` | `query` | — | `number` | no | `20` |
| `cursor` | `query` | — | `string` | no | — |
| `status` | `query` | — | `StatusActiveAll` | no | `StatusActiveAll.All` |
| `category` | `query` | — | `string` | no | — |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusActiveAll` | `statusActiveAllSchema` | `src/models/status-active-all.ts` |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1MarketsSearchResponse` | `apiV1MarketsSearchResponseSchema` | `src/models/api-v1-markets-search-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

