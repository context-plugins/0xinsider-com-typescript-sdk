<!-- Generated file — do not edit; regenerated with the SDK. -->

# UsageApi — operations

Accessor: `client.usageApi` · Source: `src/resources/usage-api.ts` · 1 operation · Request and error types: namespace `UsageApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xinsider-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getUsage

- **Signature**: `getUsage(request?: UsageApi.GetUsageRequest, options?: RequestOptions): ApiPromise<Usage, UsageApi.GetUsageError>`
- **Wire**: `GET /api/v1/usage`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Usage`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `UsageApi.GetUsageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [401] `ApiErrorModel` · `"apiErrorModel2"` [403] `ApiErrorModel` · `"apiErrorModel3"` [423] `ApiErrorModel` · `"apiErrorModel4"` [429] `ApiErrorModel` · `"apiErrorModel5"` [500] `ApiErrorModel` · `"apiErrorModel6"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `UsageApi.GetUsageRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `Usage` | `usageSchema` | `src/models/usage.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

