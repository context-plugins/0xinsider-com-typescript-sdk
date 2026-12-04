<!-- Generated file — do not edit; regenerated with the SDK. -->

# System — operations

Accessor: `client.system` · Source: `src/resources/system.ts` · 5 operations · Request and error types: namespace `System`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xinsider-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getApiDiscovery

- **Signature**: `getApiDiscovery(request?: System.GetApiDiscoveryRequest, options?: RequestOptions): ApiPromise<ApiV1Response, System.GetApiDiscoveryError>`
- **Wire**: `GET /api/v1`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1Response`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `System.GetApiDiscoveryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [408] `ApiErrorModel` · `"apiErrorModel2"` [429] `ApiErrorModel` · `"apiErrorModel3"` [500] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `System.GetApiDiscoveryRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1Response` | `apiV1ResponseSchema` | `src/models/api-v1-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### getCoverage

- **Signature**: `getCoverage(request?: System.GetCoverageRequest, options?: RequestOptions): ApiPromise<ApiV1CoverageResponse, System.GetCoverageError>`
- **Wire**: `GET /api/v1/coverage`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1CoverageResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `System.GetCoverageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [408] `ApiErrorModel` · `"apiErrorModel2"` [429] `ApiErrorModel` · `"apiErrorModel3"` [500] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `System.GetCoverageRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1CoverageResponse` | `apiV1CoverageResponseSchema` | `src/models/api-v1-coverage-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### getHealth

- **Signature**: `getHealth(request?: System.GetHealthRequest, options?: RequestOptions): ApiPromise<ApiV1HealthResponse, System.GetHealthError>`
- **Wire**: `GET /api/v1/health`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1HealthResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `System.GetHealthError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [408] `ApiErrorModel` · `"apiErrorModel2"` [429] `ApiErrorModel` · `"apiErrorModel3"` [500] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `System.GetHealthRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1HealthResponse` | `apiV1HealthResponseSchema` | `src/models/api-v1-health-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### getPlatforms

- **Signature**: `getPlatforms(request?: System.GetPlatformsRequest, options?: RequestOptions): ApiPromise<ApiV1PlatformsResponse, System.GetPlatformsError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /api/v1/platforms`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1PlatformsResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `System.GetPlatformsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [408] `ApiErrorModel` · `"apiErrorModel2"` [429] `ApiErrorModel` · `"apiErrorModel3"` [500] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `System.GetPlatformsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1PlatformsResponse` | `apiV1PlatformsResponseSchema` | `src/models/api-v1-platforms-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### redirectApiOpenapiSpec

- **Signature**: `redirectApiOpenapiSpec(request?: System.RedirectApiOpenapiSpecRequest, options?: RequestOptions): ApiPromise<undefined, System.RedirectApiOpenapiSpecError>`
- **Wire**: `GET /api/v1/openapi.json`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `System.RedirectApiOpenapiSpecError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error307"` [307] no body · `"apiErrorModel"` [408] `ApiErrorModel` · `"apiErrorModel2"` [429] `ApiErrorModel` · `"apiErrorModel3"` [500] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `System.RedirectApiOpenapiSpecRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

