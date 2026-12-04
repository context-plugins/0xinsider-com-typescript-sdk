<!-- Generated file — do not edit; regenerated with the SDK. -->

# Combos — operations

Accessor: `client.combos` · Source: `src/resources/combos.ts` · 3 operations · Request and error types: namespace `Combos`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xinsider-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getCombo

- **Signature**: `getCombo(request: Combos.GetComboRequest, options?: RequestOptions): ApiPromise<ComboResponse, Combos.GetComboError>`
- **Wire**: `GET /api/v1/combos/{condition_id}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ComboResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Combos.GetComboError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [408] `ApiErrorModel` · `"apiErrorModel6"` [423] `ApiErrorModel` · `"apiErrorModel7"` [429] `ApiErrorModel` · `"apiErrorModel8"` [500] `ApiErrorModel` · `"apiErrorModel9"` [503] `ApiErrorModel` · `"apiErrorModel10"` [404] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Combos.GetComboRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `conditionId` | `path` | `condition_id` | `string` | yes |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ComboResponse` | `comboResponseSchema` | `src/models/combo-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### getCombosSummary

- **Signature**: `getCombosSummary(request?: Combos.GetCombosSummaryRequest, options?: RequestOptions): ApiPromise<CombosSummaryResponse, Combos.GetCombosSummaryError>`
- **Wire**: `GET /api/v1/combos/summary`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CombosSummaryResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Combos.GetCombosSummaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [408] `ApiErrorModel` · `"apiErrorModel6"` [423] `ApiErrorModel` · `"apiErrorModel7"` [429] `ApiErrorModel` · `"apiErrorModel8"` [500] `ApiErrorModel` · `"apiErrorModel9"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Combos.GetCombosSummaryRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `CombosSummaryResponse` | `combosSummaryResponseSchema` | `src/models/combos-summary-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### listComboFills

- **Signature**: `listComboFills(request?: Combos.ListComboFillsRequest, options?: RequestOptions): ApiPromise<ComboFillsResponse, Combos.ListComboFillsError>`
- **Wire**: `GET /api/v1/combos/fills`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ComboFillsResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Combos.ListComboFillsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [408] `ApiErrorModel` · `"apiErrorModel6"` [423] `ApiErrorModel` · `"apiErrorModel7"` [429] `ApiErrorModel` · `"apiErrorModel8"` [500] `ApiErrorModel` · `"apiErrorModel9"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Combos.ListComboFillsRequest` (13):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `result` | `query` | — | `string` | no | — |
| `legs` | `query` | — | `string` | no | — |
| `minStake` | `query` | `min_stake` | `number` | no | `0` |
| `minMultiplier` | `query` | `min_multiplier` | `number` | no | `0` |
| `grades` | `query` | — | `string` | no | — |
| `sports` | `query` | — | `string` | no | — |
| `sort` | `query` | — | `Sort` | no | `Sort.Recent` |
| `window` | `query` | — | `Window` | no | — |
| `limit` | `query` | — | `number` | no | `50` |
| `cursor` | `query` | — | `string` | no | — |
| `offset` | `query` | — | `number` | no | `0` |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no | — |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Sort` | `sortSchema` | `src/models/sort.ts` |
| `Window` | `windowSchema` | `src/models/window.ts` |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ComboFillsResponse` | `comboFillsResponseSchema` | `src/models/combo-fills-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

