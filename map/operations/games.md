<!-- Generated file — do not edit; regenerated with the SDK. -->

# Games — operations

Accessor: `client.games` · Source: `src/resources/games.ts` · 2 operations · Request and error types: namespace `Games`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xinsider-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getGame

- **Signature**: `getGame(request: Games.GetGameRequest, options?: RequestOptions): ApiPromise<ApiV1GamesResponseGetGame, Games.GetGameError>`
- **Wire**: `GET /api/v1/games/{event_slug}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1GamesResponseGetGame`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Games.GetGameError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [401] `ApiErrorModel` · `"apiErrorModel2"` [402] `ApiErrorModel` · `"apiErrorModel3"` [403] `ApiErrorModel` · `"apiErrorModel4"` [404] `ApiErrorModel` · `"apiErrorModel5"` [408] `ApiErrorModel` · `"apiErrorModel6"` [423] `ApiErrorModel` · `"apiErrorModel7"` [429] `ApiErrorModel` · `"apiErrorModel8"` [500] `ApiErrorModel` · `"apiErrorModel9"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Games.GetGameRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `eventSlug` | `path` | `event_slug` | `string` | yes |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1GamesResponseGetGame` | `apiV1GamesResponseGetGameSchema` | `src/models/api-v1-games-response-get-game.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### listGames

- **Signature**: `listGames(request?: Games.ListGamesRequest, options?: RequestOptions): ApiPromise<ApiV1GamesResponse, Games.ListGamesError>`
- **Wire**: `GET /api/v1/games`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1GamesResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Games.ListGamesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [408] `ApiErrorModel` · `"apiErrorModel6"` [423] `ApiErrorModel` · `"apiErrorModel7"` [429] `ApiErrorModel` · `"apiErrorModel8"` [500] `ApiErrorModel` · `"apiErrorModel9"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Games.ListGamesRequest` (9):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `sport` | `query` | — | `string` | no | — |
| `league` | `query` | — | `string` | no | — |
| `status` | `query` | — | `Status0XinsiderComGamesApi` | no | — |
| `startsAfter` | `query` | `starts_after` | `Date` (date-time) | no | — |
| `startsBefore` | `query` | `starts_before` | `Date` (date-time) | no | — |
| `limit` | `query` | — | `number` | no | `20` |
| `cursor` | `query` | — | `string` | no | — |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no | — |
| `ifNoneMatch` | `header` | `If-None-Match` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Status0XinsiderComGamesApi` | `status0XinsiderComGamesApiSchema` | `src/models/status0-xinsider-com-games-api.ts` |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1GamesResponse` | `apiV1GamesResponseSchema` | `src/models/api-v1-games-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

