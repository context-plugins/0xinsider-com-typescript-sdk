<!-- Generated file — do not edit; regenerated with the SDK. -->

# Streaming — operations

Accessor: `client.streaming` · Source: `src/resources/streaming.ts` · 1 operation · Request and error types: namespace `Streaming`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xinsider-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md. Reading a stream raises the same family: `DecodeError` for data that will not decode, `ConnectionError` for a connection that fails, `TimeoutError` when the server stays silent past `eventStream.idleTimeout`.

### getStream

- **Signature**: `getStream(request?: Streaming.GetStreamRequest, options?: RequestOptions): ApiPromise<EventStream<string>, Streaming.GetStreamError>`
- **Wire**: `GET /api/v1/stream`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EventStream<string>` — `text/event-stream`, resolved at the response headers and read one `string` per step, each event's `data`: iterate it once with `for await`, or release it with `await stream.close()`. Every event's `data` is its plain text, whatever the event is named. The stream ends when the server closes it
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Streaming.GetStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [423] `ApiErrorModel` · `"apiErrorModel6"` [429] `ApiErrorModel` · `"apiErrorModel7"` [500] `ApiErrorModel` · `"apiErrorModel8"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Streaming.GetStreamRequest` (9):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `lastEventIdQuery` | `query` | `last_event_id` | `string` | no |
| `seq` | `query` | — | `string` | no |
| `event` | `query` | — | `string` | no |
| `conditionId` | `query` | `condition_id` | `string` | no |
| `minGrade` | `query` | `min_grade` | `MinGrade` | no |
| `wallet` | `query` | — | `string` | no |
| `minSize` | `query` | `min_size` | `string` | no |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |
| `lastEventId` | `header` | `Last-Event-ID` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MinGrade` | `minGradeSchema` | `src/models/min-grade.ts` |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `EventStream` | — | `src/core/event-stream.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

