<!-- Generated file — do not edit; regenerated with the SDK. -->

# Content — operations

Accessor: `client.content` · Source: `src/resources/content.ts` · 1 operation · Request and error types: namespace `Content`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xinsider-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### searchContent

- **Signature**: `searchContent(request: Content.SearchContentRequest, options?: RequestOptions): ApiPromise<ApiV1ContentSearchResponse, Content.SearchContentError>`
- **Wire**: `GET /api/v1/content/search`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1ContentSearchResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Content.SearchContentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [408] `ApiErrorModel` · `"apiErrorModel6"` [423] `ApiErrorModel` · `"apiErrorModel7"` [429] `ApiErrorModel` · `"apiErrorModel8"` [500] `ApiErrorModel` · `"apiErrorModel9"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Content.SearchContentRequest` (3):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `q` | `query` | — | `string` | yes | — |
| `limit` | `query` | — | `number` | no | `10` |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1ContentSearchResponse` | `apiV1ContentSearchResponseSchema` | `src/models/api-v1-content-search-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

