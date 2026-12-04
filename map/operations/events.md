<!-- Generated file — do not edit; regenerated with the SDK. -->

# Events — operations

Accessor: `client.events` · Source: `src/resources/events.ts` · 1 operation · Request and error types: namespace `Events`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xinsider-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getEventReplaySince

- **Signature**: `getEventReplaySince(request?: Events.GetEventReplaySinceRequest, options?: RequestOptions): ApiPromise<ApiV1EventsFeedSinceResponse, Events.GetEventReplaySinceError>`
- **Wire**: `GET /api/v1/events/feed/since`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1EventsFeedSinceResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Events.GetEventReplaySinceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [408] `ApiErrorModel` · `"apiErrorModel6"` [423] `ApiErrorModel` · `"apiErrorModel7"` [429] `ApiErrorModel` · `"apiErrorModel8"` [500] `ApiErrorModel` · `"apiErrorModel9"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Events.GetEventReplaySinceRequest` (9):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `50` |
| `trader` | `query` | — | `string` | no | — |
| `conditionId` | `query` | `condition_id` | `string` | no | — |
| `minGrade` | `query` | `min_grade` | `MinGradeGetEventReplaySince` | no | — |
| `minSize` | `query` | `min_size` | `MinSize` | no | — |
| `expand` | `query` | `expand[]` | `ExpandGetEventReplaySince[]` | no | — |
| `expandQuery` | `query` | `expand` | `Expand[]` | no | — |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `MinGradeGetEventReplaySince` | `minGradeGetEventReplaySinceSchema` | `src/models/min-grade-get-event-replay-since.ts` |
| `MinSize` | `minSizeSchema` | `src/models/unions/min-size.ts` |
| `ExpandGetEventReplaySince` | `expandGetEventReplaySinceSchema` | `src/models/expand-get-event-replay-since.ts` |
| `Expand` | `expandSchema` | `src/models/expand.ts` |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1EventsFeedSinceResponse` | `apiV1EventsFeedSinceResponseSchema` | `src/models/api-v1-events-feed-since-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

