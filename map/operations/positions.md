<!-- Generated file — do not edit; regenerated with the SDK. -->

# Positions — operations

Accessor: `client.positions` · Source: `src/resources/positions.ts` · 1 operation · Request and error types: namespace `Positions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xinsider-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listPositions

- **Signature**: `listPositions(request?: Positions.ListPositionsRequest, options?: RequestOptions): ApiPromise<ApiV1PositionsResponse, Positions.ListPositionsError>`
- **Wire**: `GET /api/v1/positions`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1PositionsResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Positions.ListPositionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [408] `ApiErrorModel` · `"apiErrorModel7"` [423] `ApiErrorModel` · `"apiErrorModel8"` [429] `ApiErrorModel` · `"apiErrorModel9"` [500] `ApiErrorModel` · `"apiErrorModel10"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Positions.ListPositionsRequest` (12):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `limit` | `query` | — | `number` | no | `20` |
| `cursor` | `query` | — | `string` | no | — |
| `consistency` | `query` | — | `Consistency` | no | `Consistency.Live` |
| `minSize` | `query` | `min_size` | `number` | no | `100` |
| `category` | `query` | — | `string` | no | — |
| `conditionId` | `query` | `condition_id` | `string` | no | — |
| `wallet` | `query` | — | `string[]` | no | — |
| `walletQuery` | `query` | `wallet[]` | `string[]` | no | — |
| `minGrade` | `query` | `min_grade` | `MinGrade` | no | — |
| `side` | `query` | — | `SideListPositions` | no | — |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no | — |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Consistency` | `consistencySchema` | `src/models/consistency.ts` |
| `MinGrade` | `minGradeSchema` | `src/models/min-grade.ts` |
| `SideListPositions` | `sideListPositionsSchema` | `src/models/side-list-positions.ts` |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1PositionsResponse` | `apiV1PositionsResponseSchema` | `src/models/api-v1-positions-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

