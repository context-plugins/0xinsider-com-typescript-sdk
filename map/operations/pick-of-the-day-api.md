<!-- Generated file — do not edit; regenerated with the SDK. -->

# PickOfTheDayApi — operations

Accessor: `client.pickOfTheDayApi` · Source: `src/resources/pick-of-the-day-api.ts` · 4 operations · Request and error types: namespace `PickOfTheDayApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xinsider-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getPickOfTheDay

- **Signature**: `getPickOfTheDay(request?: PickOfTheDayApi.GetPickOfTheDayRequest, options?: RequestOptions): ApiPromise<ApiV1PickOfTheDayResponse, PickOfTheDayApi.GetPickOfTheDayError>`
- **Wire**: `GET /api/v1/pick-of-the-day`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1PickOfTheDayResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `PickOfTheDayApi.GetPickOfTheDayError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [401] `ApiErrorModel` · `"apiErrorModel2"` [402] `ApiErrorModel` · `"apiErrorModel3"` [403] `ApiErrorModel` · `"apiErrorModel4"` [404] `ApiErrorModel` · `"apiErrorModel5"` [408] `ApiErrorModel` · `"apiErrorModel6"` [423] `ApiErrorModel` · `"apiErrorModel7"` [429] `ApiErrorModel` · `"apiErrorModel8"` [500] `ApiErrorModel` · `"apiErrorModel9"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PickOfTheDayApi.GetPickOfTheDayRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1PickOfTheDayResponse` | `apiV1PickOfTheDayResponseSchema` | `src/models/api-v1-pick-of-the-day-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### getPickOfTheDayArchive

- **Signature**: `getPickOfTheDayArchive(request?: PickOfTheDayApi.GetPickOfTheDayArchiveRequest, options?: RequestOptions): ApiPromise<ApiV1PickOfTheDayArchiveResponse, PickOfTheDayApi.GetPickOfTheDayArchiveError>`
- **Wire**: `GET /api/v1/pick-of-the-day/archive`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1PickOfTheDayArchiveResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `PickOfTheDayApi.GetPickOfTheDayArchiveError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [401] `ApiErrorModel` · `"apiErrorModel2"` [402] `ApiErrorModel` · `"apiErrorModel3"` [403] `ApiErrorModel` · `"apiErrorModel4"` [408] `ApiErrorModel` · `"apiErrorModel5"` [423] `ApiErrorModel` · `"apiErrorModel6"` [429] `ApiErrorModel` · `"apiErrorModel7"` [500] `ApiErrorModel` · `"apiErrorModel8"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PickOfTheDayApi.GetPickOfTheDayArchiveRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1PickOfTheDayArchiveResponse` | `apiV1PickOfTheDayArchiveResponseSchema` | `src/models/api-v1-pick-of-the-day-archive-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### getPickOfTheDayLedger

- **Signature**: `getPickOfTheDayLedger(request?: PickOfTheDayApi.GetPickOfTheDayLedgerRequest, options?: RequestOptions): ApiPromise<ApiV1PickOfTheDayLedgerResponse, PickOfTheDayApi.GetPickOfTheDayLedgerError>`
- **Wire**: `GET /api/v1/pick-of-the-day/ledger`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1PickOfTheDayLedgerResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `PickOfTheDayApi.GetPickOfTheDayLedgerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [408] `ApiErrorModel` · `"apiErrorModel2"` [429] `ApiErrorModel` · `"apiErrorModel3"` [500] `ApiErrorModel` · `"apiErrorModel4"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PickOfTheDayApi.GetPickOfTheDayLedgerRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1PickOfTheDayLedgerResponse` | `apiV1PickOfTheDayLedgerResponseSchema` | `src/models/api-v1-pick-of-the-day-ledger-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### getPickOfTheDayLedgerEntry

- **Signature**: `getPickOfTheDayLedgerEntry(request: PickOfTheDayApi.GetPickOfTheDayLedgerEntryRequest, options?: RequestOptions): ApiPromise<ApiV1PickOfTheDayLedgerResponseGetPickOfTheDayLedgerEntry, PickOfTheDayApi.GetPickOfTheDayLedgerEntryError>`
- **Wire**: `GET /api/v1/pick-of-the-day/ledger/{pick_id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1PickOfTheDayLedgerResponseGetPickOfTheDayLedgerEntry`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `PickOfTheDayApi.GetPickOfTheDayLedgerEntryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [408] `ApiErrorModel` · `"apiErrorModel2"` [429] `ApiErrorModel` · `"apiErrorModel3"` [500] `ApiErrorModel` · `"apiErrorModel4"` [503] `ApiErrorModel` · `"apiErrorModel5"` [400] `ApiErrorModel` · `"apiErrorModel6"` [404] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PickOfTheDayApi.GetPickOfTheDayLedgerEntryRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `pickId` | `path` | `pick_id` | `string` | yes |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1PickOfTheDayLedgerResponseGetPickOfTheDayLedgerEntry` | `apiV1PickOfTheDayLedgerResponseGetPickOfTheDayLedgerEntrySchema` | `src/models/api-v1-pick-of-the-day-ledger-response-get-pick-of-the-day-ledger-entry.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

