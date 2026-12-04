# Reference

> Source: [XinsiderCom0Client](src/client.ts)

## Account

> Source: [Account](src/resources/account.ts)

<details>
<summary><code>getAccountIdentity(request?: Account.GetAccountIdentityRequest, options?: RequestOptions): ApiPromise&lt;AccountIdentity, Account.GetAccountIdentityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns caller-owned account and credential IDs, credential validity, paid-data entitlement and approved scopes. Null scopes mean full legacy developer-key access. Valid credentials can use this control-plane diagnostic path after paid access lapses; data routes still require active paid access. OAuth grants and named integration keys need read scope. Does not return credentials, payment details or personal contact details.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.account.getAccountIdentity();
  // TODO: Handle 'response' of type AccountIdentity
} catch (err) {
  // TODO: Handle 'err' of type Account.GetAccountIdentityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.account.getAccountIdentity().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AccountIdentity
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.account.getAccountIdentity(request)`

- **OnSuccess**: <code>[AccountIdentity](src/models/account-identity.ts)</code>
- **OnError**: throws <code>[Account.GetAccountIdentityError](src/resources/account.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.account.getAccountIdentity(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AccountIdentity, Account.GetAccountIdentityError&gt;</code>, with `result.value` of type <code>[AccountIdentity](src/models/account-identity.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Combos

> Source: [Combos](src/resources/combos.ts)

<details>
<summary><code>getCombo(request: Combos.GetComboRequest, options?: RequestOptions): ApiPromise&lt;ComboResponse, Combos.GetComboError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns one Polymarket combo with its legs, conjunction result, all-time trade totals, newest 100 taker fills, lifecycle totals, and ingest coverage. Requires an active Pro or Max API key. Detail retains execution history above the listing price cap. A malformed combo ID returns 400; an unknown well-formed ID returns 404. A combo with a leg outside sports and esports returns 404 not_found with error.reason=market_out_of_scope (#27449). Null lifecycle or missing leg facts remain unknown.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.combos.getCombo({ conditionId: "some example string" });
  // TODO: Handle 'response' of type ComboResponse
} catch (err) {
  // TODO: Handle 'err' of type Combos.GetComboError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.combos.getCombo({ conditionId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ComboResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>conditionId</code> | <code>string</code> | Combo identifier: 0x followed by 62 lowercase hex characters. This differs from a binary market condition ID. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>ifNoneMatch?</code> | <code>string</code> | ETag from a prior response; a matching representation returns 304. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.combos.getCombo(request)`

- **OnSuccess**: <code>[ComboResponse](src/models/combo-response.ts)</code>
- **OnError**: throws <code>[Combos.GetComboError](src/resources/combos.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.combos.getCombo(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ComboResponse, Combos.GetComboError&gt;</code>, with `result.value` of type <code>[ComboResponse](src/models/combo-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCombosSummary(request?: Combos.GetCombosSummaryRequest, options?: RequestOptions): ApiPromise&lt;CombosSummaryResponse, Combos.GetCombosSummaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the stored count of traded combos whose YES conjunction remains pending, with its computation timestamp. Sports and esports only (#27449): a combo with a leg outside them is not counted. Requires an active Pro or Max API key. The count is refreshed by the ingest owner at most every five minutes and cached for 60 seconds. A null live value is unknown, never zero.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.combos.getCombosSummary();
  // TODO: Handle 'response' of type CombosSummaryResponse
} catch (err) {
  // TODO: Handle 'err' of type Combos.GetCombosSummaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.combos.getCombosSummary().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CombosSummaryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>ifNoneMatch?</code> | <code>string</code> | ETag from a prior response; a matching representation returns 304. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.combos.getCombosSummary(request)`

- **OnSuccess**: <code>[CombosSummaryResponse](src/models/combos-summary-response.ts)</code>
- **OnError**: throws <code>[Combos.GetCombosSummaryError](src/resources/combos.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.combos.getCombosSummary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CombosSummaryResponse, Combos.GetCombosSummaryError&gt;</code>, with `result.value` of type <code>[CombosSummaryResponse](src/models/combos-summary-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listComboFills(request?: Combos.ListComboFillsRequest, options?: RequestOptions): ApiPromise&lt;ComboFillsResponse, Combos.ListComboFillsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns live Polymarket combo taker fills with exact decimal-string economics, wallet identities, grades, legs, conjunction results, and ingest coverage. Requires an active Pro or Max API key. Listing includes executions with price at most 0.95; use combo detail for complete history. Sports and esports only (#27449): a fill is listed only when every leg of its combo is a sports or esports market; a combo with a leg on any other market never appears, and filters, page sizes and continuations apply after that exclusion. Recent ordering uses an exclusive cursor; largest and payout use offsets. Continuations are based on page fullness and may lead to an empty final page.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.combos.listComboFills();
  // TODO: Handle 'response' of type ComboFillsResponse
} catch (err) {
  // TODO: Handle 'err' of type Combos.ListComboFillsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.combos.listComboFills().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ComboFillsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>result?</code> | <code>string</code> | CSV of pending, won, or lost; all clears the filter. Unknown results appear only in unfiltered lists. |
| <code>legs?</code> | <code>string</code> | CSV of 2, 3, 4, or 5+; all clears the filter. A combo matches any named pick count. |
| <code>minStake?</code> | <code>number</code> | Minimum collateral in whole USDC.<br>**Default**: 0 |
| <code>minMultiplier?</code> | <code>number</code> | 0 disables the filter; otherwise use 2..1000000. Minimum shares per dollar at execution.<br>**Default**: 0 |
| <code>grades?</code> | <code>string</code> | CSV of S, A, B, C, D, F; all clears the filter. Ungraded wallets do not match. |
| <code>sports?</code> | <code>string</code> | CSV of nfl, ncaaf, nba, wnba, baseball, hockey, soccer, tennis, table-tennis, esports, mma, boxing, golf, cricket, f1, pickleball; all clears the filter. Matches when any leg belongs to a selected sport. |
| <code>sort?</code> | <code>[Sort](src/models/sort.ts)</code> | Recent is newest first; largest ranks collateral; payout ranks buy-fill shares and excludes sells.<br>**Default**: "recent" |
| <code>window?</code> | <code>[Window](src/models/window.ts)</code> | Defaults to all for recent and 24h for largest or payout. |
| <code>limit?</code> | <code>number</code> | Page size. Integer values outside the range are clamped to 1..200.<br>**Default**: 50 |
| <code>cursor?</code> | <code>string</code> | Exclusive block_number:log_index cursor for recent only; send the returned next_cursor unchanged. |
| <code>offset?</code> | <code>number</code> | Offset for ranked largest or payout ordering; use returned next_offset.<br>**Default**: 0 |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>ifNoneMatch?</code> | <code>string</code> | ETag from a prior response; a matching representation returns 304. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.combos.listComboFills(request)`

- **OnSuccess**: <code>[ComboFillsResponse](src/models/combo-fills-response.ts)</code>
- **OnError**: throws <code>[Combos.ListComboFillsError](src/resources/combos.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.combos.listComboFills(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ComboFillsResponse, Combos.ListComboFillsError&gt;</code>, with `result.value` of type <code>[ComboFillsResponse](src/models/combo-fills-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Content

> Source: [Content](src/resources/content.ts)

<details>
<summary><code>searchContent(request: Content.SearchContentRequest, options?: RequestOptions): ApiPromise&lt;ApiV1ContentSearchResponse, Content.SearchContentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Search 0xinsider editorial content by keyword. Returns backend-owned learn, glossary, comparison, research, and trading-strategy items with canonical URLs. Opaque ranking scores are not exposed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.content.searchContent({ q: "some example string" });
  // TODO: Handle 'response' of type ApiV1ContentSearchResponse
} catch (err) {
  // TODO: Handle 'err' of type Content.SearchContentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.content.searchContent({ q: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1ContentSearchResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>q</code> | <code>string</code> | Search query. Must be 1-256 characters before whitespace trimming and non-empty after trimming. |
| <code>limit?</code> | <code>number</code> | Maximum content items to return. Out-of-range values are clamped to 1..50.<br>**Default**: 10 |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.content.searchContent(request)`

- **OnSuccess**: <code>[ApiV1ContentSearchResponse](src/models/api-v1-content-search-response.ts)</code>
- **OnError**: throws <code>[Content.SearchContentError](src/resources/content.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.content.searchContent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1ContentSearchResponse, Content.SearchContentError&gt;</code>, with `result.value` of type <code>[ApiV1ContentSearchResponse](src/models/api-v1-content-search-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Events

> Source: [Events](src/resources/events.ts)

<details>
<summary><code>getEventReplaySince(request?: Events.GetEventReplaySinceRequest, options?: RequestOptions): ApiPromise&lt;ApiV1EventsFeedSinceResponse, Events.GetEventReplaySinceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns durable public large-trade events strictly after an opaque cursor, in commit order: events are ordered by the position at which their write became visible to every reader (whale_alerts.inserted_xid), then by whale_alerts.id, and a page never reaches past the oldest write transaction still open when it was read. A trade whose id is lower than one already delivered but whose write finished later is therefore delivered on a later request instead of being skipped (#16180). This is a separate API-key contract from the browser/session /api/events/feed stream: browser-only and private alert, following, radar, and position patch events are excluded until they have a durable public outbox. Carries large trades on sports and esports markets only (#27430).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.events.getEventReplaySince();
  // TODO: Handle 'response' of type ApiV1EventsFeedSinceResponse
} catch (err) {
  // TODO: Handle 'err' of type Events.GetEventReplaySinceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.events.getEventReplaySince().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1EventsFeedSinceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>cursor?</code> | <code>string</code> | Opaque event replay cursor returned as next_cursor by a prior response. The cursor maps to the global (whale_alerts.inserted_xid, whale_alerts.id) commit-order position, is valid across backend replicas, and is bound to the filter set the walk ran with (trader, condition_id, min_grade, min_size): presenting it under different filters answers 400 bad_request with error.reason cursor_expired, and the walk restarts without a cursor. Cursors issued before 2026-09-22 (id-only) stay accepted and are bound to no filters. Omit to fetch the latest durable public suffix. |
| <code>limit?</code> | <code>number</code> | Maximum durable public whale-trade events to return. Out-of-range values are clamped to 1..100.<br>**Default**: 50 |
| <code>trader?</code> | <code>string</code> | Only this wallet's trades: a wallet address, trd_-prefixed trader id or username resolved against the traders table. Bound to the cursor: a cursor issued under other filters answers 400 with error.reason cursor_expired. An unknown trader matches nothing and the walk still advances. |
| <code>conditionId?</code> | <code>string</code> | Only trades on this market: the raw provider condition_id or its mkt_-prefixed id. Bound to the cursor. |
| <code>minGrade?</code> | <code>[MinGradeGetEventReplaySince](src/models/min-grade-get-event-replay-since.ts)</code> | Only trades by wallets at this grade or better (S best), read from the wallet's newest ranking at request time; a wallet with no grade never passes. Bound to the cursor. |
| <code>minSize?</code> | <code>[MinSize](src/models/unions/min-size.ts)</code> | Only trades of at least this USD amount. Decimal and scientific query spellings normalize exactly to cents, rounding half away from zero; maximum 1e15 USD. Pass the dataset continuation decimal string unchanged to preserve the bound. Bound to the cursor. |
| <code>expand?</code> | <code>[ExpandGetEventReplaySince](src/models/expand-get-event-replay-since.ts)[]</code> | Backward-compatible alias for expand. Repeatable: trade. |
| <code>expandQuery?</code> | <code>[Expand](src/models/expand.ts)[]</code> | Repeatable. trade adds the public trade read to every event (the object GET /api/v1/whale-trades/{id} returns for it), from one query per page, so a page of 100 events needs no per-event detail request. Not bound to the cursor: switch it on or off mid-walk. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.events.getEventReplaySince(request)`

- **OnSuccess**: <code>[ApiV1EventsFeedSinceResponse](src/models/api-v1-events-feed-since-response.ts)</code>
- **OnError**: throws <code>[Events.GetEventReplaySinceError](src/resources/events.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.events.getEventReplaySince(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1EventsFeedSinceResponse, Events.GetEventReplaySinceError&gt;</code>, with `result.value` of type <code>[ApiV1EventsFeedSinceResponse](src/models/api-v1-events-feed-since-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Games

> Source: [Games](src/resources/games.ts)

<details>
<summary><code>getGame(request: Games.GetGameRequest, options?: RequestOptions): ApiPromise&lt;ApiV1GamesResponseGetGame, Games.GetGameError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The same game object GET /api/v1/games returns, for one event_slug, including soccer 1X2 home, draw and away market sides and draw_offered. The slug is the identity the live_sports_updated webhook pulse carries, so a receiver can read the full game straight from a pulse. A slug outside the published coverage returns 404, including a real Polymarket event in a sport this deployment does not serve; GET /api/v1/games names what is covered.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.games.getGame({ eventSlug: "some example string" });
  // TODO: Handle 'response' of type ApiV1GamesResponseGetGame
} catch (err) {
  // TODO: Handle 'err' of type Games.GetGameError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.games.getGame({ eventSlug: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1GamesResponseGetGame
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>eventSlug</code> | <code>string</code> | The game's event slug, for example nfl-buf-nyj-2026-09-22. Matched case-insensitively. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>ifNoneMatch?</code> | <code>string</code> | Conditional GET using a weak semantic ETag from an earlier response. A matching payload returns 304 with an empty body; request_id, cost and as_of are excluded from the validator, so a rebuilt but unchanged catalog still revalidates. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.games.getGame(request)`

- **OnSuccess**: <code>[ApiV1GamesResponseGetGame](src/models/api-v1-games-response-get-game.ts)</code>
- **OnError**: throws <code>[Games.GetGameError](src/resources/games.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.games.getGame(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1GamesResponseGetGame, Games.GetGameError&gt;</code>, with `result.value` of type <code>[ApiV1GamesResponseGetGame](src/models/api-v1-games-response-get-game.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listGames(request?: Games.ListGamesRequest, options?: RequestOptions): ApiPromise&lt;ApiV1GamesResponse, Games.ListGamesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

One coherent game view per row: both sides with their provider ids and live scores, the UTC kickoff, the provider's own status, the esports series format, and every linked Polymarket market with its condition id and outcome token ids. Built from the same provider-first live and upcoming projections the site's sports boards use, so a request pays no provider fan-out of its own. Ordered by kickoff, then by event_slug; games whose kickoff the provider has not published sort last. coverage names the sports and leagues this deployment serves and any scope whose source was unavailable for the read, so an empty page is never ambiguous. A sport or status outside the published vocabulary returns an empty page rather than a 400. Carries the board's existing competitor-bound provider moneyline price state by default, with an observation clock and explicit incomplete or invalid state. It does not fetch another provider endpoint. Soccer 1X2 moneylines retain independent YES legs classified as home, draw and away; draw_offered is true when a classified draw leg is included. Sharp-money splits and holder identities remain on their own gated routes.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.games.listGames();
  // TODO: Handle 'response' of type ApiV1GamesResponse
} catch (err) {
  // TODO: Handle 'err' of type Games.ListGamesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.games.listGames().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1GamesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sport?</code> | <code>string</code> | Canonical sport bucket, case-insensitive, with - and _ read as a space: table-tennis and Table Tennis are the same bucket. Omit for every covered sport. A bucket this deployment does not serve returns an empty page. |
| <code>league?</code> | <code>string</code> | League tag, case-insensitive, as coverage.leagues spells it: nfl, epl, cs2, euroleague. EuroLeague games use sport=Basketball and league=euroleague. Omit for every league inside the selected sports. |
| <code>status?</code> | <code>[Status0XinsiderComGamesApi](src/models/status0-xinsider-com-games-api.ts)</code> | Keep only games in this state. A value outside the enum returns an empty page. |
| <code>startsAfter?</code> | <code>Date</code> (date-time) | RFC 3339 instant. Keep only games whose kickoff is at or after it. Games with no published kickoff are excluded whenever either bound is set. |
| <code>startsBefore?</code> | <code>Date</code> (date-time) | RFC 3339 instant. Keep only games whose kickoff is at or before it. Must be at or after starts_after. |
| <code>limit?</code> | <code>number</code> | Page size. Out-of-range values are clamped to 1..100.<br>**Default**: 20 |
| <code>cursor?</code> | <code>string</code> | Opaque gms_v1_ cursor from next_cursor. It pins the page position (kickoff and event_slug), not a snapshot: the catalog is live, so a game added or removed between pages moves with it. A cursor this endpoint did not issue returns 400 with error.param=cursor. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>ifNoneMatch?</code> | <code>string</code> | Conditional GET using a weak semantic ETag from an earlier response. A matching payload returns 304 with an empty body; request_id, cost and as_of are excluded from the validator, so a rebuilt but unchanged catalog still revalidates. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.games.listGames(request)`

- **OnSuccess**: <code>[ApiV1GamesResponse](src/models/api-v1-games-response.ts)</code>
- **OnError**: throws <code>[Games.ListGamesError](src/resources/games.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.games.listGames(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1GamesResponse, Games.ListGamesError&gt;</code>, with `result.value` of type <code>[ApiV1GamesResponse](src/models/api-v1-games-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## InsiderRadar

> Source: [InsiderRadar](src/resources/insider-radar.ts)

<details>
<summary><code>getInsiderRadarFlag(request: InsiderRadar.GetInsiderRadarFlagRequest, options?: RequestOptions): ApiPromise&lt;ApiV1InsiderRadarResponseGetInsiderRadarFlag, InsiderRadar.GetInsiderRadarFlagError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deprecated alias of GET /api/v1/suspicious-trades/{id} (2026-09-23), kept live until its sunset on 2027-02-01 (#29351); responses carry Deprecation, Sunset and a Link rel="successor-version" to it, and from that date the path answers 410 Gone with error.code endpoint_retired. The envelope keeps object: radar_flag, so an integration that branches on it keeps working here. Returns one suspicious-trading radar flag by raw whale_alerts.id or the rf_-prefixed id emitted by list responses. A flag on a market outside sports and esports returns 404 not_found with error.reason=market_out_of_scope (#27305); stop requesting it.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.insiderRadar.getInsiderRadarFlag({ id: "some example string" });
  // TODO: Handle 'response' of type ApiV1InsiderRadarResponseGetInsiderRadarFlag
} catch (err) {
  // TODO: Handle 'err' of type InsiderRadar.GetInsiderRadarFlagError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.insiderRadar.getInsiderRadarFlag({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1InsiderRadarResponseGetInsiderRadarFlag
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Raw whale_alerts.id or rf_-prefixed radar flag id. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>ifNoneMatch?</code> | <code>string</code> | Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with an empty body. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.insiderRadar.getInsiderRadarFlag(request)`

- **OnSuccess**: <code>[ApiV1InsiderRadarResponseGetInsiderRadarFlag](src/models/api-v1-insider-radar-response-get-insider-radar-flag.ts)</code>
- **OnError**: throws <code>[InsiderRadar.GetInsiderRadarFlagError](src/resources/insider-radar.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.insiderRadar.getInsiderRadarFlag(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1InsiderRadarResponseGetInsiderRadarFlag, InsiderRadar.GetInsiderRadarFlagError&gt;</code>, with `result.value` of type <code>[ApiV1InsiderRadarResponseGetInsiderRadarFlag](src/models/api-v1-insider-radar-response-get-insider-radar-flag.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listInsiderRadar(request?: InsiderRadar.ListInsiderRadarRequest, options?: RequestOptions): ApiPromise&lt;ApiV1InsiderRadarResponse, InsiderRadar.ListInsiderRadarError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deprecated alias of GET /api/v1/suspicious-trades (2026-09-23), kept live until its sunset on 2027-02-01 (#29351); responses carry Deprecation, Sunset and a Link rel="successor-version" to it, and from that date the path answers 410 Gone with error.code endpoint_retired. Stored trades whose recorded suspicion score meets the live flag threshold. Evidence contains the scorer's stored signals. Cursor-paginated by suspicion score. mode=live (default) uses fresh cached pages; mode=stable pins pagination to one published scoring generation and returns cursor_expired when scores or filters change. Sports and esports markets only (#27305): a flag on a market outside product scope is not listed, and the detail route answers it 404 not_found with error.reason=market_out_of_scope.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.insiderRadar.listInsiderRadar();
  // TODO: Handle 'response' of type ApiV1InsiderRadarResponse
} catch (err) {
  // TODO: Handle 'err' of type InsiderRadar.ListInsiderRadarError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.insiderRadar.listInsiderRadar().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1InsiderRadarResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>limit?</code> | <code>number</code> | Maximum number of radar flags to return. Out-of-range values are clamped to 1..100.<br>**Default**: 20 |
| <code>cursor?</code> | <code>string</code> | Pagination cursor from previous response. |
| <code>minSuspicion?</code> | <code>number</code> | Minimum suspicion score (0-100). The live flag floor of 60 also applies.<br>**Default**: 0 |
| <code>severity?</code> | <code>[Severity](src/models/severity.ts)</code> | Compatible filter. flag selects live threshold crossings. watch returns no rows because no live watch policy exists. |
| <code>mode?</code> | <code>[Mode](src/models/mode.ts)</code> | Pagination mode. live (default) keeps the 120-second response cache; stable pins the walk to one published scoring generation and binds the cursor to the limit and filters.<br>**Default**: "live" |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>ifNoneMatch?</code> | <code>string</code> | Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with an empty body. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.insiderRadar.listInsiderRadar(request)`

- **OnSuccess**: <code>[ApiV1InsiderRadarResponse](src/models/api-v1-insider-radar-response.ts)</code>
- **OnError**: throws <code>[InsiderRadar.ListInsiderRadarError](src/resources/insider-radar.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.insiderRadar.listInsiderRadar(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1InsiderRadarResponse, InsiderRadar.ListInsiderRadarError&gt;</code>, with `result.value` of type <code>[ApiV1InsiderRadarResponse](src/models/api-v1-insider-radar-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LargePositions

> Source: [LargePositions](src/resources/large-positions.ts)

<details>
<summary><code>listLargePositions(request?: LargePositions.ListLargePositionsRequest, options?: RequestOptions): ApiPromise&lt;ApiV1LargePositionsResponse, LargePositions.ListLargePositionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the largest current open positions from graded traders, value-descending, with opaque cursor pagination. This is a change-detection feed, not a holder list: a row needs a current value of at least 50,000 USD and a live detection in the last 24 hours, so a wallet that holds a market without moving is not listed. For every graded holder of one market use GET /api/v1/market/{condition_id}/holders. Polymarket-only by design: the large-positions scanner filters platform = 'polymarket' (backend/crates/large-positions/src/scanner.rs), so only Polymarket rows are scanned and an unknown condition_id filter returns an empty list (never fabricated rows). Sports and esports markets only (#27305): a position on a market outside product scope is not listed; a condition_id naming one returns 404 not_found with error.reason=market_out_of_scope, and a category outside sports and esports returns 400 bad_request with param=category. The teaser cap that the internal product UI applies to anonymous viewers does not apply here: the API key already proves an active Pro subscription (wire tier `insider`), so authed API callers get full access.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.largePositions.listLargePositions();
  // TODO: Handle 'response' of type ApiV1LargePositionsResponse
} catch (err) {
  // TODO: Handle 'err' of type LargePositions.ListLargePositionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.largePositions.listLargePositions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1LargePositionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>limit?</code> | <code>number</code> | Maximum number of large positions to return. Out-of-range values are clamped to 1..100.<br>**Default**: 20 |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor from a previous response. |
| <code>minSize?</code> | <code>number</code> | Minimum position value in USD. Raises the feed's own floor of 50,000 USD; a smaller value does not lower it. |
| <code>category?</code> | <code>string</code> | One RFC 4180 CSV record of exact current provider-backed market_canonical.category values. Legacy unquoted lists such as NBA,WNBA remain valid; values containing commas, quotes, or newlines are CSV-quoted. Matching is case-insensitive. Malformed quoted input fails closed as one unknown exact category. A value outside sports and esports returns 400 bad_request with param=category (#27305), as on GET /api/v1/markets/explore. |
| <code>minGrade?</code> | <code>[MinGrade](src/models/min-grade.ts)</code> | Minimum trader grade. Matched against the trader.grade each row returns, the wallet's current grade, so every row listed shows a grade at or above this floor. |
| <code>conditionId?</code> | <code>string</code> | Scope to one market. Accepts the raw provider condition_id or the mkt_-prefixed market id (round-trips a value from a list response). Must be 0x followed by 64 hexadecimal characters after any mkt_ prefix is stripped; any other value returns 400. Polymarket-only; an unknown but well-formed id returns []. A market outside sports and esports returns 404 not_found with error.reason=market_out_of_scope (#27305). |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.largePositions.listLargePositions(request)`

- **OnSuccess**: <code>[ApiV1LargePositionsResponse](src/models/api-v1-large-positions-response.ts)</code>
- **OnError**: throws <code>[LargePositions.ListLargePositionsError](src/resources/large-positions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.largePositions.listLargePositions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1LargePositionsResponse, LargePositions.ListLargePositionsError&gt;</code>, with `result.value` of type <code>[ApiV1LargePositionsResponse](src/models/api-v1-large-positions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LargeTrades

> Source: [LargeTrades](src/resources/large-trades.ts)

<details>
<summary><code>getLargeTrade(request: LargeTrades.GetLargeTradeRequest, options?: RequestOptions): ApiPromise&lt;ApiV1LargeTradesResponseGetLargeTrade, LargeTrades.GetLargeTradeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns one large trade by raw whale_alerts.id or the wt_-prefixed id emitted by list and history responses.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.largeTrades.getLargeTrade({ id: "some example string" });
  // TODO: Handle 'response' of type ApiV1LargeTradesResponseGetLargeTrade
} catch (err) {
  // TODO: Handle 'err' of type LargeTrades.GetLargeTradeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.largeTrades.getLargeTrade({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1LargeTradesResponseGetLargeTrade
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Raw whale_alerts.id or wt_-prefixed large trade id. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>ifNoneMatch?</code> | <code>string</code> | Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with an empty body. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.largeTrades.getLargeTrade(request)`

- **OnSuccess**: <code>[ApiV1LargeTradesResponseGetLargeTrade](src/models/api-v1-large-trades-response-get-large-trade.ts)</code>
- **OnError**: throws <code>[LargeTrades.GetLargeTradeError](src/resources/large-trades.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.largeTrades.getLargeTrade(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1LargeTradesResponseGetLargeTrade, LargeTrades.GetLargeTradeError&gt;</code>, with `result.value` of type <code>[ApiV1LargeTradesResponseGetLargeTrade](src/models/api-v1-large-trades-response-get-large-trade.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getWhaleTrade(request: LargeTrades.GetWhaleTradeRequest, options?: RequestOptions): ApiPromise&lt;ApiV1WhaleTradesResponseGetWhaleTrade, LargeTrades.GetWhaleTradeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns one whale trade by raw whale_alerts.id or the wt_-prefixed id emitted by list and history responses. Deprecated alias of GET /api/v1/large-trades/{id}, kept live until its sunset on 2027-02-01 (#16304, #29351); every response carries `Deprecation: @1790132400` (RFC 9745, 2026-09-23T03:00:00Z) and a `Link` to the successor (`rel="successor-version"`) and to the versioning policy (`rel="deprecation"`). `Sunset: Mon, 01 Feb 2027 00:00:00 GMT` (RFC 8594) names that date, after which the path answers 410 Gone with error.code endpoint_retired.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.largeTrades.getWhaleTrade({ id: "some example string" });
  // TODO: Handle 'response' of type ApiV1WhaleTradesResponseGetWhaleTrade
} catch (err) {
  // TODO: Handle 'err' of type LargeTrades.GetWhaleTradeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.largeTrades.getWhaleTrade({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1WhaleTradesResponseGetWhaleTrade
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Raw whale_alerts.id or wt_-prefixed whale trade id. |
| <code>ifNoneMatch?</code> | <code>string</code> | Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with an empty body. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.largeTrades.getWhaleTrade(request)`

- **OnSuccess**: <code>[ApiV1WhaleTradesResponseGetWhaleTrade](src/models/api-v1-whale-trades-response-get-whale-trade.ts)</code>
- **OnError**: throws <code>[LargeTrades.GetWhaleTradeError](src/resources/large-trades.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.largeTrades.getWhaleTrade(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1WhaleTradesResponseGetWhaleTrade, LargeTrades.GetWhaleTradeError&gt;</code>, with `result.value` of type <code>[ApiV1WhaleTradesResponseGetWhaleTrade](src/models/api-v1-whale-trades-response-get-whale-trade.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLargeTradeCounterpartyExecutions(request: LargeTrades.ListLargeTradeCounterpartyExecutionsRequest, options?: RequestOptions): ApiPromise&lt;ApiV1LargeTradesCounterpartiesExecutionsResponse, LargeTrades.ListLargeTradeCounterpartyExecutionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a bounded execution page from the immutable snapshot emitted by large-trade detail. A stale or changed snapshot returns a cursor-expired error so clients restart from detail.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.largeTrades.listLargeTradeCounterpartyExecutions({
    id: "some example string",
    snapshotId: "some example string",
  });
  // TODO: Handle 'response' of type ApiV1LargeTradesCounterpartiesExecutionsResponse
} catch (err) {
  // TODO: Handle 'err' of type LargeTrades.ListLargeTradeCounterpartyExecutionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.largeTrades
  .listLargeTradeCounterpartyExecutions({ id: "some example string", snapshotId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1LargeTradesCounterpartiesExecutionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Large trade ID. Accepts wt_-prefixed or raw whale_alerts.id. |
| <code>snapshotId</code> | <code>string</code> | Counterparty snapshot ID from the large trade detail response. |
| <code>cursor?</code> | <code>string</code> | Opaque cursor from the previous response's next_cursor. |
| <code>limit?</code> | <code>number</code> | Maximum number of counterparty execution rows to return. Out-of-range values are clamped to 1..100.<br>**Default**: 100 |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.largeTrades.listLargeTradeCounterpartyExecutions(request)`

- **OnSuccess**: <code>[ApiV1LargeTradesCounterpartiesExecutionsResponse](src/models/api-v1-large-trades-counterparties-executions-response.ts)</code>
- **OnError**: throws <code>[LargeTrades.ListLargeTradeCounterpartyExecutionsError](src/resources/large-trades.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.largeTrades.listLargeTradeCounterpartyExecutions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1LargeTradesCounterpartiesExecutionsResponse, LargeTrades.ListLargeTradeCounterpartyExecutionsError&gt;</code>, with `result.value` of type <code>[ApiV1LargeTradesCounterpartiesExecutionsResponse](src/models/api-v1-large-trades-counterparties-executions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLargeTradeCounterpartyMakers(request: LargeTrades.ListLargeTradeCounterpartyMakersRequest, options?: RequestOptions): ApiPromise&lt;ApiV1LargeTradesCounterpartiesExecutionsMakersResponse, LargeTrades.ListLargeTradeCounterpartyMakersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a bounded maker-wallet page for one exact execution. Percentages keep the complete execution denominator across pages.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.largeTrades.listLargeTradeCounterpartyMakers({
    id: "some example string",
    executionId: "some example string",
    snapshotId: "some example string",
  });
  // TODO: Handle 'response' of type ApiV1LargeTradesCounterpartiesExecutionsMakersResponse
} catch (err) {
  // TODO: Handle 'err' of type LargeTrades.ListLargeTradeCounterpartyMakersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.largeTrades
  .listLargeTradeCounterpartyMakers({
    id: "some example string",
    executionId: "some example string",
    snapshotId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1LargeTradesCounterpartiesExecutionsMakersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Large trade ID. Accepts wt_-prefixed or raw whale_alerts.id. |
| <code>executionId</code> | <code>string</code> | Counterparty execution ID from the parent response. |
| <code>snapshotId</code> | <code>string</code> | Counterparty snapshot ID from the large trade detail response. |
| <code>cursor?</code> | <code>string</code> | Opaque cursor from the previous response's next_cursor. |
| <code>limit?</code> | <code>number</code> | Maximum number of maker rows to return. Out-of-range values are clamped to 1..100.<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.largeTrades.listLargeTradeCounterpartyMakers(request)`

- **OnSuccess**: <code>[ApiV1LargeTradesCounterpartiesExecutionsMakersResponse](src/models/api-v1-large-trades-counterparties-executions-makers-response.ts)</code>
- **OnError**: throws <code>[LargeTrades.ListLargeTradeCounterpartyMakersError](src/resources/large-trades.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.largeTrades.listLargeTradeCounterpartyMakers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1LargeTradesCounterpartiesExecutionsMakersResponse, LargeTrades.ListLargeTradeCounterpartyMakersError&gt;</code>, with `result.value` of type <code>[ApiV1LargeTradesCounterpartiesExecutionsMakersResponse](src/models/api-v1-large-trades-counterparties-executions-makers-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLargeTradeHistory(request?: LargeTrades.ListLargeTradeHistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiV1LargeTradesHistoryResponse, LargeTrades.ListLargeTradeHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns historical large trades from local whale_alerts rows, not request-time provider fetches. Filter by condition_id, trader, category, minimum grade, persisted suspicion, platform, and RFC3339 from/to windows. All filters are pushed into SQL before LIMIT, every request uses SQL-backed limit + 1 pagination, and results are ordered newest first by traded_at desc, id desc. Metadata exposes local_replay source and best_effort completeness. Returns trades on sports and esports markets only (#27430), across the whole archive: a stored trade on any other market is left out before LIMIT. POINT IN TIME: signal_score, trader.grade and the min_grade filter carry today's values on every row however old, so a backtest that selects by them selects wallets on what they did after the trade. The point-in-time fields are recorded_signal_score (from 2026-08-03T11:59Z; null before, and never backfilled, because the trader statistics it reads at insert were not kept for older rows) and trader.grade_at_trade with trader.grade_at_trade_status (from 2026-09-19T23:00Z; unknown before). CAPTURE RULES changed over the archive's life: rows before 2026-02-02 are sparse (at most a few hundred a month); from 2026-02-02 the floor was 3,000 USD (1.4% of rows through 2026-07-05 are smaller) and trades at any price were kept; from 2026-07-06 a trade is kept at 10,000 USD or more (1,000 USD in earnings markets) and only when priced below 0.97 (0.99 in earnings markets). Pass min_size=10000 for one size rule across the whole range; monthly row counts still follow the sports calendar. Until 2026-07-17 one match could be stored twice, once per wallet: from 2026-05-01 to 2026-07-17, 27.7% of rows at 10,000 USD or more share a transaction and market with another stored wallet, almost always a Yes buyer and a No buyer filled against each other. From 2026-07-18 a row is the taker's side only. Before 2026-05 the transaction hash is mostly absent, so the share cannot be measured there. From 2026-09-23 a fill must ALSO be at least 0.1% of its market's recorded traded volume, Polymarket's own share count, so a $10,000 print that lands in a market which has already traded tens of millions of shares is no longer kept; rows written before that date were not re-filtered. The response adds a top-level `data_quality` object beside `data`, grouping alert, trade, trader, ranking, market, and volume fields by their database writer. `whale_alerts.inserted_xid` is reported as unknown because it is a transaction identifier rather than a timestamp. Its stored clocks are part of the ETag; `meta` continues to hold transport cache facts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.largeTrades.listLargeTradeHistory();
  // TODO: Handle 'response' of type ApiV1LargeTradesHistoryResponse
} catch (err) {
  // TODO: Handle 'err' of type LargeTrades.ListLargeTradeHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.largeTrades.listLargeTradeHistory().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1LargeTradesHistoryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>limit?</code> | <code>number</code> | Maximum number of historical large trades to return. Out-of-range values are clamped to 1..100.<br>**Default**: 20 |
| <code>cursor?</code> | <code>string</code> | Pagination cursor from previous response's next_cursor. Prefix: wth_. URL-encode when replaying as a query parameter. |
| <code>minSize?</code> | <code>number</code> | Minimum trade size in USD. The capture floor was 3,000 USD before 2026-07-06 and 10,000 USD from then (1,000 USD in earnings markets), so 10000 gives one size rule across the whole archive. From 2026-09-23 a fill must also be at least 0.1% of its market's recorded traded volume (Polymarket's own share count); rows written before that date were not re-filtered.<br>**Default**: 5000 |
| <code>conditionId?</code> | <code>string</code> | Exact raw provider condition_id. Unknown markets return an empty list. |
| <code>trader?</code> | <code>string</code> | Trader wallet address, timestamp-suffixed wallet alias, username, or trd_-prefixed trader ID, resolved against the traders table. Unknown traders return an empty list. |
| <code>category?</code> | <code>string</code> | Filter by market category (case-insensitive). A canonical bucket name (e.g. Basketball) matches every provider member that folds into it (NBA, WNBA, NCAAB); a raw provider value also resolves to its bucket. Sports and esports only (#27430): a category outside them returns 400 bad_request with param category and names the accepted buckets. |
| <code>minGrade?</code> | <code>[MinGrade](src/models/min-grade.ts)</code> | Minimum trader grade as of today (trader.grade), not at trade time. On a historical window it selects wallets by a grade they may have earned after the trade; for a point-in-time rule filter on trader.grade_at_trade instead. A means S or A, B means S, A or B. |
| <code>suspiciousOnly?</code> | <code>boolean</code> | When true, return only rows with persisted suspicion_score >= 60. The filter is applied before SQL-backed limit + 1 pagination.<br>**Default**: false |
| <code>platform?</code> | <code>[Platform](src/models/platform.ts)</code> | Filter by whale_alerts.platform. all is equivalent to omitted. |
| <code>from?</code> | <code>Date</code> (date-time) | Inclusive RFC3339 lower bound on whale_alerts.traded_at. |
| <code>to?</code> | <code>Date</code> (date-time) | Exclusive RFC3339 upper bound on whale_alerts.traded_at. Must be after from when both are present. |
| <code>minMarketVolumeShare?</code> | <code>number</code> | Keep only trades whose market_volume_share is known and at least this. A fraction, not a percent: 0.01 is one percent of the market's traded volume. A trade whose share is unavailable is never returned by a non-zero value, because an unavailable share cannot be said to clear a floor. |
| <code>sort?</code> | <code>[Sort0XinsiderComLargeTradesApi](src/models/sort0-xinsider-com-large-trades-api.ts)</code> | Order of the returned page. recent is newest first and is the default. market_volume_share ranks by each trade's share of its market's traded volume, biggest first, with a trade whose share is unavailable last. That ranking reads from, or the last 30 days when from is omitted, for the same reason. A cursor is bound to the order it was minted in, so a continuation cannot cross from one order into the other.<br>**Default**: "recent" |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>ifNoneMatch?</code> | <code>string</code> | Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with an empty body. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.largeTrades.listLargeTradeHistory(request)`

- **OnSuccess**: <code>[ApiV1LargeTradesHistoryResponse](src/models/api-v1-large-trades-history-response.ts)</code>
- **OnError**: throws <code>[LargeTrades.ListLargeTradeHistoryError](src/resources/large-trades.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.largeTrades.listLargeTradeHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1LargeTradesHistoryResponse, LargeTrades.ListLargeTradeHistoryError&gt;</code>, with `result.value` of type <code>[ApiV1LargeTradesHistoryResponse](src/models/api-v1-large-trades-history-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLargeTrades(request?: LargeTrades.ListLargeTradesRequest, options?: RequestOptions): ApiPromise&lt;ApiV1LargeTradesResponse, LargeTrades.ListLargeTradesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns recent large trades with signal scoring and persisted suspicion facts. Filter by size, category, trader grade, or persisted suspicion. Filters are applied before pagination, and every request uses SQL-backed limit + 1 pagination so has_more and next_cursor reflect the filtered result set. Cursor-paginated, newest first. Market categories come from provider-backed market_canonical identity. Returns trades on sports and esports markets only (#27430): a trade on any other market is not listed, not counted toward has_more, and not returned by since. The response adds a top-level `data_quality` object beside `data`, grouping alert, trade, trader, ranking, market, and volume fields by their database writer. `whale_alerts.inserted_xid` is reported as unknown because it is a transaction identifier rather than a timestamp. Its stored clocks are part of the ETag; `meta` continues to hold transport cache facts. Pass since to poll for new trades: the answer holds only the trades recorded after the one you name, and with If-None-Match a poll that finds none is 304 with an empty body.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.largeTrades.listLargeTrades();
  // TODO: Handle 'response' of type ApiV1LargeTradesResponse
} catch (err) {
  // TODO: Handle 'err' of type LargeTrades.ListLargeTradesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.largeTrades.listLargeTrades().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1LargeTradesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>limit?</code> | <code>number</code> | Maximum number of recent large trades to return. Out-of-range values are clamped to 1..100.<br>**Default**: 20 |
| <code>cursor?</code> | <code>string</code> | Pagination cursor from previous response's next_cursor. |
| <code>minSize?</code> | <code>number</code> | Minimum trade size in USD.<br>**Default**: 5000 |
| <code>category?</code> | <code>string</code> | Filter by market category (case-insensitive). A canonical bucket name (e.g. Basketball) matches every provider member that folds into it (NBA, WNBA, NCAAB); a raw provider value also resolves to its bucket. Sports and esports only (#27430): a category outside them returns 400 bad_request with param category and names the accepted buckets. |
| <code>minGrade?</code> | <code>[MinGrade](src/models/min-grade.ts)</code> | Minimum trader grade. |
| <code>suspiciousOnly?</code> | <code>boolean</code> | When true, return only rows with persisted suspicion_score >= 60. The filter is applied before SQL-backed limit + 1 pagination.<br>**Default**: false |
| <code>minMarketVolumeShare?</code> | <code>number</code> | Keep only trades whose market_volume_share is known and at least this. A fraction, not a percent: 0.01 is one percent of the market's traded volume. A trade whose share is unavailable is never returned by a non-zero value, because an unavailable share cannot be said to clear a floor. |
| <code>sort?</code> | <code>[Sort0XinsiderComLargeTradesApi](src/models/sort0-xinsider-com-large-trades-api.ts)</code> | Order of the returned page. recent is newest first and is the default. market_volume_share ranks by each trade's share of its market's traded volume, biggest first, with a trade whose share is unavailable last. That ranking reads the last 30 days, because the share is computed for each request and an unbounded ranking cannot be served inside the documented latency budget. A cursor is bound to the order it was minted in, so a continuation cannot cross from one order into the other.<br>**Default**: "recent" |
| <code>since?</code> | <code>string</code> | Return only the trades recorded after this one. Pass the id of a large trade this API returned (wt_<n>, or the bare integer). The answer keeps the list shape and newest-first order, and next_cursor pages within it. After means commit order: a trade recorded late with an earlier traded_at is still returned, and a trade whose write has not committed yet is returned on a later poll, never skipped. To poll, send the id of the first trade on the first page of your last answer that had trades, with If-None-Match set to the ETag you last received; when nothing new was recorded the answer is 304 with an empty body. A late trade can come back once, so deduplicate on id. Only with sort=recent. An id that names no trade, or one more than 10000 trades behind the newest, answers 400 with error.param since; request the list without since and continue from its first trade. |
| <code>ifNoneMatch?</code> | <code>string</code> | Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with an empty body. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.largeTrades.listLargeTrades(request)`

- **OnSuccess**: <code>[ApiV1LargeTradesResponse](src/models/api-v1-large-trades-response.ts)</code>
- **OnError**: throws <code>[LargeTrades.ListLargeTradesError](src/resources/large-trades.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.largeTrades.listLargeTrades(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1LargeTradesResponse, LargeTrades.ListLargeTradesError&gt;</code>, with `result.value` of type <code>[ApiV1LargeTradesResponse](src/models/api-v1-large-trades-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listWhaleTradeCounterpartyExecutions(request: LargeTrades.ListWhaleTradeCounterpartyExecutionsRequest, options?: RequestOptions): ApiPromise&lt;ApiV1WhaleTradesCounterpartiesExecutionsResponse, LargeTrades.ListWhaleTradeCounterpartyExecutionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a bounded execution page from the immutable snapshot emitted by whale-trade detail. A stale or changed snapshot returns a cursor-expired error so clients restart from detail. Deprecated alias of GET /api/v1/large-trades/{id}/counterparties/executions, kept live until its sunset on 2027-02-01 (#16304, #29351); every response carries `Deprecation: @1790132400` (RFC 9745, 2026-09-23T03:00:00Z) and a `Link` to the successor (`rel="successor-version"`) and to the versioning policy (`rel="deprecation"`). `Sunset: Mon, 01 Feb 2027 00:00:00 GMT` (RFC 8594) names that date, after which the path answers 410 Gone with error.code endpoint_retired.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.largeTrades.listWhaleTradeCounterpartyExecutions({
    id: "some example string",
    snapshotId: "some example string",
  });
  // TODO: Handle 'response' of type ApiV1WhaleTradesCounterpartiesExecutionsResponse
} catch (err) {
  // TODO: Handle 'err' of type LargeTrades.ListWhaleTradeCounterpartyExecutionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.largeTrades
  .listWhaleTradeCounterpartyExecutions({ id: "some example string", snapshotId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1WhaleTradesCounterpartiesExecutionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Whale trade ID. Accepts wt_-prefixed or raw whale_alerts.id. |
| <code>snapshotId</code> | <code>string</code> | Counterparty snapshot ID from the whale trade detail response. |
| <code>cursor?</code> | <code>string</code> | Opaque cursor from the previous response's next_cursor. |
| <code>limit?</code> | <code>number</code> | Maximum number of counterparty execution rows to return. Out-of-range values are clamped to 1..100.<br>**Default**: 100 |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.largeTrades.listWhaleTradeCounterpartyExecutions(request)`

- **OnSuccess**: <code>[ApiV1WhaleTradesCounterpartiesExecutionsResponse](src/models/api-v1-whale-trades-counterparties-executions-response.ts)</code>
- **OnError**: throws <code>[LargeTrades.ListWhaleTradeCounterpartyExecutionsError](src/resources/large-trades.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.largeTrades.listWhaleTradeCounterpartyExecutions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1WhaleTradesCounterpartiesExecutionsResponse, LargeTrades.ListWhaleTradeCounterpartyExecutionsError&gt;</code>, with `result.value` of type <code>[ApiV1WhaleTradesCounterpartiesExecutionsResponse](src/models/api-v1-whale-trades-counterparties-executions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listWhaleTradeCounterpartyMakers(request: LargeTrades.ListWhaleTradeCounterpartyMakersRequest, options?: RequestOptions): ApiPromise&lt;ApiV1WhaleTradesCounterpartiesExecutionsMakersResponse, LargeTrades.ListWhaleTradeCounterpartyMakersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a bounded maker-wallet page for one exact execution. Percentages keep the complete execution denominator across pages. Deprecated alias of GET /api/v1/large-trades/{id}/counterparties/executions/{execution_id}/makers, kept live until its sunset on 2027-02-01 (#16304, #29351); every response carries `Deprecation: @1790132400` (RFC 9745, 2026-09-23T03:00:00Z) and a `Link` to the successor (`rel="successor-version"`) and to the versioning policy (`rel="deprecation"`). `Sunset: Mon, 01 Feb 2027 00:00:00 GMT` (RFC 8594) names that date, after which the path answers 410 Gone with error.code endpoint_retired.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.largeTrades.listWhaleTradeCounterpartyMakers({
    id: "some example string",
    executionId: "some example string",
    snapshotId: "some example string",
  });
  // TODO: Handle 'response' of type ApiV1WhaleTradesCounterpartiesExecutionsMakersResponse
} catch (err) {
  // TODO: Handle 'err' of type LargeTrades.ListWhaleTradeCounterpartyMakersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.largeTrades
  .listWhaleTradeCounterpartyMakers({
    id: "some example string",
    executionId: "some example string",
    snapshotId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1WhaleTradesCounterpartiesExecutionsMakersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Whale trade ID. Accepts wt_-prefixed or raw whale_alerts.id. |
| <code>executionId</code> | <code>string</code> | Counterparty execution ID from the parent response. |
| <code>snapshotId</code> | <code>string</code> | Counterparty snapshot ID from the whale trade detail response. |
| <code>cursor?</code> | <code>string</code> | Opaque cursor from the previous response's next_cursor. |
| <code>limit?</code> | <code>number</code> | Maximum number of maker rows to return. Out-of-range values are clamped to 1..100.<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.largeTrades.listWhaleTradeCounterpartyMakers(request)`

- **OnSuccess**: <code>[ApiV1WhaleTradesCounterpartiesExecutionsMakersResponse](src/models/api-v1-whale-trades-counterparties-executions-makers-response.ts)</code>
- **OnError**: throws <code>[LargeTrades.ListWhaleTradeCounterpartyMakersError](src/resources/large-trades.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.largeTrades.listWhaleTradeCounterpartyMakers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1WhaleTradesCounterpartiesExecutionsMakersResponse, LargeTrades.ListWhaleTradeCounterpartyMakersError&gt;</code>, with `result.value` of type <code>[ApiV1WhaleTradesCounterpartiesExecutionsMakersResponse](src/models/api-v1-whale-trades-counterparties-executions-makers-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listWhaleTradeHistory(request?: LargeTrades.ListWhaleTradeHistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiV1WhaleTradesHistoryResponse, LargeTrades.ListWhaleTradeHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns historical whale trades from local whale_alerts rows, not request-time provider fetches. Filter by condition_id, trader, category, minimum grade, persisted suspicion, platform, and RFC3339 from/to windows. All filters are pushed into SQL before LIMIT, every request uses SQL-backed limit + 1 pagination, and results are ordered newest first by traded_at desc, id desc. Metadata exposes local_replay source and best_effort completeness. Returns trades on sports and esports markets only (#27430), across the whole archive: a stored trade on any other market is left out before LIMIT. Deprecated alias of GET /api/v1/large-trades/history, kept live until its sunset on 2027-02-01 (#16304, #29351); every response carries `Deprecation: @1790132400` (RFC 9745, 2026-09-23T03:00:00Z) and a `Link` to the successor (`rel="successor-version"`) and to the versioning policy (`rel="deprecation"`). `Sunset: Mon, 01 Feb 2027 00:00:00 GMT` (RFC 8594) names that date, after which the path answers 410 Gone with error.code endpoint_retired. The response adds a top-level `data_quality` object beside `data`, grouping alert, trade, trader, ranking, market, and volume fields by their database writer. `whale_alerts.inserted_xid` is reported as unknown because it is a transaction identifier rather than a timestamp. Its stored clocks are part of the ETag; `meta` continues to hold transport cache facts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.largeTrades.listWhaleTradeHistory();
  // TODO: Handle 'response' of type ApiV1WhaleTradesHistoryResponse
} catch (err) {
  // TODO: Handle 'err' of type LargeTrades.ListWhaleTradeHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.largeTrades.listWhaleTradeHistory().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1WhaleTradesHistoryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>limit?</code> | <code>number</code> | Maximum number of historical large trades to return. Out-of-range values are clamped to 1..100.<br>**Default**: 20 |
| <code>cursor?</code> | <code>string</code> | Pagination cursor from previous response's next_cursor. Prefix: wth_. URL-encode when replaying as a query parameter. |
| <code>minSize?</code> | <code>number</code> | Minimum trade size in USD.<br>**Default**: 5000 |
| <code>conditionId?</code> | <code>string</code> | Exact raw provider condition_id. Unknown markets return an empty list. |
| <code>trader?</code> | <code>string</code> | Trader wallet address, timestamp-suffixed wallet alias, or username resolved against the traders table. Unknown traders return an empty list. |
| <code>category?</code> | <code>string</code> | Filter by market category (case-insensitive). A canonical bucket name (e.g. Basketball) matches every provider member that folds into it (NBA, WNBA, NCAAB); a raw provider value also resolves to its bucket. Sports and esports only (#27430): a category outside them returns 400 bad_request with param category and names the accepted buckets. |
| <code>minGrade?</code> | <code>[MinGrade](src/models/min-grade.ts)</code> | Minimum trader grade. |
| <code>suspiciousOnly?</code> | <code>boolean</code> | When true, return only rows with persisted suspicion_score >= 60. The filter is applied before SQL-backed limit + 1 pagination.<br>**Default**: false |
| <code>platform?</code> | <code>[Platform](src/models/platform.ts)</code> | Filter by whale_alerts.platform. all is equivalent to omitted. |
| <code>from?</code> | <code>Date</code> (date-time) | Inclusive RFC3339 lower bound on whale_alerts.traded_at. |
| <code>to?</code> | <code>Date</code> (date-time) | Exclusive RFC3339 upper bound on whale_alerts.traded_at. Must be after from when both are present. |
| <code>minMarketVolumeShare?</code> | <code>number</code> | Keep only trades whose market_volume_share is known and at least this. A fraction, not a percent: 0.01 is one percent of the market's traded volume. A trade whose share is unavailable is never returned by a non-zero value, because an unavailable share cannot be said to clear a floor. |
| <code>sort?</code> | <code>[Sort0XinsiderComLargeTradesApi](src/models/sort0-xinsider-com-large-trades-api.ts)</code> | Order of the returned page. recent is newest first and is the default. market_volume_share ranks by each trade's share of its market's traded volume, biggest first, with a trade whose share is unavailable last. That ranking reads from, or the last 30 days when from is omitted, for the same reason. A cursor is bound to the order it was minted in, so a continuation cannot cross from one order into the other.<br>**Default**: "recent" |
| <code>ifNoneMatch?</code> | <code>string</code> | Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with an empty body. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.largeTrades.listWhaleTradeHistory(request)`

- **OnSuccess**: <code>[ApiV1WhaleTradesHistoryResponse](src/models/api-v1-whale-trades-history-response.ts)</code>
- **OnError**: throws <code>[LargeTrades.ListWhaleTradeHistoryError](src/resources/large-trades.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.largeTrades.listWhaleTradeHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1WhaleTradesHistoryResponse, LargeTrades.ListWhaleTradeHistoryError&gt;</code>, with `result.value` of type <code>[ApiV1WhaleTradesHistoryResponse](src/models/api-v1-whale-trades-history-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listWhaleTrades(request?: LargeTrades.ListWhaleTradesRequest, options?: RequestOptions): ApiPromise&lt;ApiV1WhaleTradesResponse, LargeTrades.ListWhaleTradesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns recent large trades with signal scoring and persisted suspicion facts. Filter by size, category, trader grade, or persisted suspicion. Filters are applied before pagination, and every request uses SQL-backed limit + 1 pagination so has_more and next_cursor reflect the filtered result set. Cursor-paginated, newest first. Market categories come from provider-backed market_canonical identity. Returns trades on sports and esports markets only (#27430): a trade on any other market is not listed, not counted toward has_more, and not returned by since. Deprecated alias of GET /api/v1/large-trades, kept live until its sunset on 2027-02-01 (#16304, #29351); every response carries `Deprecation: @1790132400` (RFC 9745, 2026-09-23T03:00:00Z) and a `Link` to the successor (`rel="successor-version"`) and to the versioning policy (`rel="deprecation"`). `Sunset: Mon, 01 Feb 2027 00:00:00 GMT` (RFC 8594) names that date, after which the path answers 410 Gone with error.code endpoint_retired. The response adds a top-level `data_quality` object beside `data`, grouping alert, trade, trader, ranking, market, and volume fields by their database writer. `whale_alerts.inserted_xid` is reported as unknown because it is a transaction identifier rather than a timestamp. Its stored clocks are part of the ETag; `meta` continues to hold transport cache facts. Pass since to poll for new trades: the answer holds only the trades recorded after the one you name, and with If-None-Match a poll that finds none is 304 with an empty body.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.largeTrades.listWhaleTrades();
  // TODO: Handle 'response' of type ApiV1WhaleTradesResponse
} catch (err) {
  // TODO: Handle 'err' of type LargeTrades.ListWhaleTradesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.largeTrades.listWhaleTrades().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1WhaleTradesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>limit?</code> | <code>number</code> | Maximum number of recent large trades to return. Out-of-range values are clamped to 1..100.<br>**Default**: 20 |
| <code>cursor?</code> | <code>string</code> | Pagination cursor from previous response's next_cursor. |
| <code>minSize?</code> | <code>number</code> | Minimum trade size in USD.<br>**Default**: 5000 |
| <code>category?</code> | <code>string</code> | Filter by market category (case-insensitive). A canonical bucket name (e.g. Basketball) matches every provider member that folds into it (NBA, WNBA, NCAAB); a raw provider value also resolves to its bucket. Sports and esports only (#27430): a category outside them returns 400 bad_request with param category and names the accepted buckets. |
| <code>minGrade?</code> | <code>[MinGrade](src/models/min-grade.ts)</code> | Minimum trader grade as of today (trader.grade). A means S or A, B means S, A or B. |
| <code>suspiciousOnly?</code> | <code>boolean</code> | When true, return only rows with persisted suspicion_score >= 60. The filter is applied before SQL-backed limit + 1 pagination.<br>**Default**: false |
| <code>minMarketVolumeShare?</code> | <code>number</code> | Keep only trades whose market_volume_share is known and at least this. A fraction, not a percent: 0.01 is one percent of the market's traded volume. A trade whose share is unavailable is never returned by a non-zero value, because an unavailable share cannot be said to clear a floor. |
| <code>sort?</code> | <code>[Sort0XinsiderComLargeTradesApi](src/models/sort0-xinsider-com-large-trades-api.ts)</code> | Order of the returned page. recent is newest first and is the default. market_volume_share ranks by each trade's share of its market's traded volume, biggest first, with a trade whose share is unavailable last. That ranking reads the last 30 days, because the share is computed for each request and an unbounded ranking cannot be served inside the documented latency budget. A cursor is bound to the order it was minted in, so a continuation cannot cross from one order into the other.<br>**Default**: "recent" |
| <code>since?</code> | <code>string</code> | Return only the trades recorded after this one. Pass the id of a large trade this API returned (wt_<n>, or the bare integer). The answer keeps the list shape and newest-first order, and next_cursor pages within it. After means commit order: a trade recorded late with an earlier traded_at is still returned, and a trade whose write has not committed yet is returned on a later poll, never skipped. To poll, send the id of the first trade on the first page of your last answer that had trades, with If-None-Match set to the ETag you last received; when nothing new was recorded the answer is 304 with an empty body. A late trade can come back once, so deduplicate on id. Only with sort=recent. An id that names no trade, or one more than 10000 trades behind the newest, answers 400 with error.param since; request the list without since and continue from its first trade. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>ifNoneMatch?</code> | <code>string</code> | Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with an empty body. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.largeTrades.listWhaleTrades(request)`

- **OnSuccess**: <code>[ApiV1WhaleTradesResponse](src/models/api-v1-whale-trades-response.ts)</code>
- **OnError**: throws <code>[LargeTrades.ListWhaleTradesError](src/resources/large-trades.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.largeTrades.listWhaleTrades(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1WhaleTradesResponse, LargeTrades.ListWhaleTradesError&gt;</code>, with `result.value` of type <code>[ApiV1WhaleTradesResponse](src/models/api-v1-whale-trades-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Leaderboard

> Source: [Leaderboard](src/resources/leaderboard.ts)

<details>
<summary><code>listLeaderboard(request?: Leaderboard.ListLeaderboardRequest, options?: RequestOptions): ApiPromise&lt;ApiV1LeaderboardResponse, Leaderboard.ListLeaderboardError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns ranked traders (grades S/A/B) sorted by score descending. Supports cursor pagination and optional category/strategy filters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.leaderboard.listLeaderboard();
  // TODO: Handle 'response' of type ApiV1LeaderboardResponse
} catch (err) {
  // TODO: Handle 'err' of type Leaderboard.ListLeaderboardError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.leaderboard.listLeaderboard().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1LeaderboardResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>limit?</code> | <code>number</code> | Maximum number of ranked traders to return. Out-of-range values are clamped to 1..100.<br>**Default**: 20 |
| <code>cursor?</code> | <code>string</code> | Opaque lbv1_ pagination cursor from a prior response. It binds the finite score/address boundary to the committed leaderboard generation and the effective category/strategy filters; legacy, malformed, non-finite, and unsupported-version cursors are rejected. |
| <code>category?</code> | <code>string</code> | Filter by category: a sport or esports bucket. Values are matched to canonical category buckets: league values fold into their sport (NBA and NCAAB into Basketball, NFL into Football). Mapped buckets are case-insensitive; passthrough buckets (Cricket, Sports) match case-sensitively against the provider-native bucket key, so use exact casing. Sports and esports only (#27306): a category outside them returns 400 bad_request with param category and names the accepted buckets. |
| <code>strategy?</code> | <code>[Strategy](src/models/strategy.ts)</code> | Filter by observed trading style. Current styles: two_sided, category_focused, high_activity, diversified, mixed, unclassified. Current styles count the wallet's sports and esports markets only. The ten archetype keys retired on 2026-10-01 (accumulator, algo_trader, arbitrageur, directional, event_driven, market_maker, momentum, scalper, speculator, swing_trader) are still accepted and match no wallet. Style describes recorded behavior; grade measures performance. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>ifNoneMatch?</code> | <code>string</code> | Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with an empty body. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.leaderboard.listLeaderboard(request)`

- **OnSuccess**: <code>[ApiV1LeaderboardResponse](src/models/api-v1-leaderboard-response.ts)</code>
- **OnError**: throws <code>[Leaderboard.ListLeaderboardError](src/resources/leaderboard.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.leaderboard.listLeaderboard(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1LeaderboardResponse, Leaderboard.ListLeaderboardError&gt;</code>, with `result.value` of type <code>[ApiV1LeaderboardResponse](src/models/api-v1-leaderboard-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTrendingWallets(request?: Leaderboard.ListTrendingWalletsRequest, options?: RequestOptions): ApiPromise&lt;ApiV1LeaderboardTrendingResponse, Leaderboard.ListTrendingWalletsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns wallets ranked by Polymarket weekly/monthly P&L (Polymarket-only discovery), with opaque page-cursor pagination. trending_pnl_usd and the by-PNL row order come from Polymarket's canonical leaderboard (data-api.polymarket.com/v2/leaderboard?time_period=week|month&sort_by=PNL), not a locally summed realized-leaf total. Each row also carries window volume, distinct markets, grade, hot-streak tier, and daily_pnl_series: the wallet's sports and esports realized P&L on each UTC day of the window, with daily_pnl_series_status ready or pending (pending: the series is empty and never means zero). It leaves out non-sports markets, so it does not sum to trending_pnl_usd. The response comes from a retained Redis board: meta.cached is true, and meta.cache_age_s reports the original board age when known (omitted when unknown). A backend read of a board at least 120 seconds old attempts a detached refresh; after a quiet spell a product board may be up to a day old. HTTP freshness ends at 120 seconds; max-age plus stale-while-revalidate cannot exceed the remaining original retention. Unknown age grants no cache window. A true cold read returns 503 (warming, retry-after), never a fabricated ranking. Polymarket-only: the read model filters platform = 'polymarket'. Cursors are bound to the effective limit, window and ranked-board generation; a changed board or request scope returns 400 with error.reason=cursor_expired, and legacy page-only cursors must restart from page one.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.leaderboard.listTrendingWallets();
  // TODO: Handle 'response' of type ApiV1LeaderboardTrendingResponse
} catch (err) {
  // TODO: Handle 'err' of type Leaderboard.ListTrendingWalletsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.leaderboard.listTrendingWallets().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1LeaderboardTrendingResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>limit?</code> | <code>number</code> | Polymarket's weekly leaderboard caps the ranked set at 50 wallets; requests above 50 still return at most 50. Out-of-range values are clamped to 1..50.<br>**Default**: 20 |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor from a previous response, bound to its effective limit, window and ranked-board generation. A changed board or request scope returns error.reason=cursor_expired; legacy page-only cursors must restart from page one. |
| <code>window?</code> | <code>[Window0XinsiderComLeaderboardApi](src/models/window0-xinsider-com-leaderboard-api.ts)</code> | Trailing window.<br>**Default**: "7d" |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.leaderboard.listTrendingWallets(request)`

- **OnSuccess**: <code>[ApiV1LeaderboardTrendingResponse](src/models/api-v1-leaderboard-trending-response.ts)</code>
- **OnError**: throws <code>[Leaderboard.ListTrendingWalletsError](src/resources/leaderboard.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.leaderboard.listTrendingWallets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1LeaderboardTrendingResponse, Leaderboard.ListTrendingWalletsError&gt;</code>, with `result.value` of type <code>[ApiV1LeaderboardTrendingResponse](src/models/api-v1-leaderboard-trending-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Markets

> Source: [Markets](src/resources/markets.ts)

<details>
<summary><code>batchGetMarketFlow(request: Markets.BatchGetMarketFlowRequest, options?: RequestOptions): ApiPromise&lt;ApiV1MarketsFlowBatchResponse, Markets.BatchGetMarketFlowError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns each market's flow and top positions for 1-25 raw provider condition_id values. Results preserve request order, duplicate inputs return duplicate rows, and each item is charged one batch item unit before execution. Do not pass prefixed mkt_ IDs; use market.condition_id from search or explore.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.markets.batchGetMarketFlow({
    body: { conditionIds: ["0x1234567890abcdef"], timeframe: TimeframeVariantByfwzh._24H },
  });
  // TODO: Handle 'response' of type ApiV1MarketsFlowBatchResponse
} catch (err) {
  // TODO: Handle 'err' of type Markets.BatchGetMarketFlowError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.markets
  .batchGetMarketFlow({
    body: { conditionIds: ["0x1234567890abcdef"], timeframe: TimeframeVariantByfwzh._24H },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1MarketsFlowBatchResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>body</code> | <code>[ApiV1MarketsFlowBatchRequest](src/models/api-v1-markets-flow-batch-request.ts)</code> | Batch market-flow request. Supply 1-25 condition IDs and an optional shared timeframe. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.markets.batchGetMarketFlow(request)`

- **OnSuccess**: <code>[ApiV1MarketsFlowBatchResponse](src/models/api-v1-markets-flow-batch-response.ts)</code>
- **OnError**: throws <code>[Markets.BatchGetMarketFlowError](src/resources/markets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.markets.batchGetMarketFlow(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1MarketsFlowBatchResponse, Markets.BatchGetMarketFlowError&gt;</code>, with `result.value` of type <code>[ApiV1MarketsFlowBatchResponse](src/models/api-v1-markets-flow-batch-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchGetMarketIntel(request: Markets.BatchGetMarketIntelRequest, options?: RequestOptions): ApiPromise&lt;ApiV1MarketsIntelBatchResponse, Markets.BatchGetMarketIntelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deprecated since #16312: use POST /api/v1/markets/flow/batch, which returns the same items under object market_flow_batch. This path stays live until its sunset on 2027-02-01 (#29351), keeps object market_intel_batch, and answers with Deprecation, Sunset and successor Link headers; from that date it answers 410 Gone with error.code endpoint_retired. Returns each market's flow and top positions for 1-25 raw provider condition_id values. Results preserve request order, duplicate inputs return duplicate rows, and each item is charged one batch item unit before execution. Do not pass prefixed mkt_ IDs; use market.condition_id from search or explore.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.markets.batchGetMarketIntel({
    body: { conditionIds: ["0x1234567890abcdef"], timeframe: TimeframeVariantByfwzh._24H },
  });
  // TODO: Handle 'response' of type ApiV1MarketsIntelBatchResponse
} catch (err) {
  // TODO: Handle 'err' of type Markets.BatchGetMarketIntelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.markets
  .batchGetMarketIntel({
    body: { conditionIds: ["0x1234567890abcdef"], timeframe: TimeframeVariantByfwzh._24H },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1MarketsIntelBatchResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>body</code> | <code>[ApiV1MarketsIntelBatchRequest](src/models/api-v1-markets-intel-batch-request.ts)</code> | Batch market-intelligence request. Supply 1-25 condition IDs and an optional shared timeframe. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.markets.batchGetMarketIntel(request)`

- **OnSuccess**: <code>[ApiV1MarketsIntelBatchResponse](src/models/api-v1-markets-intel-batch-response.ts)</code>
- **OnError**: throws <code>[Markets.BatchGetMarketIntelError](src/resources/markets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.markets.batchGetMarketIntel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1MarketsIntelBatchResponse, Markets.BatchGetMarketIntelError&gt;</code>, with `result.value` of type <code>[ApiV1MarketsIntelBatchResponse](src/models/api-v1-markets-intel-batch-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>exploreMarkets(request?: Markets.ExploreMarketsRequest, options?: RequestOptions): ApiPromise&lt;ApiV1MarketsExploreResponse, Markets.ExploreMarketsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Browse whale-active titled markets with category, platform, status, and keyword filters. Explore is Polymarket-only: the platform parameter is accepted for backward-compatibility but every request returns Polymarket markets. Paginates visible discovery entries rather than raw market rows, returns live category/platform facets alongside grouped event clusters or standalone markets, and includes total on the first page only. Each grouped event contains at most 12 markets, retaining the selected representative within that cap. Categories come straight from provider metadata (Polymarket Gamma) and facets are flat value/label/count rows. Returns sports and esports markets only (#27411).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.markets.exploreMarkets();
  // TODO: Handle 'response' of type ApiV1MarketsExploreResponse
} catch (err) {
  // TODO: Handle 'err' of type Markets.ExploreMarketsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.markets.exploreMarkets().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1MarketsExploreResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>category?</code> | <code>string</code> | Filter by market category (case-insensitive). A canonical bucket name (e.g. Basketball) matches every provider member that folds into it (NBA, WNBA, NCAAB); a raw provider value also resolves to its bucket. Facet values are returned as the canonical bucket. Sports and esports only (#27411): a category outside them returns 400 bad_request with param category and names the accepted buckets. |
| <code>status?</code> | <code>[StatusActiveAll](src/models/status-active-all.ts)</code> | Filter by market status. A market is closed once Polymarket has closed trading or it has resolved, and active otherwise; all returns both.<br>**Default**: "all" |
| <code>platform?</code> | <code>[Platform0XinsiderComMarketsApi](src/models/platform0-xinsider-com-markets-api.ts)</code> | Filter by source platform. Explore is Polymarket-only; polymarket is the only supported value and the parameter is accepted for backward-compatibility but does not change the result set.<br>**Default**: "polymarket" |
| <code>sort?</code> | <code>[Sort0XinsiderComMarketsApi](src/models/sort0-xinsider-com-markets-api.ts)</code> | Sort order for the discovery feed. `large_trades` ranks by large-trade activity; `whales` is its deprecated spelling and selects the same order until its sunset on 2027-02-01 (#29352); from then it answers 400 bad_request.<br>**Default**: "trending" |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor from the previous response. |
| <code>limit?</code> | <code>number</code> | Page size. Out-of-range values are clamped to 1..48.<br>**Default**: 24 |
| <code>q?</code> | <code>string</code> | Keyword search against market titles. At most 64 characters before whitespace trimming. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>ifNoneMatch?</code> | <code>string</code> | Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with an empty body. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.markets.exploreMarkets(request)`

- **OnSuccess**: <code>[ApiV1MarketsExploreResponse](src/models/api-v1-markets-explore-response.ts)</code>
- **OnError**: throws <code>[Markets.ExploreMarketsError](src/resources/markets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.markets.exploreMarkets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1MarketsExploreResponse, Markets.ExploreMarketsError&gt;</code>, with `result.value` of type <code>[ApiV1MarketsExploreResponse](src/models/api-v1-markets-explore-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEdgeHunter(request?: Markets.GetEdgeHunterRequest, options?: RequestOptions): ApiPromise&lt;ApiV1EdgeHunterResponse, Markets.GetEdgeHunterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Max-only canonical Edge Hunter API with board, signals and observations views. An active Pro credential receives 403 forbidden with reason max_plan_required. Default board admission and ordering remain compatible: B grade floor, 30-row cap, 48-hour kickoff horizon, full Max projection and both current outcome quotes. Board outcomes include nullable token_id; the full signal includes nullable backed token_id, ranked_at copied from the frozen signal_created_at, and the existing aggregate category_skill evidence. Quote ts/validated_at and metadata_updated_at retain their separate meanings; none is wallet entry cost. Board quotes read verified display-price and websocket caches only, with no inline provider request or request-triggered REST refresh. Uncached outcomes remain null; retained quotes keep their original observation clock and existing retention bound. Board category, min_grade and limit are configurable; horizon clamps 1..48 and cap clamps 1..30. total counts selected admitted rows before the cap. Signals exposes full ranked records and category-skill/source evidence with default B grade floor, 12-hour horizon (clamp 1..48), page limit 20 (clamp 1..100) and cursor. Observations requires wider_holder, in_play or emerging_pile and retains full records, verified token IDs, midpoint price marks, holder/provider/directional clocks, snapshot_as_of, degraded, degradation_reasons, coverage and source-generation/category funnel evidence. Required degradation_reasons records each operational cause with canonical sport or null for generation-wide evidence, and is empty only for a healthy generation. For sports and esports reads, the first four coverage counts stay global across cohort/category/selectors; selected_observations counts matching rows before pagination and returned_observations equals data.length. An unmappable legacy category retains its zero-work empty generation with all coverage counts zero and no degradation reasons, without reading the all-sports cache. Intentional capacity_limited input, the one-page holder bound (holder_scan_complete=false, counted in coverage.incomplete_holder_markets) and board_upcoming_status=not_configured do not by themselves degrade a generation. Reconciled terminals prove accounting, not complete holder coverage. Observation horizon stays 48 hours with 12-hour in-play kickoff lookback and 30-second live snapshot ceiling. In-play additionally requires a coherent nonfuture original live-source clock no older than 30 seconds at publication and every served reuse; compute and missed-pass grace never renew that clock. Provider-confirmed live membership is observed independently of rendered scores, quotes and holder enrichment. UI refresh-marker expiry or score invalidation alone does not invalidate a separately observed provider membership. Explicit provider-source invalidation or an invalid, incomplete, future, expired or missing source remains unavailable. When one scheduled observation refresh misses its deadline, other cohorts may keep serving the last snapshot for up to 45 more seconds, with its age in meta.cache_age_s and its completion time in snapshot_as_of; a second missed refresh in a row returns 503 read_model_warming. An expired in-play source returns 503 read_model_warming even within generation grace. Funnel diagnostics describe the warmed generation/category accounting rather than the selected league/type/ID input census. admission=most_held_48h with cohort=wider_holder opts in to the most-held selection instead of the default one: per sport, up to 8 markets kicking off within 48 hours, most graded holders first, then volume, then soonest kickoff, at most 4 per event, recomputed every refresh; every row carries admitted_by most_held_48h, the response echoes admission, and funnel, coverage and degradation describe that selection.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.markets.getEdgeHunter();
  // TODO: Handle 'response' of type ApiV1EdgeHunterResponse
} catch (err) {
  // TODO: Handle 'err' of type Markets.GetEdgeHunterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.markets.getEdgeHunter().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1EdgeHunterResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>view?</code> | <code>[View](src/models/view.ts)</code> | Response mode. board preserves the full quoted board; signals exposes ranked records and category evidence; observations exposes cohort measurements and accountable funnel evidence. Defaults to board.<br>**Default**: "board" |
| <code>category?</code> | <code>string</code> | Legacy canonical bucket alias, now accepted in every view. Provider aliases canonicalize: NFL reaches Football and EPL reaches Soccer. Use leagues for a league-specific selection. An unmappable non-sport category returns an empty result and echoes category non_sport. Combines with other selection axes using AND. |
| <code>cohort?</code> | <code>[CohortGetEdgeHunter](src/models/cohort-get-edge-hunter.ts)</code> | Required for view=observations; wider_holder, in_play or emerging_pile. Rejected for board and signals. wider_holder covers pregame markets that view=signals does not list at its widest selection (horizon_hours=48, min_grade=B, no selector), so until kickoff a market is read in one view or the other. A market view=signals lists leaves wider_holder as primary_slate_candidate, and is a wider_holder candidate again in the first refresh after view=signals stops listing it; signals_as_of names the view=signals snapshot each refresh read. Each refresh evaluates at most 8 markets per sport and cohort, wider_holder by soonest kickoff (most graded holders first among equal kickoffs) and in_play by most graded holders, so a market among a sport's 8 soonest stays evaluated until its game starts. wider_holder also evaluates up to 8 more markets per sport that kick off within 24 hours, most graded holders first, so the most-held markets appear up to a day before kickoff. Each of these keeps its place in later refreshes until its game starts while its holder page still shows a card or could not be read, so a more-held market waits for a free place instead of displacing it. Each row's admitted_by names its place, most_held or soonest_kickoff. The rest count in coverage.capacity_limited_markets. Emerging pile is a wider-holder projection with sharp_pct in [0.75,0.85), complete holder scans and future kickoff, not an independent population or arrival history. |
| <code>admission?</code> | <code>[AdmissionGetEdgeHunter](src/models/admission-get-edge-hunter.ts)</code> | Opt-in admission rule for view=observations with cohort=wider_holder; rejected for every other view and cohort. most_held_48h returns the most-held selection instead of the default one: per sport, up to 8 wider_holder markets kicking off within 48 hours, most graded holders first, then most volume, then soonest kickoff, at most 4 per event. It is recomputed every refresh and keeps no place, so a more-held market displaces a less-held one; markets view=signals lists stay excluded. Every row carries admitted_by most_held_48h, including a market the default selection also evaluates, and the response echoes admission. funnel, coverage, degraded and degradation_reasons describe this selection: a wider_holder candidate it did not take counts as capacity_limited. Its markets that no default place covers are read after every default market, at most once per 10 minutes, so a row can rest on a holder page up to 15 minutes old (holder_snapshot_at). Omit for the default selection. Cursors and ETags bind it. |
| <code>minGrade?</code> | <code>[MinGradeVariantEjgovv](src/models/min-grade-variant-ejgovv.ts)</code> | Board and signals: S, A or B, default B. Requires a piled-side holder at the selected grade floor or better, without removing other holders. Rejected for observations. |
| <code>limit?</code> | <code>number</code> | Board row cap defaults to 30 and clamps integer values to 1..30; total counts selected admitted rows before the cap. Signals and observations page size defaults to 20 and clamps to 1..100.<br>**Default**: 20 |
| <code>cursor?</code> | <code>string</code> | Opaque canonical Edge Hunter cursor from next_cursor. Bound to view, every normalized selection axis, grade/horizon where applicable, source snapshot and ordering; observations also bind cohort, admission and emerging cutoff. Changed selections or replaced snapshots return cursor_expired. Rejected in board. |
| <code>horizonHours?</code> | <code>number</code> | Kickoff window for board (default 48) or signals (default 12). Integer values clamp to 1..48. Rejected for observations, whose pre-game universe is fixed at 48 hours with a 12-hour in-play kickoff lookback. |
| <code>kind?</code> | <code>[KindSports](src/models/kind-sports.ts)</code> | All views: sports excludes the Esports bucket; esports selects only Esports. Omit for both. Combines with other selections using AND. Selected reads echo normalized selection and require frozen metadata readiness. |
| <code>sports?</code> | <code>string[]</code> | Canonical sport buckets, including Esports and Table Tennis, matched case-insensitively. Unknown names and league aliases such as NFL are rejected in sports; use category for legacy bucket aliases or leagues for exact league selection. Omission covers every sport admitted by the selected view. All views. Repeat this query key or put comma-separated values inside a value. Values normalize, sort and deduplicate; at most 100 supplied values before deduplication. Values within this axis match OR; different selected axes match AND. An empty selection is invalid. Filtering precedes the board cap or advanced pagination and is bound to advanced cursors and ETags. |
| <code>leagues?</code> | <code>string[]</code> | Normalized machine/provider league identities, such as nfl, cfb, nba, epl, cs2, lol, dota2 or valorant. Known wire/tag aliases normalize; other provider keys match exact lowercase identity. This is separate from category: category=NFL selects Football, while leagues=nfl selects NFL only. Read market_context.league for authoritative values. All views. Repeat this query key or put comma-separated values inside a value. Values normalize, sort and deduplicate; at most 100 supplied values before deduplication. Values within this axis match OR; different selected axes match AND. An empty selection is invalid. Filtering precedes the board cap or advanced pagination and is bound to advanced cursors and ETags. |
| <code>marketTypes?</code> | <code>string[]</code> | Exact provider sports_market_type values. This is an open provider taxonomy, distinct from exact market IDs. Read market_context.market_type; missing selected metadata excludes the row. All views. Repeat this query key or put comma-separated values inside a value. Values normalize, sort and deduplicate; at most 100 supplied values before deduplication. Values within this axis match OR; different selected axes match AND. An empty selection is invalid. Filtering precedes the board cap or advanced pagination and is bound to advanced cursors and ETags. |
| <code>conditionIds?</code> | <code>string[]</code> | Exact market selections. Raw provider condition IDs and the existing mkt_-prefixed aliases normalize to raw IDs. Unknown well-formed IDs return an empty result. All views. Repeat this query key or put comma-separated values inside a value. Values normalize, sort and deduplicate; at most 100 supplied values before deduplication. Values within this axis match OR; different selected axes match AND. An empty selection is invalid. Filtering precedes the board cap or advanced pagination and is bound to advanced cursors and ETags. |
| <code>eventSlugs?</code> | <code>string[]</code> | Exact provider event slugs. Use event_slug returned on the row; no title or slug-prefix guessing. All views. Repeat this query key or put comma-separated values inside a value. Values normalize, sort and deduplicate; at most 100 supplied values before deduplication. Values within this axis match OR; different selected axes match AND. An empty selection is invalid. Filtering precedes the board cap or advanced pagination and is bound to advanced cursors and ETags. |
| <code>seriesSlugs?</code> | <code>string[]</code> | Exact provider series slugs. Read market_context.series_slug; a missing selected series excludes the row. All views. Repeat this query key or put comma-separated values inside a value. Values normalize, sort and deduplicate; at most 100 supplied values before deduplication. Values within this axis match OR; different selected axes match AND. An empty selection is invalid. Filtering precedes the board cap or advanced pagination and is bound to advanced cursors and ETags. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Set to strict to reject unsupported query names. By default, unknown query names are ignored and reported in X-Query-Ignored. |
| <code>ifNoneMatch?</code> | <code>string</code> | Conditional validator for view=signals or view=observations only. A semantic match returns 304 with no body. The default board does not emit ETag or return 304. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.markets.getEdgeHunter(request)`

- **OnSuccess**: <code>[ApiV1EdgeHunterResponse](src/models/unions/api-v1-edge-hunter-response.ts)</code>
- **OnError**: throws <code>[Markets.GetEdgeHunterError](src/resources/markets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.markets.getEdgeHunter(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1EdgeHunterResponse, Markets.GetEdgeHunterError&gt;</code>, with `result.value` of type <code>[ApiV1EdgeHunterResponse](src/models/unions/api-v1-edge-hunter-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMarketCandles(request: Markets.GetMarketCandlesRequest, options?: RequestOptions): ApiPromise&lt;ApiV1MarketCandlesResponse, Markets.GetMarketCandlesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provider-first bucketed OHLC price candles for a market's outcome tokens, derived from our stored copy of the Polymarket CLOB prices-history series (the same series the market-detail chart renders; covers open and resolved markets). Because the stored data is daily, a 1d bucket typically carries one point so its open/high/low/close all equal that day's close; 1w aggregates real OHLC across the observed daily closes. No intraday fidelity is fabricated. Query field names and recognized values are URL-decoded; duplicate recognized fields use the last value and unknown fields are ignored. When both bounds are present, from must be less than or equal to to; malformed or inverted bounds answer 400.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.markets.getMarketCandles({ conditionId: "some example string" });
  // TODO: Handle 'response' of type ApiV1MarketCandlesResponse
} catch (err) {
  // TODO: Handle 'err' of type Markets.GetMarketCandlesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.markets.getMarketCandles({ conditionId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1MarketCandlesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>conditionId</code> | <code>string</code> | Market condition ID. Accepts the raw provider-backed condition_id returned by /api/v1/markets/search or /api/v1/markets/explore, or the mkt_-prefixed market.id emitted by V1 responses. |
| <code>resolution?</code> | <code>[ResolutionGetMarketCandles](src/models/resolution-get-market-candles.ts)</code> | Bucketing granularity. 1d aggregates by UTC calendar day, 1w by ISO week (Monday 00:00 UTC start). Defaults to 1d.<br>**Default**: "1d" |
| <code>from?</code> | <code>number</code> | Exclusive lower bound as a URL-decoded unix timestamp in seconds; points at or before this timestamp are omitted (the underlying daily snapshot read filters bucket_start > from). If to is also present, from must be less than or equal to to. Note: for resolution=1w a surviving mid-week point can yield a weekly candle whose t (Monday 00:00 UTC) precedes from. |
| <code>to?</code> | <code>number</code> | Inclusive upper bound as a URL-decoded unix timestamp in seconds; points after this timestamp are omitted. If from is also present, from must be less than or equal to to. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>ifNoneMatch?</code> | <code>string</code> | Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with an empty body. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.markets.getMarketCandles(request)`

- **OnSuccess**: <code>[ApiV1MarketCandlesResponse](src/models/api-v1-market-candles-response.ts)</code>
- **OnError**: throws <code>[Markets.GetMarketCandlesError](src/resources/markets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.markets.getMarketCandles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1MarketCandlesResponse, Markets.GetMarketCandlesError&gt;</code>, with `result.value` of type <code>[ApiV1MarketCandlesResponse](src/models/api-v1-market-candles-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMarketContextMarkdown(request: Markets.GetMarketContextMarkdownRequest, options?: RequestOptions): ApiPromise&lt;string, Markets.GetMarketContextMarkdownError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Authenticated, self-contained Polymarket market evidence document. Renders the same typed data as the market snapshot with trust included: identity, outcome labels and tokens, cached quotes, liquidity, live sports, and per-source freshness or unavailable reasons. Provider text is encoded as indented JSON data. Accepts raw or mkt_-prefixed condition IDs. Unknown markets return 404. No ETag or conditional requests; use the snapshot JSON route for those.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.markets.getMarketContextMarkdown({ conditionId: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Markets.GetMarketContextMarkdownError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.markets
  .getMarketContextMarkdown({ conditionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>conditionId</code> | <code>string</code> | Market condition ID. Accepts the raw provider-backed condition_id returned by /api/v1/markets/search or /api/v1/markets/explore, or the mkt_-prefixed market.id emitted by V1 responses. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.markets.getMarketContextMarkdown(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Markets.GetMarketContextMarkdownError](src/resources/markets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.markets.getMarketContextMarkdown(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Markets.GetMarketContextMarkdownError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMarketFlow(request: Markets.GetMarketFlowRequest, options?: RequestOptions): ApiPromise&lt;ApiV1MarketFlowResponse, Markets.GetMarketFlowError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Canonical since #16312; GET /api/v1/market/{condition_id}/intel is its deprecated alias and serves the same body under object market_intel. One market's flow and top positions: the signed flow of every tracked large trade in the window (net_flow_usd and its YES or NO direction), the large-trade count, gross buy and sell volumes, and the top five graded trader positions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.markets.getMarketFlow({ conditionId: "some example string" });
  // TODO: Handle 'response' of type ApiV1MarketFlowResponse
} catch (err) {
  // TODO: Handle 'err' of type Markets.GetMarketFlowError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.markets.getMarketFlow({ conditionId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1MarketFlowResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>conditionId</code> | <code>string</code> | Market condition ID. Accepts the raw provider-backed condition_id returned by /api/v1/markets/search or the mkt_-prefixed market.id emitted by V1 responses. |
| <code>timeframe?</code> | <code>[Timeframe](src/models/timeframe.ts)</code> | Lookback window for whale flow aggregation.<br>**Default**: "24h" |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>ifNoneMatch?</code> | <code>string</code> | Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with an empty body. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.markets.getMarketFlow(request)`

- **OnSuccess**: <code>[ApiV1MarketFlowResponse](src/models/api-v1-market-flow-response.ts)</code>
- **OnError**: throws <code>[Markets.GetMarketFlowError](src/resources/markets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.markets.getMarketFlow(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1MarketFlowResponse, Markets.GetMarketFlowError&gt;</code>, with `result.value` of type <code>[ApiV1MarketFlowResponse](src/models/api-v1-market-flow-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMarketHolders(request: Markets.GetMarketHoldersRequest, options?: RequestOptions): ApiPromise&lt;ApiV1MarketHoldersResponse, Markets.GetMarketHoldersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The graded holder roster of one market, the list a Pick of the Day shows for its market, for any Polymarket market: every S/A/B wallet with open shares on either outcome, from a complete provider holder scan, each with its shares, Polymarket's own currentValue for the leg, its grade, its win record in the market's category, and its badges. Both outcomes are listed; a wallet holding both is listed once on its net side. Ordered by current_value_usd DESC, then shares DESC, then address. The roster is computed at most once a minute per market and shared by every caller; a page is cut from that roster, so paging is cheap and `total` is exact. An answer whose scan saw no wallet at all (`scan.wallet_count` 0), on an open market before its end date, is kept for up to an hour while no trade in that market is seen after the scan; `meta.cache_age_s` gives its age. The route never widens past the graded cohort: `scan.wallet_count` reports every wallet the walk saw, graded or not. An incomplete, unstable or failed scan is a 503 with Retry-After, never a shorter list. Cold reads are shared per account (#28752): a request for a market with no cached roster and no cached complete scan walks Polymarket, and an account may start 6 such walks a minute, in bursts of up to 400. Over that share the answer is 429 rate_limited with error.reason cold_read_limited and Retry-After, and nothing is walked; a market whose roster or scan is cached, including one another caller just read, still answers and spends no share. A complete scan in which no S, A or B wallet holds either outcome is a 200 with an empty holders list and zero totals; retrying cannot change it. The cohort is S, A and B by the wallet's current grade (`traders.latest_grade`); a C, D, F or ungraded wallet is never listed here and appears only inside `scan.wallet_count`. A count here will not match GET /api/v1/positions for the same market, and the cohort is only one of three reasons: /positions reads the `wallet_positions` mirror rather than this live provider scan, and without a `wallet` its `min_size` defaults to 100 USD, so it drops the smaller legs this route keeps. Read a difference as all three, never as a grade count. This is current state and takes no as-of parameter: the roster is at most 60 s old over a provider walk at most 180 s old (an answer with no wallet at all, at most an hour), and `scan.fetched_at` is the only timestamp on it. For a point-in-time roster, snapshot this route yourself on your own schedule; the one frozen roster the API serves is `display_holders` on GET /api/v1/pick-of-the-day, for that pick's market and backed side at publication.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.markets.getMarketHolders({ conditionId: "some example string" });
  // TODO: Handle 'response' of type ApiV1MarketHoldersResponse
} catch (err) {
  // TODO: Handle 'err' of type Markets.GetMarketHoldersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.markets.getMarketHolders({ conditionId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1MarketHoldersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>conditionId</code> | <code>string</code> | Market condition ID. Accepts the raw provider-backed condition_id returned by /api/v1/markets/search or the mkt_-prefixed market.id emitted by V1 responses. |
| <code>outcome?</code> | <code>[OutcomeGetMarketHolders](src/models/outcome-get-market-holders.ts)</code> | Keep holders netting one side. `all` (default) lists both.<br>**Default**: "all" |
| <code>minGrade?</code> | <code>[MinGradeVariantEjgovv](src/models/min-grade-variant-ejgovv.ts)</code> | Narrow within the graded cohort: `S` keeps S, `A` keeps S and A, `B` (default) keeps S, A and B. `C`, `D` and `F` are rejected with 400: the route lists the S/A/B cohort only. The cohort is the wallet's current grade (`traders.latest_grade`), so no value here reaches a C, D, F or ungraded holder; those are counted only in `scan.wallet_count`. `min_grade=D` on GET /api/v1/positions does return C and D, which is one of the three reasons the two routes' counts differ for the same market.<br>**Default**: "B" |
| <code>limit?</code> | <code>number</code> | Maximum holders per page. Out-of-range values are clamped to 1..100.<br>**Default**: 20 |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor from the previous response's next_cursor. New cursors carry an absolute next offset bound to normalized condition_id, outcome and effective min_grade, so limit can change without skipping or repeating rows on the same roster. Different market/filter bindings return 400 bad_request with param=cursor; omitted filters match all/B and mkt_-prefixed IDs match their raw condition_id. Page-only cursors from before 2026-10-02 are no longer accepted and return 400 bad_request with param=cursor; restart without a cursor. A cursor remains valid across roster refreshes, which can still repeat or skip holders as the live roster changes. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>ifNoneMatch?</code> | <code>string</code> | Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with an empty body. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.markets.getMarketHolders(request)`

- **OnSuccess**: <code>[ApiV1MarketHoldersResponse](src/models/api-v1-market-holders-response.ts)</code>
- **OnError**: throws <code>[Markets.GetMarketHoldersError](src/resources/markets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.markets.getMarketHolders(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1MarketHoldersResponse, Markets.GetMarketHoldersError&gt;</code>, with `result.value` of type <code>[ApiV1MarketHoldersResponse](src/models/api-v1-market-holders-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMarketIntel(request: Markets.GetMarketIntelRequest, options?: RequestOptions): ApiPromise&lt;ApiV1MarketIntelResponse, Markets.GetMarketIntelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deprecated since #16312: use GET /api/v1/market/{condition_id}/flow, which serves the same body under object market_flow. This path stays live until its sunset on 2027-02-01 (#29351), keeps object market_intel, and answers with Deprecation, Sunset and successor Link headers; from that date it answers 410 Gone with error.code endpoint_retired. One market's flow and top positions: the signed flow of every tracked large trade in the window (net_flow_usd and its YES or NO direction), the large-trade count, gross buy and sell volumes, and the top five graded trader positions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.markets.getMarketIntel({ conditionId: "some example string" });
  // TODO: Handle 'response' of type ApiV1MarketIntelResponse
} catch (err) {
  // TODO: Handle 'err' of type Markets.GetMarketIntelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.markets.getMarketIntel({ conditionId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1MarketIntelResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>conditionId</code> | <code>string</code> | Market condition ID. Accepts the raw provider-backed condition_id returned by /api/v1/markets/search or the mkt_-prefixed market.id emitted by V1 responses. |
| <code>timeframe?</code> | <code>[Timeframe](src/models/timeframe.ts)</code> | Lookback window for whale flow aggregation.<br>**Default**: "24h" |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>ifNoneMatch?</code> | <code>string</code> | Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with an empty body. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.markets.getMarketIntel(request)`

- **OnSuccess**: <code>[ApiV1MarketIntelResponse](src/models/api-v1-market-intel-response.ts)</code>
- **OnError**: throws <code>[Markets.GetMarketIntelError](src/resources/markets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.markets.getMarketIntel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1MarketIntelResponse, Markets.GetMarketIntelError&gt;</code>, with `result.value` of type <code>[ApiV1MarketIntelResponse](src/models/api-v1-market-intel-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMarketSnapshot(request: Markets.GetMarketSnapshotRequest, options?: RequestOptions): ApiPromise&lt;ApiV1MarketSnapshotResponse, Markets.GetMarketSnapshotError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provider-first market card snapshot with canonical identity, outcome labels, cached top-of-book when available, liquidity, live sports context, and explicit freshness/unavailable states.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.markets.getMarketSnapshot({ conditionId: "some example string" });
  // TODO: Handle 'response' of type ApiV1MarketSnapshotResponse
} catch (err) {
  // TODO: Handle 'err' of type Markets.GetMarketSnapshotError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.markets.getMarketSnapshot({ conditionId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1MarketSnapshotResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>conditionId</code> | <code>string</code> | Market condition ID. Accepts the raw provider-backed condition_id returned by /api/v1/markets/search or /api/v1/markets/explore, or the mkt_-prefixed market.id emitted by V1 responses. |
| <code>expand?</code> | <code>[Expand0XinsiderComMarketsApi](src/models/expand0-xinsider-com-markets-api.ts)[]</code> | Backward-compatible alias for expand. Repeatable: trust. |
| <code>expandQuery?</code> | <code>[ExpandGetMarketSnapshot](src/models/expand-get-market-snapshot.ts)[]</code> | Include trust metadata for current_price and spread_bps. Repeatable: trust. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>ifNoneMatch?</code> | <code>string</code> | Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with an empty body. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.markets.getMarketSnapshot(request)`

- **OnSuccess**: <code>[ApiV1MarketSnapshotResponse](src/models/api-v1-market-snapshot-response.ts)</code>
- **OnError**: throws <code>[Markets.GetMarketSnapshotError](src/resources/markets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.markets.getMarketSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1MarketSnapshotResponse, Markets.GetMarketSnapshotError&gt;</code>, with `result.value` of type <code>[ApiV1MarketSnapshotResponse](src/models/api-v1-market-snapshot-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPreGameSideObservations(options?: RequestOptions): ApiPromise&lt;undefined, Markets.ListPreGameSideObservationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retired permanently. Authenticated requests return 410 endpoint_retired and no sports data. Use GET /api/v1/edge-hunter?view=observations with Max to retain the full records and advanced query capabilities. Restart pagination at page one; retired route cursors cannot be reused.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.markets.listPreGameSideObservations();
} catch (err) {
  // TODO: Handle 'err' of type Markets.ListPreGameSideObservationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.markets.listPreGameSideObservations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.markets.listPreGameSideObservations()`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Markets.ListPreGameSideObservationsError](src/resources/markets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.markets.listPreGameSideObservations().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Markets.ListPreGameSideObservationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPreGameSides(options?: RequestOptions): ApiPromise&lt;undefined, Markets.ListPreGameSidesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retired permanently. Authenticated requests return 410 endpoint_retired and no sports data. Use GET /api/v1/edge-hunter?view=signals with Max to retain the full records and advanced query capabilities. Restart pagination at page one; retired route cursors cannot be reused.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.markets.listPreGameSides();
} catch (err) {
  // TODO: Handle 'err' of type Markets.ListPreGameSidesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.markets.listPreGameSides().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.markets.listPreGameSides()`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Markets.ListPreGameSidesError](src/resources/markets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.markets.listPreGameSides().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Markets.ListPreGameSidesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSharpMoneyFlows(request?: Markets.ListSharpMoneyFlowsRequest, options?: RequestOptions): ApiPromise&lt;ApiV1MarketsSharpMoneyFlowsResponse, Markets.ListSharpMoneyFlowsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Canonical path for ranked sharp-money flows; /api/v1/markets/smart-money-flows remains live as a deprecated byte-identical alias of it. Ranks sports and esports markets (#27306) by absolute net S/A/B-grade whale flow over a requested timeframe. Use this discovery endpoint to answer where sharp money is flowing before drilling into a specific market with /api/v1/market/{condition_id}/flow. Pagination is anchored by an opaque cursor carrying the first-page as_of timestamp, normalized effective filters, ranking revision and aggregate collection revision; a changed filter or collection returns `cursor_expired` so callers request the first page again.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.markets.listSharpMoneyFlows();
  // TODO: Handle 'response' of type ApiV1MarketsSharpMoneyFlowsResponse
} catch (err) {
  // TODO: Handle 'err' of type Markets.ListSharpMoneyFlowsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.markets.listSharpMoneyFlows().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1MarketsSharpMoneyFlowsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>timeframe?</code> | <code>[Timeframe](src/models/timeframe.ts)</code> | Lookback window for grade-filtered whale flow aggregation.<br>**Default**: "24h" |
| <code>limit?</code> | <code>number</code> | Page size. Out-of-range values are clamped to 1..100.<br>**Default**: 20 |
| <code>cursor?</code> | <code>string</code> | Opaque cursor from previous response's next_cursor. Encodes the first-page as_of timestamp, normalized effective filters, ranking and aggregate collection revisions, plus the last row's absolute net flow and condition_id. A changed filter or collection returns cursor_expired; request the first page again. |
| <code>category?</code> | <code>string</code> | Filter by market category (case-insensitive). A canonical bucket name (e.g. Basketball) matches every provider member that folds into it (NBA, WNBA, NCAAB); a raw provider value also resolves to its bucket. Sports and esports only (#27306): a category outside them returns 400 bad_request with param category and names the accepted buckets. |
| <code>platform?</code> | <code>[PlatformAll](src/models/platform-all.ts)</code> | Filter by source platform. all is a request-side no-op.<br>**Default**: "all" |
| <code>minGrade?</code> | <code>[MinGradeC](src/models/min-grade-c.ts)</code> | Minimum latest trader grade included in the flow. Default B means S/A/B only; unranked traders are excluded.<br>**Default**: "B" |
| <code>direction?</code> | <code>[Direction](src/models/direction.ts)</code> | Optional post-aggregate flow direction filter. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>ifNoneMatch?</code> | <code>string</code> | Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with an empty body. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.markets.listSharpMoneyFlows(request)`

- **OnSuccess**: <code>[ApiV1MarketsSharpMoneyFlowsResponse](src/models/api-v1-markets-sharp-money-flows-response.ts)</code>
- **OnError**: throws <code>[Markets.ListSharpMoneyFlowsError](src/resources/markets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.markets.listSharpMoneyFlows(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1MarketsSharpMoneyFlowsResponse, Markets.ListSharpMoneyFlowsError&gt;</code>, with `result.value` of type <code>[ApiV1MarketsSharpMoneyFlowsResponse](src/models/api-v1-markets-sharp-money-flows-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSmartMoneyFlows(request?: Markets.ListSmartMoneyFlowsRequest, options?: RequestOptions): ApiPromise&lt;ApiV1MarketsSmartMoneyFlowsResponse, Markets.ListSmartMoneyFlowsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Ranks sports and esports markets (#27306) by absolute net S/A/B-grade whale flow over a requested timeframe. Use this discovery endpoint to answer where sharp money is flowing before drilling into a specific market with /api/v1/market/{condition_id}/flow. Pagination is anchored by an opaque cursor carrying the first-page as_of timestamp, normalized effective filters, ranking revision and aggregate collection revision; a changed filter or collection returns `cursor_expired` so callers request the first page again. Deprecated alias of GET /api/v1/markets/sharp-money-flows, kept live until its sunset on 2027-02-01 (#29351); every response carries `Deprecation: @1783276950` (RFC 9745, 2026-07-05T18:42:30Z) and a `Link` to the successor (`rel="successor-version"`) and to the versioning policy (`rel="deprecation"`). `Sunset: Mon, 01 Feb 2027 00:00:00 GMT` (RFC 8594) names that date, after which the path answers 410 Gone with error.code endpoint_retired.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.markets.listSmartMoneyFlows();
  // TODO: Handle 'response' of type ApiV1MarketsSmartMoneyFlowsResponse
} catch (err) {
  // TODO: Handle 'err' of type Markets.ListSmartMoneyFlowsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.markets.listSmartMoneyFlows().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1MarketsSmartMoneyFlowsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>timeframe?</code> | <code>[Timeframe](src/models/timeframe.ts)</code> | Lookback window for grade-filtered whale flow aggregation.<br>**Default**: "24h" |
| <code>limit?</code> | <code>number</code> | Page size. Out-of-range values are clamped to 1..100.<br>**Default**: 20 |
| <code>cursor?</code> | <code>string</code> | Opaque cursor from previous response's next_cursor. Encodes the first-page as_of timestamp, normalized effective filters, ranking and aggregate collection revisions, plus the last row's absolute net flow and condition_id. A changed filter or collection returns cursor_expired; request the first page again. |
| <code>category?</code> | <code>string</code> | Filter by market category (case-insensitive). A canonical bucket name (e.g. Basketball) matches every provider member that folds into it (NBA, WNBA, NCAAB); a raw provider value also resolves to its bucket. Sports and esports only (#27306): a category outside them returns 400 bad_request with param category and names the accepted buckets. |
| <code>platform?</code> | <code>[PlatformAll](src/models/platform-all.ts)</code> | Filter by source platform. all is a request-side no-op.<br>**Default**: "all" |
| <code>minGrade?</code> | <code>[MinGradeC](src/models/min-grade-c.ts)</code> | Minimum latest trader grade included in the flow. Default B means S/A/B only; unranked traders are excluded.<br>**Default**: "B" |
| <code>direction?</code> | <code>[Direction](src/models/direction.ts)</code> | Optional post-aggregate flow direction filter. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>ifNoneMatch?</code> | <code>string</code> | Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with an empty body. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.markets.listSmartMoneyFlows(request)`

- **OnSuccess**: <code>[ApiV1MarketsSmartMoneyFlowsResponse](src/models/api-v1-markets-smart-money-flows-response.ts)</code>
- **OnError**: throws <code>[Markets.ListSmartMoneyFlowsError](src/resources/markets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.markets.listSmartMoneyFlows(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1MarketsSmartMoneyFlowsResponse, Markets.ListSmartMoneyFlowsError&gt;</code>, with `result.value` of type <code>[ApiV1MarketsSmartMoneyFlowsResponse](src/models/api-v1-markets-smart-money-flows-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSportsEdgeObservations(options?: RequestOptions): ApiPromise&lt;undefined, Markets.ListSportsEdgeObservationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retired permanently. Authenticated requests return 410 endpoint_retired and no sports data. Use GET /api/v1/edge-hunter?view=observations with Max to retain the full records and advanced query capabilities. Restart pagination at page one; retired route cursors cannot be reused.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.markets.listSportsEdgeObservations();
} catch (err) {
  // TODO: Handle 'err' of type Markets.ListSportsEdgeObservationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.markets.listSportsEdgeObservations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.markets.listSportsEdgeObservations()`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Markets.ListSportsEdgeObservationsError](src/resources/markets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.markets.listSportsEdgeObservations().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Markets.ListSportsEdgeObservationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSportsEdgeSignals(options?: RequestOptions): ApiPromise&lt;undefined, Markets.ListSportsEdgeSignalsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retired permanently. Authenticated requests return 410 endpoint_retired and no sports data. Use GET /api/v1/edge-hunter?view=signals with Max to retain the full records and advanced query capabilities. Restart pagination at page one; retired route cursors cannot be reused.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.markets.listSportsEdgeSignals();
} catch (err) {
  // TODO: Handle 'err' of type Markets.ListSportsEdgeSignalsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.markets.listSportsEdgeSignals().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.markets.listSportsEdgeSignals()`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Markets.ListSportsEdgeSignalsError](src/resources/markets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.markets.listSportsEdgeSignals().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Markets.ListSportsEdgeSignalsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchMarkets(request: Markets.SearchMarketsRequest, options?: RequestOptions): ApiPromise&lt;ApiV1MarketsSearchResponse, Markets.SearchMarketsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Search prediction markets by keyword. Returns representative market matches with status, category, and platform metadata. Cursor pagination advances over grouped market results rather than raw sub-market rows. Returns sports and esports markets only (#27411).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.markets.searchMarkets({ q: "some example string" });
  // TODO: Handle 'response' of type ApiV1MarketsSearchResponse
} catch (err) {
  // TODO: Handle 'err' of type Markets.SearchMarketsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.markets.searchMarkets({ q: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1MarketsSearchResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>q</code> | <code>string</code> | Search query. Must be 1-512 characters before whitespace trimming and non-empty after trimming. |
| <code>limit?</code> | <code>number</code> | Maximum number of matching markets to return. Out-of-range values are clamped to 1..100.<br>**Default**: 20 |
| <code>cursor?</code> | <code>string</code> | Pagination cursor from previous response's next_cursor. |
| <code>status?</code> | <code>[StatusActiveAll](src/models/status-active-all.ts)</code> | Filter by market status. A market is closed once Polymarket has closed trading or it has resolved, and active otherwise; all returns both.<br>**Default**: "all" |
| <code>category?</code> | <code>string</code> | Filter by category. Sports and esports only (#27411): a category outside them returns 400 bad_request with param category and names the accepted buckets. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.markets.searchMarkets(request)`

- **OnSuccess**: <code>[ApiV1MarketsSearchResponse](src/models/api-v1-markets-search-response.ts)</code>
- **OnError**: throws <code>[Markets.SearchMarketsError](src/resources/markets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.markets.searchMarkets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1MarketsSearchResponse, Markets.SearchMarketsError&gt;</code>, with `result.value` of type <code>[ApiV1MarketsSearchResponse](src/models/api-v1-markets-search-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Mcp

> Source: [Mcp](src/resources/mcp.ts)

<details>
<summary><code>createMcpJsonRpcResponse(request: Mcp.CreateMcpJsonRpcResponseRequest, options?: RequestOptions): ApiPromise&lt;ApiV1McpResponse, Mcp.CreateMcpJsonRpcResponseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Model Context Protocol (MCP) Streamable HTTP transport. Accepts one JSON-RPC 2.0 request or notification. ID-bearing initialize, ping, tools/list, and tools/call requests receive one same-ID JSON-RPC response. ID-less ping, notifications/initialized, and notifications/cancelled receive HTTP 202 with no body; other ID-less methods and unsolicited response messages receive HTTP 400 with no body. Unknown cancellation IDs are ignored; cancellation does not stop running tool work. Only tools/call is counted against the per-minute request budget, the monthly quota and pay-as-you-go usage; every other message, with or without a key, spends none of them and reports the per-IP budget in RateLimit-* (since 2026-10-18). Remote MCP exposes 55 read-only tools for public V1 read operations: get_leaderboard, get_trader, batch_get_traders, get_large_trades, get_large_trade, get_large_trades_history, get_whale_trades, get_whale_trade, get_whale_trades_history, get_edge_hunter, list_games, get_game, get_market_flow, batch_get_market_flow, get_market_intel, batch_get_market_intel, get_sharp_money_flows, get_smart_money_flows, get_market_snapshot, get_suspicious_trades, get_suspicious_trade, get_insider_radar, get_insider_radar_flag, get_positions, get_position_timeline, get_position_timeline_by_id, search_markets, search_content, explore_markets, get_event_replay_since, list_webhooks, get_webhook, get_daily_report_snapshot, get_weekly_report_snapshot, get_monthly_report_snapshot, get_report, get_trader_export_snapshot, get_coverage, get_platforms, get_large_positions, get_trending_wallets, get_trader_pnl, get_pick_of_the_day, get_pick_of_the_day_ledger_entry, get_pick_of_the_day_archive, get_trader_context, get_trader_categories, get_trader_grade_at, get_market_holders, get_market_candles, get_combo_fills, get_combos_summary, get_combo, get_large_trade_counterparty_executions, get_large_trade_counterparty_makers. Webhook create/update/delete/verify/rotate operations are intentionally not exposed as remote MCP tools. The remote endpoint advertises tools only; it does not implement resources/list, resources/read, prompts/list, or prompts/get. Each tool dispatches to the matching /api/v1/* handler in-process so auth, rate limits, and payload shape match. initialize, notifications/initialized, ping and tools/list answer without a credential; tools/call (and any GET) need Authorization: Bearer with an OAuth 2.1 access token (see the oauth2 security scheme; a tool outside the token's scopes returns isError) or an API key, and without one answer HTTP 401 with a WWW-Authenticate challenge whose resource_metadata names the RFC 9728 document at /.well-known/oauth-protected-resource/api/v1/mcp. A key in a ?token= query parameter is rejected on every authenticated route (the public routes ignore it) with 401 invalid_api_key and error.reason api_key_in_query, because URLs land in shell history, browser history, and logs; a client that can only take a URL can run the @0xinsider/mcp stdio package. Mcp-Session-Id is minted on initialize and echoed on every response. Origin header, when present, is validated against the 0xinsider + localhost allowlist. tools/call arguments are validated against the tool's advertised inputSchema before anything runs: a non-object, an unknown key, a wrong type, an out-of-range number, a value outside an enum or an argument combination outside a oneOf answers a tool result with isError true whose text names the field, never a query built from the arguments that fit.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.mcp.createMcpJsonRpcResponse({ body: { method: Method.Initialize } });
  // TODO: Handle 'response' of type ApiV1McpResponse
} catch (err) {
  // TODO: Handle 'err' of type Mcp.CreateMcpJsonRpcResponseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mcp
  .createMcpJsonRpcResponse({ body: { method: Method.Initialize } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1McpResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>mcpSessionId?</code> | <code>string</code> | Session ID minted by the server on initialize; echoed on every subsequent request. |
| <code>mcpProtocolVersion?</code> | <code>[McpProtocolVersion](src/models/mcp-protocol-version.ts)</code> | The negotiated MCP protocol revision, sent on every request after initialize (MCP Streamable HTTP transport). Accepted values: 2025-11-25, 2025-06-18, 2025-03-26, 2024-11-05. Any other value answers HTTP 400 with JSON-RPC error -32600. Absent, the request is served as 2025-03-26. |
| <code>body</code> | <code>[ApiV1McpRequest](src/models/api-v1-mcp-request.ts)</code> | MCP JSON-RPC 2.0 request or notification envelope. Omit id for supported notifications. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mcp.createMcpJsonRpcResponse(request)`

- **OnSuccess**: <code>[ApiV1McpResponse](src/models/api-v1-mcp-response.ts)</code>
- **OnError**: throws <code>[Mcp.CreateMcpJsonRpcResponseError](src/resources/mcp.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mcp.createMcpJsonRpcResponse(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1McpResponse, Mcp.CreateMcpJsonRpcResponseError&gt;</code>, with `result.value` of type <code>[ApiV1McpResponse](src/models/api-v1-mcp-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>openMcpEventStream(request?: Mcp.OpenMcpEventStreamRequest, options?: RequestOptions): ApiPromise&lt;undefined, Mcp.OpenMcpEventStreamError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The MCP Streamable HTTP transport lets a client GET the endpoint to open a server-to-client text/event-stream, and lets the server answer 405 Method Not Allowed when it offers no such stream. This server sends no notifications, so an authenticated GET answers 405 with Allow: POST, a JSON-RPC error body (code -32004) and X-Mcp-Error-Code: -32004; a conforming client (the reference @modelcontextprotocol/sdk included) reads the 405 as no stream here and does not retry. Without a credential the GET answers 401 with the WWW-Authenticate challenge naming /.well-known/oauth-protected-resource/api/v1/mcp, which is where a client that has only run the public handshake learns to start the OAuth flow. Until 2026-09-22 an authenticated GET answered 200 text/event-stream and closed the body at once, which conforming clients reconnected to every second. Every JSON-RPC request goes over POST. Since 2026-10-18 the authenticated 405 spends no per-minute request, monthly quota or pay-as-you-go usage, and reports the per-IP budget in RateLimit-*.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.mcp.openMcpEventStream();
} catch (err) {
  // TODO: Handle 'err' of type Mcp.OpenMcpEventStreamError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mcp.openMcpEventStream().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>mcpSessionId?</code> | <code>string</code> | Session ID minted by the server on initialize. |
| <code>mcpProtocolVersion?</code> | <code>[McpProtocolVersion](src/models/mcp-protocol-version.ts)</code> | The negotiated MCP protocol revision, sent on every request after initialize (MCP Streamable HTTP transport). Accepted values: 2025-11-25, 2025-06-18, 2025-03-26, 2024-11-05. Any other value answers HTTP 400 with JSON-RPC error -32600. Absent, the request is served as 2025-03-26. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mcp.openMcpEventStream(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Mcp.OpenMcpEventStreamError](src/resources/mcp.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mcp.openMcpEventStream(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Mcp.OpenMcpEventStreamError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Onboarding

> Source: [Onboarding](src/resources/onboarding.ts)

<details>
<summary><code>registerAgent(request?: Onboarding.RegisterAgentRequest, options?: RequestOptions): ApiPromise&lt;ApiV1AgentsRegisterResponse, Onboarding.RegisterAgentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Self-serve agent onboarding: no account, no request body, no human step. Returns a sandbox API key (oxi_sk_test_...) and the path to live access. The key works only on the sandbox server (https://0xinsider.com/sandbox/api/v1), where it is optional: send it as Authorization: Bearer to exercise the credential path, and the sandbox answers a malformed key with the production 401. Nothing is stored, so the key cannot be listed or revoked and does not expire; register again for a new one. The live API answers a sandbox key with 401 invalid_api_key and error.reason sandbox_api_key. Live data needs an account with an active Pro subscription, and either an oxi_sk_live_ key from https://0xinsider.com/developers or an OAuth access token (https://0xinsider.com/auth.md). The request body is not read.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.onboarding.registerAgent();
  // TODO: Handle 'response' of type ApiV1AgentsRegisterResponse
} catch (err) {
  // TODO: Handle 'err' of type Onboarding.RegisterAgentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.onboarding.registerAgent().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1AgentsRegisterResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.onboarding.registerAgent(request)`

- **OnSuccess**: <code>[ApiV1AgentsRegisterResponse](src/models/api-v1-agents-register-response.ts)</code>
- **OnError**: throws <code>[Onboarding.RegisterAgentError](src/resources/onboarding.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.onboarding.registerAgent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1AgentsRegisterResponse, Onboarding.RegisterAgentError&gt;</code>, with `result.value` of type <code>[ApiV1AgentsRegisterResponse](src/models/api-v1-agents-register-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## PickOfTheDayApi

> Source: [PickOfTheDayApi](src/resources/pick-of-the-day-api.ts)

<details>
<summary><code>getPickOfTheDay(request?: PickOfTheDayApi.GetPickOfTheDayRequest, options?: RequestOptions): ApiPromise&lt;ApiV1PickOfTheDayResponse, PickOfTheDayApi.GetPickOfTheDayError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns entitled published picks for the current product day. Pro includes five selections in total: the designated free selection and the first four non-free selections in publication order. Max opens every available selection, up to twenty-five. A day can include multiple selections from the same game. Same-game picks share exposure and need not be independent; retain each `pick_id` instead of deduplicating by game. Both read resolved picks. Publication prices and backing are frozen; a prior day never appears here, so use the archive.

Stable `pick_id` values identify selections. `publication_order` describes presentation and `is_free_selection` describes access; neither is a quality rating. Standing selections retain their identity, slot, and release schedule. Later additions fill available slots. Historical IDs, order, and proof bytes remain unchanged.

Unauthorized unresolved selections appear only as identity-free `locked_picks` containing `pick_rank` and `required_tier`. When only locked selections are published, HTTP 200 carries `state=none`, `picks=[]`, `pick_count=0`, and an Upgrade to Max message. Proof warming applies only to entitled picks.

`scheduled_picks` contains only entitled slots and retains required `release_at` and `kickoff`. Unauthorized scheduled selections expose no game identity or release time.

When no active pick is available, including after cancelled recommendations are withdrawn, HTTP 404 carries `error.code="not_found"` and `error.reason="pick_not_released"`. Branch on the reason and schedule one request using `Retry-After` or `error.retry_at` instead of polling. This advisory retry does not reveal an unauthorized game's release time.

Final sporting scores are retained for resolved picks after the event is confirmed ended and both sides have verified scores. A result without a verified final stays unavailable; a win/loss outcome alone does not establish a sporting score. Existing sports_context fields and return calculations are unchanged.

Withdrawn picks are excluded from current and dated recommendations, the archive, and its statistics, even after market settlement. The public ledger retains every published commitment under its original identity and proof bytes. Provider settlement still determines the recorded result. Request and response fields are unchanged.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.pickOfTheDayApi.getPickOfTheDay();
  // TODO: Handle 'response' of type ApiV1PickOfTheDayResponse
} catch (err) {
  // TODO: Handle 'err' of type PickOfTheDayApi.GetPickOfTheDayError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pickOfTheDayApi.getPickOfTheDay().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1PickOfTheDayResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>ifNoneMatch?</code> | <code>string</code> | Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with an empty body. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pickOfTheDayApi.getPickOfTheDay(request)`

- **OnSuccess**: <code>[ApiV1PickOfTheDayResponse](src/models/api-v1-pick-of-the-day-response.ts)</code>
- **OnError**: throws <code>[PickOfTheDayApi.GetPickOfTheDayError](src/resources/pick-of-the-day-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pickOfTheDayApi.getPickOfTheDay(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1PickOfTheDayResponse, PickOfTheDayApi.GetPickOfTheDayError&gt;</code>, with `result.value` of type <code>[ApiV1PickOfTheDayResponse](src/models/api-v1-pick-of-the-day-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPickOfTheDayArchive(request?: PickOfTheDayApi.GetPickOfTheDayArchiveRequest, options?: RequestOptions): ApiPromise&lt;ApiV1PickOfTheDayArchiveResponse, PickOfTheDayApi.GetPickOfTheDayArchiveError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns published picks that have not been withdrawn, with their outcome, modeled return, unit score, closing-line value, and cumulative record. Resolved game details and results are public. For unauthorized unresolved selections, game identity, category, image, publication time, and backed facts are omitted; `required_tier` and `backed_side_locked` provide an upgrade action. Pro includes the designated free selection and the first four non-free selections in publication order, five in total. Max opens every available selection, up to twenty-five.

Stable `pick_id` values identify selections. Historical picks retain their original IDs, order, and proof bytes. `publication_order` describes presentation and `is_free_selection` records access designation; neither is a quality rating. New selections use a neutral presentation order, while standing selections retain their identity, slot, and release schedule.

Each row carries measured CLV or the reason it was not measured. Coverage is the share of resolved picks published before kickoff that have measured CLV. A post-kickoff publication is `not_applicable`.

Withdrawn recommendations are excluded from archive rows, daily counts, and all track-record statistics, including CLV, financial aggregates, and the cumulative series. Later market settlement does not restore them to the archive. The public ledger retains every published commitment under its original pick_id and proof bytes. Request and response fields are unchanged.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.pickOfTheDayApi.getPickOfTheDayArchive();
  // TODO: Handle 'response' of type ApiV1PickOfTheDayArchiveResponse
} catch (err) {
  // TODO: Handle 'err' of type PickOfTheDayApi.GetPickOfTheDayArchiveError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pickOfTheDayApi.getPickOfTheDayArchive().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1PickOfTheDayArchiveResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>ifNoneMatch?</code> | <code>string</code> | Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with an empty body. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pickOfTheDayApi.getPickOfTheDayArchive(request)`

- **OnSuccess**: <code>[ApiV1PickOfTheDayArchiveResponse](src/models/api-v1-pick-of-the-day-archive-response.ts)</code>
- **OnError**: throws <code>[PickOfTheDayApi.GetPickOfTheDayArchiveError](src/resources/pick-of-the-day-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pickOfTheDayApi.getPickOfTheDayArchive(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1PickOfTheDayArchiveResponse, PickOfTheDayApi.GetPickOfTheDayArchiveError&gt;</code>, with `result.value` of type <code>[ApiV1PickOfTheDayArchiveResponse](src/models/api-v1-pick-of-the-day-archive-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPickOfTheDayLedger(request?: PickOfTheDayApi.GetPickOfTheDayLedgerRequest, options?: RequestOptions): ApiPromise&lt;ApiV1PickOfTheDayLedgerResponse, PickOfTheDayApi.GetPickOfTheDayLedgerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the pre-game commitment for every published pick, so the public track record can be checked by someone who was not watching when the pick dropped.

One entry per (pick_date, pick_rank), ascending by pick_date then pick_rank, in one of three states. `sealed` is an unresolved pick: the hash, the algorithm, the seal instant, and nothing that states a side or a price. `opened` is a settled pick: the nonce and the exact canonical payload the hash was taken over. `uncommitted` is a pick with no commitment -- published before the scheme existed, or one that reached kickoff unsealed -- named rather than omitted.

To verify an opened entry: serialize nothing. Take the bytes of the `payload` object exactly as received, append the `commitment_nonce` decoded from hex, and sha256 the result; it equals `commitment_hash`. The payload is canonical JSON -- keys sorted by UTF-8 byte value, no insignificant whitespace, decimals as strings at full stored precision, timestamps whole-second UTC with a literal Z -- and it is served byte for byte as it was hashed.

This is a proof contract, not the archive's display contract: nothing here is formatted for rendering, so an entry changes only when the pick does. Unresolved ledger entries omit game identity and kickoff; sealed_at remains public commitment provenance. A commitment is never written after kickoff and never rewritten by an outcome correction; `resolved_at` moving under an unchanged `commitment_hash` is a corrected market re-mapping an already-settled pick.

Withdrawal from current recommendations or the product archive does not remove a published ledger entry. The ledger retains every published commitment under its original identity and proof bytes; canonical market settlement still determines the recorded result.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.pickOfTheDayApi.getPickOfTheDayLedger();
  // TODO: Handle 'response' of type ApiV1PickOfTheDayLedgerResponse
} catch (err) {
  // TODO: Handle 'err' of type PickOfTheDayApi.GetPickOfTheDayLedgerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pickOfTheDayApi.getPickOfTheDayLedger().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1PickOfTheDayLedgerResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>ifNoneMatch?</code> | <code>string</code> | Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with an empty body. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pickOfTheDayApi.getPickOfTheDayLedger(request)`

- **OnSuccess**: <code>[ApiV1PickOfTheDayLedgerResponse](src/models/api-v1-pick-of-the-day-ledger-response.ts)</code>
- **OnError**: throws <code>[PickOfTheDayApi.GetPickOfTheDayLedgerError](src/resources/pick-of-the-day-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pickOfTheDayApi.getPickOfTheDayLedger(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1PickOfTheDayLedgerResponse, PickOfTheDayApi.GetPickOfTheDayLedgerError&gt;</code>, with `result.value` of type <code>[ApiV1PickOfTheDayLedgerResponse](src/models/api-v1-pick-of-the-day-ledger-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPickOfTheDayLedgerEntry(request: PickOfTheDayApi.GetPickOfTheDayLedgerEntryRequest, options?: RequestOptions): ApiPromise&lt;ApiV1PickOfTheDayLedgerResponseGetPickOfTheDayLedgerEntry, PickOfTheDayApi.GetPickOfTheDayLedgerEntryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Public read of one published pick by its stable decimal-string pick_id. Same proof gating, canonical bytes, ETag and integrity failures as the ledger. Invalid ids return 400; absent or unpublished picks return 404. Withdrawal from recommendations or the archive does not remove a published ledger entry.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.pickOfTheDayApi.getPickOfTheDayLedgerEntry({ pickId: "some example string" });
  // TODO: Handle 'response' of type ApiV1PickOfTheDayLedgerResponseGetPickOfTheDayLedgerEntry
} catch (err) {
  // TODO: Handle 'err' of type PickOfTheDayApi.GetPickOfTheDayLedgerEntryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pickOfTheDayApi
  .getPickOfTheDayLedgerEntry({ pickId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1PickOfTheDayLedgerResponseGetPickOfTheDayLedgerEntry
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>pickId</code> | <code>string</code> | Stable positive pick row id as canonical decimal text. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>ifNoneMatch?</code> | <code>string</code> | Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with an empty body. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pickOfTheDayApi.getPickOfTheDayLedgerEntry(request)`

- **OnSuccess**: <code>[ApiV1PickOfTheDayLedgerResponseGetPickOfTheDayLedgerEntry](src/models/api-v1-pick-of-the-day-ledger-response-get-pick-of-the-day-ledger-entry.ts)</code>
- **OnError**: throws <code>[PickOfTheDayApi.GetPickOfTheDayLedgerEntryError](src/resources/pick-of-the-day-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pickOfTheDayApi.getPickOfTheDayLedgerEntry(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1PickOfTheDayLedgerResponseGetPickOfTheDayLedgerEntry, PickOfTheDayApi.GetPickOfTheDayLedgerEntryError&gt;</code>, with `result.value` of type <code>[ApiV1PickOfTheDayLedgerResponseGetPickOfTheDayLedgerEntry](src/models/api-v1-pick-of-the-day-ledger-response-get-pick-of-the-day-ledger-entry.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Positions

> Source: [Positions](src/resources/positions.ts)

<details>
<summary><code>listPositions(request?: Positions.ListPositionsRequest, options?: RequestOptions): ApiPromise&lt;ApiV1PositionsResponse, Positions.ListPositionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the current positions-board feed backed by the wallet_positions mirror. Ordered by current_value_usd DESC with deterministic (wallet, condition_id, outcome_index) tiebreakers. Pre-reconcile rows (current_value_usd IS NULL) are excluded. Positions on resolved markets are excluded: a position leaves the feed when its market resolves, so a condition_id read of a resolved market returns no rows. Positions on markets outside sports and esports are excluded on every read, the board and wallet reads included. Cursor-paginated. Every filter pushes into SQL. Deep cursor pages cost the same as the first page: the value bounds and the cursor are index conditions, so a page never rescans the feed from the top. With wallet, the same feed is read for one wallet or a book of up to 25 wallets from each wallet's own ordered index range, so the pages are that wallet's complete reconciled binary open positions on sports and esports markets and the cost is the page, never the board. min_size defaults to 100 on the board read, so a request with no wallet and no min_size drops positions valued under 100 USD; with wallet it defaults to 0 instead. Send min_size=0 to include every reconciled position. What a wallet read does not return: positions with shares at 0 (closed), positions on resolved markets (redeemable or already redeemed), positions on markets outside sports and esports, rows the reconciler has not valued yet (current_value_usd IS NULL), and non-binary outcomes; per-row last_reconciled_at and freshness say how old each valuation is. Each row also carries additive `exact` source atoms as decimal strings with unit, scale and basis metadata; parse those values with decimal-safe arithmetic and do not reconstruct them from the display-safe numeric fields. The response adds a top-level `data_quality` object beside `data`, with positions, trader, and market groups owned by `wallet_positions.last_reconciled_at|updated_at`, `traders.last_synced`, and `market_canonical.last_refreshed_at`. Its stored clocks are part of the ETag; `meta` continues to hold transport cache facts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.positions.listPositions();
  // TODO: Handle 'response' of type ApiV1PositionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Positions.ListPositionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.positions.listPositions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1PositionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>limit?</code> | <code>number</code> | Maximum number of current positions to return. Out-of-range values are clamped to 1..100.<br>**Default**: 20 |
| <code>cursor?</code> | <code>string</code> | Pagination cursor from previous response's next_cursor. |
| <code>consistency?</code> | <code>[Consistency](src/models/consistency.ts)</code> | live (default) reads the current value-ordered board. snapshot requires wallet and freezes up to 500 matching rows and 2 MB for up to five minutes. Keep consistency=snapshot and the same effective filters on every page; changing filters returns 400. A new first page from the same API key replaces its prior snapshot; replacement or expiry returns cursor_expired.<br>**Default**: "live" |
| <code>minSize?</code> | <code>number</code> | Minimum current position value in USD. Defaults to 100 when omitted, or to 0 when wallet is present; send 0 to include every reconciled position.<br>**Default**: 100 |
| <code>category?</code> | <code>string</code> | Exact match against provider-backed market_canonical.category. Sports and esports only (#27311): a category outside them returns 400 bad_request with param category and names the accepted buckets. |
| <code>conditionId?</code> | <code>string</code> | Scope to one market. Accepts the raw provider condition_id or the mkt_-prefixed market id emitted by V1 responses. Combine with min_size=0 for every reconciled position in that market; an unknown id or a resolved market returns []. A market outside sports and esports returns 404 not_found with error.reason=market_out_of_scope (#27311). Without condition_id the board and wallet reads list sports and esports markets only. |
| <code>wallet?</code> | <code>string[]</code> | Scope to one wallet or a book of wallets (repeatable, up to 25 per request; comma-separated values inside one occurrence also work). Each value is a wallet address, a known username, or a trd_-prefixed trader id, resolved like /api/v1/trader/{address}. The response keeps the board's order and cursor, so pages of a book interleave wallets by current_value_usd. An address this API has never tracked returns its mirror rows or an empty list; a username or trader id that resolves to nothing is a 404 naming wallet; more than 25 values is a 400. min_size defaults to 0 when wallet is present. |
| <code>walletQuery?</code> | <code>string[]</code> | Backward-compatible bracket alias for wallet. Repeatable; same values and limits. |
| <code>minGrade?</code> | <code>[MinGrade](src/models/min-grade.ts)</code> | Minimum trader grade allowlist. `A` matches S and A; `B` matches S, A, B; etc. |
| <code>side?</code> | <code>[SideListPositions](src/models/side-list-positions.ts)</code> | Filter by the binary outcome side. `yes` maps to outcome_index=0, `no` to outcome_index=1. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>ifNoneMatch?</code> | <code>string</code> | Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with an empty body. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.positions.listPositions(request)`

- **OnSuccess**: <code>[ApiV1PositionsResponse](src/models/api-v1-positions-response.ts)</code>
- **OnError**: throws <code>[Positions.ListPositionsError](src/resources/positions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.positions.listPositions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1PositionsResponse, Positions.ListPositionsError&gt;</code>, with `result.value` of type <code>[ApiV1PositionsResponse](src/models/api-v1-positions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Reports

> Source: [Reports](src/resources/reports.ts)

<details>
<summary><code>getDailyReportSnapshot(request: Reports.GetDailyReportSnapshotRequest, options?: RequestOptions): ApiPromise&lt;ApiV1ReportsDailyResponse, Reports.GetDailyReportSnapshotError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a dated daily whale-activity report snapshot with source_range, snapshot.status, completeness, and reconciliation metadata. Report whale volume is local whale-alert activity volume, not provider lifetime trader volume.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.reports.getDailyReportSnapshot({ date: "some example string" });
  // TODO: Handle 'response' of type ApiV1ReportsDailyResponse
} catch (err) {
  // TODO: Handle 'err' of type Reports.GetDailyReportSnapshotError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.reports.getDailyReportSnapshot({ date: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1ReportsDailyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>date</code> | <code>string</code> | UTC report date in YYYY-MM-DD format, from 2024-03-01 (the first day report data covers) through tomorrow UTC. Any other date returns 400 bad_request with error.param=date. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.reports.getDailyReportSnapshot(request)`

- **OnSuccess**: <code>[ApiV1ReportsDailyResponse](src/models/api-v1-reports-daily-response.ts)</code>
- **OnError**: throws <code>[Reports.GetDailyReportSnapshotError](src/resources/reports.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.reports.getDailyReportSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1ReportsDailyResponse, Reports.GetDailyReportSnapshotError&gt;</code>, with `result.value` of type <code>[ApiV1ReportsDailyResponse](src/models/api-v1-reports-daily-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMonthlyReportSnapshot(request: Reports.GetMonthlyReportSnapshotRequest, options?: RequestOptions): ApiPromise&lt;ApiV1ReportsMonthlyResponse, Reports.GetMonthlyReportSnapshotError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a UTC monthly whale-activity report snapshot with source_range, completeness, and reconciliation metadata.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.reports.getMonthlyReportSnapshot({ month: "some example string" });
  // TODO: Handle 'response' of type ApiV1ReportsMonthlyResponse
} catch (err) {
  // TODO: Handle 'err' of type Reports.GetMonthlyReportSnapshotError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.reports.getMonthlyReportSnapshot({ month: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1ReportsMonthlyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>month</code> | <code>string</code> | UTC report month in YYYY-MM format. A month that ends before 2024-03-01, the first day report data covers, or starts after tomorrow UTC returns 400 bad_request with error.param=month. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.reports.getMonthlyReportSnapshot(request)`

- **OnSuccess**: <code>[ApiV1ReportsMonthlyResponse](src/models/api-v1-reports-monthly-response.ts)</code>
- **OnError**: throws <code>[Reports.GetMonthlyReportSnapshotError](src/resources/reports.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.reports.getMonthlyReportSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1ReportsMonthlyResponse, Reports.GetMonthlyReportSnapshotError&gt;</code>, with `result.value` of type <code>[ApiV1ReportsMonthlyResponse](src/models/api-v1-reports-monthly-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getReports(request: Reports.GetReportsRequest, options?: RequestOptions): ApiPromise&lt;ApiV1ReportsResponse, Reports.GetReportsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Unified convenience route (#4975) that consolidates the three singular report routes. Dispatches to the exact per-granularity cap (daily 50, weekly 100, monthly 200) and date window the legacy /api/v1/reports/{daily,weekly,monthly} routes use, so the response body is byte-identical to the matching legacy route for the same period. An ISO weekly period is a durable canonical snapshot; an explicit weekly from,to pair is an exact ephemeral range limited to 31 inclusive UTC days and never creates a persisted snapshot identity. A wider explicit range returns 400 invalid_query. The three legacy routes stay live. Also reachable via the MCP get_report selector.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.reports.getReports({
    granularity: Granularity.Daily,
    period: "some example string",
  });
  // TODO: Handle 'response' of type ApiV1ReportsResponse
} catch (err) {
  // TODO: Handle 'err' of type Reports.GetReportsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.reports
  .getReports({ granularity: Granularity.Daily, period: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1ReportsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>granularity</code> | <code>[Granularity](src/models/granularity.ts)</code> | Report granularity selector. |
| <code>period</code> | <code>string</code> | Period token for the granularity. daily: UTC date YYYY-MM-DD. weekly: ISO week YYYY-WW for a durable canonical snapshot, or a from,to YYYY-MM-DD pair for an exact ephemeral range limited to 31 inclusive UTC days. A wider explicit range returns 400 invalid_query. monthly: UTC month YYYY-MM. A period that ends before 2024-03-01, the first day report data covers, or starts after tomorrow UTC returns 400 bad_request with error.param=period. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.reports.getReports(request)`

- **OnSuccess**: <code>[ApiV1ReportsResponse](src/models/api-v1-reports-response.ts)</code>
- **OnError**: throws <code>[Reports.GetReportsError](src/resources/reports.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.reports.getReports(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1ReportsResponse, Reports.GetReportsError&gt;</code>, with `result.value` of type <code>[ApiV1ReportsResponse](src/models/api-v1-reports-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getWeeklyReportSnapshot(request?: Reports.GetWeeklyReportSnapshotRequest, options?: RequestOptions): ApiPromise&lt;ApiV1ReportsWeeklyResponse, Reports.GetWeeklyReportSnapshotError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a weekly whale-activity report snapshot. Pass an ISO YYYY-WW token for a durable canonical snapshot, or an exact from/to UTC range of at most 31 inclusive days for an ephemeral response. The response identifies closed ranges as final and current ranges as rolling.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.reports.getWeeklyReportSnapshot();
  // TODO: Handle 'response' of type ApiV1ReportsWeeklyResponse
} catch (err) {
  // TODO: Handle 'err' of type Reports.GetWeeklyReportSnapshotError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.reports.getWeeklyReportSnapshot().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1ReportsWeeklyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>from?</code> | <code>string</code> | UTC source-range start in YYYY-MM-DD format; required with to. Together with to, selects an exact ephemeral range of at most 31 inclusive UTC days. A start after tomorrow UTC returns 400 bad_request with error.param=from. |
| <code>to?</code> | <code>string</code> | UTC source-range end in YYYY-MM-DD format; required with from. Together with from, selects an exact ephemeral range of at most 31 inclusive UTC days. An end before 2024-03-01, the first day report data covers, returns 400 bad_request with error.param=to. |
| <code>week?</code> | <code>string</code> | ISO week selector in YYYY-WW format; alternative to from/to. Selects a durable canonical snapshot. A week that ends before 2024-03-01, the first day report data covers, or starts after tomorrow UTC returns 400 bad_request with error.param=week. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.reports.getWeeklyReportSnapshot(request)`

- **OnSuccess**: <code>[ApiV1ReportsWeeklyResponse](src/models/api-v1-reports-weekly-response.ts)</code>
- **OnError**: throws <code>[Reports.GetWeeklyReportSnapshotError](src/resources/reports.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.reports.getWeeklyReportSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1ReportsWeeklyResponse, Reports.GetWeeklyReportSnapshotError&gt;</code>, with `result.value` of type <code>[ApiV1ReportsWeeklyResponse](src/models/api-v1-reports-weekly-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Streaming

> Source: [Streaming](src/resources/streaming.ts)

<details>
<summary><code>getStream(request?: Streaming.GetStreamRequest, options?: RequestOptions): ApiPromise&lt;EventStream&lt;string&gt;, Streaming.GetStreamError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Server-Sent Events stream of the live feed envelopes the platform already broadcasts (whale-trade pulses and other public/Pro feed events). Forwards the same backend-owned envelope shape as the internal feed; no provider data is recomputed. LiveScoreChanged frames may include optional live_score.tennis_points from API-Tennis in scoreboard order. This group has independent source_revision, observed_at, expires_at, set_number, and games; serving_side is omitted when unknown. Discard the group at expiry or set/game mismatch, and never compare its revision with the enclosing Polymarket score revision. Use event=LiveScoreChanged without market, wallet, grade, or size filters to receive these frames, which carry event_slug rather than condition_id. Authenticated via the oxi_sk Bearer key like every other /api/v1 endpoint, and limited to a small number of concurrent connections per API key and a cluster-wide ceiling across all keys (HTTP 429 with Retry-After when either cap is exceeded; HTTP 503 with Retry-After if a required Redis service is briefly unavailable). Each delivered frame carries an SSE id from one cluster-shared sequence that remains valid across backend replicas and process restarts. Reconnect with the Last-Event-ID header (or the last_event_id / seq query fallback) to replay the missed window before resuming live. When the requested resume point is older than the retained window, ahead of the current sequence, separated from live delivery by an uncovered gap, or the server's sequence counter restarts mid-stream (a completeness.status of truncated, lagged, or reset), the stream emits a resync marker event (event: resync) instead of silently skipping frames. Idle connections receive periodic ': keep-alive' comment lines. This is a long-lived response: keep the connection open and read frames as they arrive. Authorization is re-checked for as long as the stream is open: checks become due every 30 seconds and the credential cache has a 10-second TTL. Body polling and lookup I/O can delay terminal delivery. A key that is revoked, expired or rotated, or an account that is deleted, locked or no longer subscribed, ends the stream with one terminal 'event: error' frame and then closes the connection. The frame's JSON is { type: 'error', error: , retry: }; retry is false for every credential and account refusal (a reconnect is refused with the same 401, 402, 403 or 423), and true only when the credential store stopped answering (code rate_limit_unavailable with reason database_unavailable when protected-delivery grace expires 90 seconds after the last confirmed check; terminal arrival depends on body polling), in which case reconnect after the error's retry_at with Last-Event-ID set to the frame's id to resume. Replay uses the same ongoing authorization as live delivery. When a paused response resumes, due authorization and terminal controls run before another protected replay frame is emitted; bytes already handed to HTTP cannot be recalled. A healthy response paused beyond the grace period must complete one fresh check before protected delivery resumes. Compatible unexpired tennis_points survives temporary supplemental snapshot unavailability or contention; expiry and set/game mismatch still clear it.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const stream = await client.streaming.getStream();
  for await (const event of stream) {
    // TODO: Handle 'event' of type string, one event's decoded data
  }
} catch (err) {
  // TODO: Handle 'err' of type Streaming.GetStreamError, discriminated with 'err.payload.kind'
  // The loop's failures are XinsiderCom0Error leaves too: DecodeError, ConnectionError or TimeoutError
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.streaming.getStream().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EventStream<string>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>lastEventIdQuery?</code> | <code>string</code> | Query-string fallback for the Last-Event-ID resume cursor when the client cannot set the request header. Numeric cluster-shared sequence id; non-numeric or absent attaches live with no replay. A future or expired id emits resync. |
| <code>seq?</code> | <code>string</code> | Alias for last_event_id. Numeric cluster-shared sequence id to resume after; non-numeric or absent attaches live with no replay. A future or expired id emits resync. |
| <code>event?</code> | <code>string</code> | Optional per-connection subscribe-time filter. Comma-separated list of frame wire types (the SSE 'type' discriminator, e.g. WhaleTradesInserted,wallet_grade_changed); a frame passes only when its type is in the set. An unknown token returns HTTP 400 naming the offending value. An empty/all-whitespace value is treated as absent (no constraint). Applied to BOTH the replay window and live frames, and always AFTER the per-subscriber privacy gate, so it can never widen visibility beyond what the key may already see. Combines with condition_id and min_grade as a logical AND; an absent param adds no constraint. |
| <code>conditionId?</code> | <code>string</code> | Optional per-connection subscribe-time filter. Raw provider condition_id or mkt_-prefixed market id (normalized the same way the other v1 market endpoints normalize). A frame passes only when it carries a matching condition_id field; frames that carry no condition_id (e.g. whale-pulse events) are EXCLUDED while this is set. An empty value after normalization returns HTTP 400. Combines with event and min_grade as a logical AND; an absent param adds no constraint. |
| <code>minGrade?</code> | <code>[MinGrade](src/models/min-grade.ts)</code> | Optional per-connection subscribe-time filter. A frame passes only when it carries a grade field whose grade is better-or-equal to this minimum (S is best). Frames without a grade (every frame except wallet_grade_changed and LargeTradeInsertedV2) are excluded. An invalid grade returns HTTP 400. Combines with the other filters as a logical AND. |
| <code>wallet?</code> | <code>string</code> | Filter LargeTradeInsertedV2 frames to this Polymarket wallet. Other event types have no wallet and are excluded when set. Applied to live and retained Redis frames after privacy checks. |
| <code>minSize?</code> | <code>string</code> | Filter LargeTradeInsertedV2 frames to trades at or above this USD notional. Positive decimal with at most six places; other event types are excluded when set. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>lastEventId?</code> | <code>string</code> | Cluster-shared sequence id of the last frame the client successfully processed. The stream replays the strictly-newer retained window before resuming live, even when reconnect routing changes replicas. A future or expired id emits resync. Browser EventSource clients send this automatically on reconnect. Omit to attach live from now. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.streaming.getStream(request)`

- **OnSuccess**: <code>[EventStream](src/core/event-stream.ts)&lt;string&gt;</code>
- **OnError**: throws <code>[Streaming.GetStreamError](src/resources/streaming.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.streaming.getStream(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EventStream&lt;string&gt;, Streaming.GetStreamError&gt;</code>, with `result.value` of type <code>[EventStream](src/core/event-stream.ts)&lt;string&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure, before the stream is returned and while it is read — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SuspiciousTrades

> Source: [SuspiciousTrades](src/resources/suspicious-trades.ts)

<details>
<summary><code>getSuspiciousTrade(request: SuspiciousTrades.GetSuspiciousTradeRequest, options?: RequestOptions): ApiPromise&lt;ApiV1SuspiciousTradesResponseGetSuspiciousTrade, SuspiciousTrades.GetSuspiciousTradeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns one suspicious trade by raw whale_alerts.id or the rf_-prefixed id emitted by list responses. A flag on a market outside sports and esports returns 404 not_found with error.reason=market_out_of_scope (#27305); stop requesting it. Canonical since 2026-09-23; GET /api/v1/insider-radar/{id} is its deprecated alias and keeps answering object: radar_flag.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.suspiciousTrades.getSuspiciousTrade({ id: "some example string" });
  // TODO: Handle 'response' of type ApiV1SuspiciousTradesResponseGetSuspiciousTrade
} catch (err) {
  // TODO: Handle 'err' of type SuspiciousTrades.GetSuspiciousTradeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.suspiciousTrades.getSuspiciousTrade({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1SuspiciousTradesResponseGetSuspiciousTrade
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Raw whale_alerts.id or rf_-prefixed suspicious trade id. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs. |
| <code>ifNoneMatch?</code> | <code>string</code> | Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with an empty body. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.suspiciousTrades.getSuspiciousTrade(request)`

- **OnSuccess**: <code>[ApiV1SuspiciousTradesResponseGetSuspiciousTrade](src/models/api-v1-suspicious-trades-response-get-suspicious-trade.ts)</code>
- **OnError**: throws <code>[SuspiciousTrades.GetSuspiciousTradeError](src/resources/suspicious-trades.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.suspiciousTrades.getSuspiciousTrade(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1SuspiciousTradesResponseGetSuspiciousTrade, SuspiciousTrades.GetSuspiciousTradeError&gt;</code>, with `result.value` of type <code>[ApiV1SuspiciousTradesResponseGetSuspiciousTrade](src/models/api-v1-suspicious-trades-response-get-suspicious-trade.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSuspiciousTrades(request?: SuspiciousTrades.ListSuspiciousTradesRequest, options?: RequestOptions): ApiPromise&lt;ApiV1SuspiciousTradesResponse, SuspiciousTrades.ListSuspiciousTradesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stored trades whose recorded suspicion score meets the live flag threshold. Evidence contains the scorer's stored signals. Cursor-paginated by suspicion score. mode=live (default) uses fresh cached pages; mode=stable pins pagination to one published scoring generation and returns cursor_expired when scores or filters change. Sports and esports markets only (#27305): a flag on a market outside product scope is not listed, and the detail route answers it 404 not_found with error.reason=market_out_of_scope. Canonical since 2026-09-23; GET /api/v1/insider-radar is its deprecated alias.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.suspiciousTrades.listSuspiciousTrades();
  // TODO: Handle 'response' of type ApiV1SuspiciousTradesResponse
} catch (err) {
  // TODO: Handle 'err' of type SuspiciousTrades.ListSuspiciousTradesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.suspiciousTrades.listSuspiciousTrades().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1SuspiciousTradesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>limit?</code> | <code>number</code> | Maximum number of suspicious trades to return. Out-of-range values are clamped to 1..100.<br>**Default**: 20 |
| <code>cursor?</code> | <code>string</code> | Pagination cursor from previous response. |
| <code>minSuspicion?</code> | <code>number</code> | Minimum suspicion score (0-100). The live flag floor of 60 also applies.<br>**Default**: 0 |
| <code>severity?</code> | <code>[Severity](src/models/severity.ts)</code> | Compatible filter. flag selects live threshold crossings. watch returns no rows because no live watch policy exists. |
| <code>mode?</code> | <code>[Mode](src/models/mode.ts)</code> | Pagination mode. live (default) keeps the 120-second response cache; stable pins the walk to one published scoring generation and binds the cursor to the limit and filters.<br>**Default**: "live" |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs. |
| <code>ifNoneMatch?</code> | <code>string</code> | Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with an empty body. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.suspiciousTrades.listSuspiciousTrades(request)`

- **OnSuccess**: <code>[ApiV1SuspiciousTradesResponse](src/models/api-v1-suspicious-trades-response.ts)</code>
- **OnError**: throws <code>[SuspiciousTrades.ListSuspiciousTradesError](src/resources/suspicious-trades.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.suspiciousTrades.listSuspiciousTrades(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1SuspiciousTradesResponse, SuspiciousTrades.ListSuspiciousTradesError&gt;</code>, with `result.value` of type <code>[ApiV1SuspiciousTradesResponse](src/models/api-v1-suspicious-trades-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## System

> Source: [System](src/resources/system.ts)

<details>
<summary><code>getApiDiscovery(request?: System.GetApiDiscoveryRequest, options?: RequestOptions): ApiPromise&lt;ApiV1Response, System.GetApiDiscoveryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Unauthenticated API-origin discovery document pointing agents to the canonical API base URL, full docs, web-origin OpenAPI spec, health check, and the COMPLETE index of authenticated data routes. data.authenticated_routes is the whole authenticated route surface, not a sample: it carries every authenticated route this spec documents, so an agent that starts here never has to guess a path. The index is a hand-maintained const in backend/src/api_v1/discovery.rs kept in step with this spec by review; no automated check compares the two, so treat this spec as authoritative if they ever disagree.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.system.getApiDiscovery();
  // TODO: Handle 'response' of type ApiV1Response
} catch (err) {
  // TODO: Handle 'err' of type System.GetApiDiscoveryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.system.getApiDiscovery().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1Response
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.system.getApiDiscovery(request)`

- **OnSuccess**: <code>[ApiV1Response](src/models/api-v1-response.ts)</code>
- **OnError**: throws <code>[System.GetApiDiscoveryError](src/resources/system.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.system.getApiDiscovery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1Response, System.GetApiDiscoveryError&gt;</code>, with `result.value` of type <code>[ApiV1Response](src/models/api-v1-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCoverage(request?: System.GetCoverageRequest, options?: RequestOptions): ApiPromise&lt;ApiV1CoverageResponse, System.GetCoverageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Unauthenticated discovery endpoint that declares which V1 data surfaces the API serves for Polymarket, the one venue it covers. Every capability reports supported. Coverage is sports and esports markets only (#27299): a market outside them answers 404 not_found with error.reason market_out_of_scope, and a category filter outside them answers 400 bad_request with param category on the reads that filter by it: large trades and their history, large positions, the leaderboard, market search and explore, and sharp-money flows. GET /api/v1/positions and GET /api/v1/trader/{address}/categories do not refuse a category value (#27581). Canonical since #16315; GET /api/v1/platforms is its deprecated alias with the same body.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.system.getCoverage();
  // TODO: Handle 'response' of type ApiV1CoverageResponse
} catch (err) {
  // TODO: Handle 'err' of type System.GetCoverageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.system.getCoverage().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1CoverageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.system.getCoverage(request)`

- **OnSuccess**: <code>[ApiV1CoverageResponse](src/models/api-v1-coverage-response.ts)</code>
- **OnError**: throws <code>[System.GetCoverageError](src/resources/system.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.system.getCoverage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1CoverageResponse, System.GetCoverageError&gt;</code>, with `result.value` of type <code>[ApiV1CoverageResponse](src/models/api-v1-coverage-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHealth(request?: System.GetHealthRequest, options?: RequestOptions): ApiPromise&lt;ApiV1HealthResponse, System.GetHealthError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns API health status. No authentication required. Limited to 120 requests per minute per IP.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.system.getHealth();
  // TODO: Handle 'response' of type ApiV1HealthResponse
} catch (err) {
  // TODO: Handle 'err' of type System.GetHealthError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.system.getHealth().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1HealthResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>ifNoneMatch?</code> | <code>string</code> | Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with an empty body. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.system.getHealth(request)`

- **OnSuccess**: <code>[ApiV1HealthResponse](src/models/api-v1-health-response.ts)</code>
- **OnError**: throws <code>[System.GetHealthError](src/resources/system.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.system.getHealth(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1HealthResponse, System.GetHealthError&gt;</code>, with `result.value` of type <code>[ApiV1HealthResponse](src/models/api-v1-health-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPlatforms(request?: System.GetPlatformsRequest, options?: RequestOptions): ApiPromise&lt;ApiV1PlatformsResponse, System.GetPlatformsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deprecated since #16315: use GET /api/v1/coverage, which serves the same body. This path stays live until its sunset on 2027-02-01 (#29351) and answers with Deprecation, Sunset and successor Link headers; from that date it answers 410 Gone with error.code endpoint_retired. Unauthenticated discovery endpoint that declares which V1 data surfaces the API serves for Polymarket, the one venue it covers. Every capability reports supported. Coverage is sports and esports markets only (#27299): a market outside them answers 404 not_found with error.reason market_out_of_scope, and a category filter outside them answers 400 bad_request with param category on the reads that filter by it: large trades and their history, large positions, the leaderboard, market search and explore, and sharp-money flows. GET /api/v1/positions and GET /api/v1/trader/{address}/categories do not refuse a category value (#27581).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.system.getPlatforms();
  // TODO: Handle 'response' of type ApiV1PlatformsResponse
} catch (err) {
  // TODO: Handle 'err' of type System.GetPlatformsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.system.getPlatforms().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1PlatformsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.system.getPlatforms(request)`

- **OnSuccess**: <code>[ApiV1PlatformsResponse](src/models/api-v1-platforms-response.ts)</code>
- **OnError**: throws <code>[System.GetPlatformsError](src/resources/system.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.system.getPlatforms(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1PlatformsResponse, System.GetPlatformsError&gt;</code>, with `result.value` of type <code>[ApiV1PlatformsResponse](src/models/api-v1-platforms-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>redirectApiOpenapiSpec(request?: System.RedirectApiOpenapiSpecRequest, options?: RequestOptions): ApiPromise&lt;undefined, System.RedirectApiOpenapiSpecError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Unauthenticated API-origin compatibility redirect to the canonical web-origin OpenAPI JSON document at https://0xinsider.com/api/v1/openapi.json.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.system.redirectApiOpenapiSpec();
} catch (err) {
  // TODO: Handle 'err' of type System.RedirectApiOpenapiSpecError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.system.redirectApiOpenapiSpec().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.system.redirectApiOpenapiSpec(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[System.RedirectApiOpenapiSpecError](src/resources/system.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.system.redirectApiOpenapiSpec(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, System.RedirectApiOpenapiSpecError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Traders

> Source: [Traders](src/resources/traders.ts)

<details>
<summary><code>batchGetTraders(request: Traders.BatchGetTradersRequest, options?: RequestOptions): ApiPromise&lt;ApiV1TradersBatchResponse, Traders.BatchGetTradersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns traders for 1-25 wallet addresses or known usernames. Results preserve request order, duplicate inputs return duplicate rows, and each item is charged one batch item unit before execution. A wallet address this API does not track yet returns data with sync_status "unknown", matching the single trader endpoint. A username, trd_ id or numeric trader id that resolves to no trader is a per-item not_found error with error.param "traders", never an ok row keyed on the input.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.traders.batchGetTraders({
    body: {
      traders: ["swisstony", "0x0000000000000000000000000000000000000000"],
      expand: [ExpandVariantKiupkc.Strategy],
    },
  });
  // TODO: Handle 'response' of type ApiV1TradersBatchResponse
} catch (err) {
  // TODO: Handle 'err' of type Traders.BatchGetTradersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.traders
  .batchGetTraders({
    body: {
      traders: ["swisstony", "0x0000000000000000000000000000000000000000"],
      expand: [ExpandVariantKiupkc.Strategy],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1TradersBatchResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>body</code> | <code>[ApiV1TradersBatchRequest](src/models/api-v1-traders-batch-request.ts)</code> | Batch trader lookup request. Supply 1-25 wallet addresses, usernames, trd_-prefixed IDs, or integer trader IDs. Optional expand flags apply to every item. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.traders.batchGetTraders(request)`

- **OnSuccess**: <code>[ApiV1TradersBatchResponse](src/models/api-v1-traders-batch-response.ts)</code>
- **OnError**: throws <code>[Traders.BatchGetTradersError](src/resources/traders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.traders.batchGetTraders(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1TradersBatchResponse, Traders.BatchGetTradersError&gt;</code>, with `result.value` of type <code>[ApiV1TradersBatchResponse](src/models/api-v1-traders-batch-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>cancelTraderExport(request: Traders.CancelTraderExportRequest, options?: RequestOptions): ApiPromise&lt;TraderExportJob, Traders.CancelTraderExportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels a submitted export and returns the job resource, the same shape the status route returns. A queued job reads cancelled at once and no worker will start it. A running job reads cancel_requested until the worker reaches its next safe point, then cancelled: the worker checks every 5 seconds while it reads the snapshot and between upload parts, and once more at the last point before the file is published; a storage request already in flight finishes first (each is bounded at 120 seconds), and a partial upload is discarded. If the worker itself stops first, the job reads cancelled as that worker shuts down for a deploy, and otherwise within a minute of its 30-minute lease lapsing. A job a cancel can no longer reach is returned unchanged with 200: once its upload is being completed it finishes as ready (or reconcile_required, then ready or failed), and ready, failed, expired and cancelled jobs are terminal. A cancel never deletes a ready file; compare status before and after. Repeating the request is safe: it converges on the same state and never repeats a transition, so a client that lost the answer can send it again or read the status route. While terminal is false, poll the status route after poll_after_s. Quota is unchanged: the submit's reservation keeps counting toward the per-user daily and per-address hourly export caps for its full window, as a failed export's does, and a job its owner asked to cancel is never reused by a later submit, which reserves a new job. Webhook endpoints subscribed to export_job_cancelled receive it when the job reaches cancelled. An unknown job id, or a job owned by another account or submitted for another trader, answers 404 exactly as the status route does.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.traders.cancelTraderExport({ address: "some example string", jobId: 1 });
  // TODO: Handle 'response' of type TraderExportJob
} catch (err) {
  // TODO: Handle 'err' of type Traders.CancelTraderExportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.traders
  .cancelTraderExport({ address: "some example string", jobId: 1 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TraderExportJob
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>address</code> | <code>string</code> | Trader wallet address (0x...), known trader username-style lookup, or trd_-prefixed trader ID emitted by this API. |
| <code>jobId</code> | <code>number</code> | Export job id returned by the submit route. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.traders.cancelTraderExport(request)`

- **OnSuccess**: <code>[TraderExportJob](src/models/trader-export-job.ts)</code>
- **OnError**: throws <code>[Traders.CancelTraderExportError](src/resources/traders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.traders.cancelTraderExport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TraderExportJob, Traders.CancelTraderExportError&gt;</code>, with `result.value` of type <code>[TraderExportJob](src/models/trader-export-job.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>cancelWhaleDataset(request: Traders.CancelWhaleDatasetRequest, options?: RequestOptions): ApiPromise&lt;WhaleDatasetJob, Traders.CancelWhaleDatasetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancel queued jobs immediately and request running jobs stop at their next safe point. Repeating cancel converges on the current state; cancellation after the completion fence leaves the artifact ready. Paid export scope; jobs are private to the credential owner. Shares the 20/day owner export quota and fair worker admission with trader exports; datasets also have a combined 5/hour quota. Three worker attempts, 24-hour retention, no partial download; cancellation consumes its reservation. Coverage is whale alerts, not all provider fills.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.traders.cancelWhaleDataset({ jobId: 1 });
  // TODO: Handle 'response' of type WhaleDatasetJob
} catch (err) {
  // TODO: Handle 'err' of type Traders.CancelWhaleDatasetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.traders.cancelWhaleDataset({ jobId: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type WhaleDatasetJob
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobId</code> | <code>number</code> | Dataset job ID returned by submit; another owner or a trader export returns 404. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.traders.cancelWhaleDataset(request)`

- **OnSuccess**: <code>[WhaleDatasetJob](src/models/whale-dataset-job.ts)</code>
- **OnError**: throws <code>[Traders.CancelWhaleDatasetError](src/resources/traders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.traders.cancelWhaleDataset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;WhaleDatasetJob, Traders.CancelWhaleDatasetError&gt;</code>, with `result.value` of type <code>[WhaleDatasetJob](src/models/whale-dataset-job.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>downloadTraderExport(request: Traders.DownloadTraderExportRequest, options?: RequestOptions): ApiPromise&lt;undefined, Traders.DownloadTraderExportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Redirects (302) to a presigned URL lasting at most one hour and no later than the job's expires_at for the finished export file while the job status is 'ready' and expires_at has not passed. The file is gzip-compressed and served with the format's Content-Type (application/json, application/x-ndjson, or text/csv). Returns 400 while the job is queued, running, cancel_requested or reconciling (poll the status route first) and for a failed or cancelled job (submit a new export); returns 410 with error.code not_found and error.reason export_expired once the retention window has passed, less than one whole second remains when signing, or the file has been retired, so the redirect never points at a file that is gone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.traders.downloadTraderExport({ address: "some example string", jobId: 1 });
} catch (err) {
  // TODO: Handle 'err' of type Traders.DownloadTraderExportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.traders
  .downloadTraderExport({ address: "some example string", jobId: 1 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>address</code> | <code>string</code> | Trader wallet address (0x...), known trader username-style lookup, or trd_-prefixed trader ID emitted by this API. |
| <code>jobId</code> | <code>number</code> | Export job id returned by the submit route. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.traders.downloadTraderExport(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Traders.DownloadTraderExportError](src/resources/traders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.traders.downloadTraderExport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Traders.DownloadTraderExportError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>downloadWhaleDataset(request: Traders.DownloadWhaleDatasetRequest, options?: RequestOptions): ApiPromise&lt;undefined, Traders.DownloadWhaleDatasetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Download only a ready artifact; status handles failure and cancellation. Retired artifacts return 410 at serving time. Paid export scope; jobs are private to the credential owner. Shares the 20/day owner export quota and fair worker admission with trader exports; datasets also have a combined 5/hour quota. Three worker attempts, 24-hour retention, no partial download; cancellation consumes its reservation. Coverage is whale alerts, not all provider fills.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.traders.downloadWhaleDataset({ jobId: 1 });
} catch (err) {
  // TODO: Handle 'err' of type Traders.DownloadWhaleDatasetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.traders.downloadWhaleDataset({ jobId: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobId</code> | <code>number</code> | Dataset job ID returned by submit; another owner or a trader export returns 404. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.traders.downloadWhaleDataset(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Traders.DownloadWhaleDatasetError](src/resources/traders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.traders.downloadWhaleDataset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Traders.DownloadWhaleDatasetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPositionTimeline(request: Traders.GetPositionTimelineRequest, options?: RequestOptions): ApiPromise&lt;ApiV1TraderPositionTimelineResponse, Traders.GetPositionTimelineError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns stored Polymarket fills for one tracked trader in one market, newest first, with outcome-specific running_amount and running_avg_price including earlier stored fills before pagination. Stored fills start 2026-07-17; the timeline returns no fill before that date. The {address} segment accepts the same identity shapes as the plural alias: wallet, username, trd_-prefixed trader id, bare integer traders.id, or @username, resolved with precedence @username -> wallet -> trd_ -> integer -> username. A leading @ resolves the rest as a username only, which is how to reach an all-digit username that the integer rule reads as an id. Only warm-tier traders, the wallets we sync most often, are served; others return 404. The cumulative buy-weighted fill average is unchanged by sells. Split, merge, redemption and neg-risk activity are excluded; totals are not complete holdings or provider current-position avgPrice. Cursor-paginated; values stay stable across page sizes/cursors for unchanged source history.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.traders.getPositionTimeline({
    address: "some example string",
    conditionId: "some example string",
  });
  // TODO: Handle 'response' of type ApiV1TraderPositionTimelineResponse
} catch (err) {
  // TODO: Handle 'err' of type Traders.GetPositionTimelineError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.traders
  .getPositionTimeline({ address: "some example string", conditionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1TraderPositionTimelineResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>address</code> | <code>string</code> | Trader identity: 0x... wallet address, username, trd_-prefixed trader id, bare integer traders.id, or @username. Resolved with precedence @username -> wallet -> trd_ -> integer -> username (a leading @ forces a username lookup, for all-digit usernames); wallet matching is case-insensitive. |
| <code>conditionId</code> | <code>string</code> | Market condition_id. One timeline per (trader, market). |
| <code>limit?</code> | <code>number</code> | Maximum number of timeline events to return. Out-of-range values are clamped to 1..100.<br>**Default**: 20 |
| <code>cursor?</code> | <code>string</code> | Pagination cursor from previous response's next_cursor. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>ifNoneMatch?</code> | <code>string</code> | Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with an empty body. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.traders.getPositionTimeline(request)`

- **OnSuccess**: <code>[ApiV1TraderPositionTimelineResponse](src/models/api-v1-trader-position-timeline-response.ts)</code>
- **OnError**: throws <code>[Traders.GetPositionTimelineError](src/resources/traders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.traders.getPositionTimeline(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1TraderPositionTimelineResponse, Traders.GetPositionTimelineError&gt;</code>, with `result.value` of type <code>[ApiV1TraderPositionTimelineResponse](src/models/api-v1-trader-position-timeline-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPositionTimelineById(request: Traders.GetPositionTimelineByIdRequest, options?: RequestOptions): ApiPromise&lt;ApiV1TradersPositionTimelineResponse, Traders.GetPositionTimelineByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Unified trader-timeline route (#4975). {trader} accepts all five identity shapes - 0x... wallet, username, trd_-prefixed trader id, bare integer id, and @username (a username lookup only, for all-digit usernames) - resolved by the single shared trader-identity resolver. Returns stored Polymarket fills for one tracked trader in one market, newest first, with server-computed running_amount and running_avg_price. Stored fills start 2026-07-17; the timeline returns no fill before that date. Only warm-tier traders, the wallets we sync most often, are tracked; other traders return 404. Response payload matches the singular GET /api/v1/trader/{address}/position-timeline route for the same (trader, market), except for the per-request meta.request_id. The prior integer-id-only variant is preserved: the same path now accepts every identity shape.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.traders.getPositionTimelineById({
    trader: "some example string",
    conditionId: "some example string",
  });
  // TODO: Handle 'response' of type ApiV1TradersPositionTimelineResponse
} catch (err) {
  // TODO: Handle 'err' of type Traders.GetPositionTimelineByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.traders
  .getPositionTimelineById({ trader: "some example string", conditionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1TradersPositionTimelineResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>trader</code> | <code>string</code> | Trader identity: 0x... wallet address, username, trd_-prefixed trader id, bare integer traders.id, or @username. Resolved with precedence @username -> wallet -> trd_ -> integer -> username (a leading @ forces a username lookup, for all-digit usernames). Unknown identities return 404. |
| <code>conditionId</code> | <code>string</code> | Market condition_id. One timeline per (trader, market). |
| <code>limit?</code> | <code>number</code> | Maximum number of timeline events to return. Out-of-range values are clamped to 1..100.<br>**Default**: 20 |
| <code>cursor?</code> | <code>string</code> | Pagination cursor from previous response's next_cursor. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>ifNoneMatch?</code> | <code>string</code> | Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with an empty body. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.traders.getPositionTimelineById(request)`

- **OnSuccess**: <code>[ApiV1TradersPositionTimelineResponse](src/models/api-v1-traders-position-timeline-response.ts)</code>
- **OnError**: throws <code>[Traders.GetPositionTimelineByIdError](src/resources/traders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.traders.getPositionTimelineById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1TradersPositionTimelineResponse, Traders.GetPositionTimelineByIdError&gt;</code>, with `result.value` of type <code>[ApiV1TradersPositionTimelineResponse](src/models/api-v1-traders-position-timeline-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTrader(request: Traders.GetTraderRequest, options?: RequestOptions): ApiPromise&lt;ApiV1TraderResponse, Traders.GetTraderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a trader's grade (S through F), P&L, win rate, and optional strategy/category data. The path accepts either an Ethereum wallet address, a known trader username, or a trd_-prefixed trader ID emitted by this API. A wallet address this API does not track yet returns 200 with sync_status "unknown" instead of 404, so it can be polled. A value that is not a wallet address and matches no username or trader ID this API knows returns 404 not_found with error.param address; it is never echoed back as a trader address. The additive `stats.exact.total_volume` field carries a decimal string with unit, scale and basis metadata; parse it with decimal-safe arithmetic and keep the numeric twin for display. P&L and stats cover sports and esports markets only (#29830): `pnl.in_scope` (#27311) is the wallet's sports and esports record, the P&L the 0xinsider profile headlines, and `stats` counts the same markets. The wallet-wide `pnl.total`, `pnl.net_total`, `pnl.realized`, `pnl.exact`, `pnl.correction` and `stats.daily_win_rate` are deprecated and never sent since 2026-10-27; `pnl.unrealized` stays wallet-wide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.traders.getTrader({ address: "some example string" });
  // TODO: Handle 'response' of type ApiV1TraderResponse
} catch (err) {
  // TODO: Handle 'err' of type Traders.GetTraderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.traders.getTrader({ address: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1TraderResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>address</code> | <code>string</code> | Ethereum wallet address (0x...), known trader username, or trd_-prefixed trader ID emitted by this API. |
| <code>expand?</code> | <code>[Expand0XinsiderComTradersApi](src/models/expand0-xinsider-com-traders-api.ts)[]</code> | Backward-compatible alias for expand. Repeatable: strategy, categories, trust. quant_metrics is accepted and returns nothing since 2026-10-27. |
| <code>expandQuery?</code> | <code>[ExpandVariantKiupkc](src/models/expand-variant-kiupkc.ts)[]</code> | Include heavy fields and trust metadata. Repeatable: strategy, categories, trust. quant_metrics is accepted and returns nothing since 2026-10-27. |
| <code>maxAgeS?</code> | <code>number</code> | Opt into a whole-response freshness ceiling in seconds. The server returns 200 only when data_quality.status is fresh and data_quality.as_of is no older than this value; otherwise it returns 409 with error.reason=freshness_ceiling_unsatisfied. No refresh or alternate read is attempted. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>ifNoneMatch?</code> | <code>string</code> | Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with an empty body. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.traders.getTrader(request)`

- **OnSuccess**: <code>[ApiV1TraderResponse](src/models/api-v1-trader-response.ts)</code>
- **OnError**: throws <code>[Traders.GetTraderError](src/resources/traders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.traders.getTrader(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1TraderResponse, Traders.GetTraderError&gt;</code>, with `result.value` of type <code>[ApiV1TraderResponse](src/models/api-v1-trader-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTraderCategoryRecords(request: Traders.GetTraderCategoryRecordsRequest, options?: RequestOptions): ApiPromise&lt;ApiV1TraderCategoriesResponse, Traders.GetTraderCategoryRecordsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns one wallet's win record in every canonical category it has a settled market in: wins, decided (wins plus losses) and the rate, per category, busiest category first. These are the same counts the Pick of the Day holder chips carry. The Esports record also carries games: the wallet's record in each esports title it has a settled market in (LoL, CS2, Dota 2, Valorant, ...), the same per-game record the holder chips and GET /api/v1/market/{condition_id}/holders name in category_win_rate_game, with the same counts, floor and status rule; the Esports row itself stays the whole bucket, which is what a chip falls back to when a game record is thin. The basis is every settled market at any position size, which is NOT the basis of category_strengths on GET /api/v1/trader/{address}?expand=categories: that breakdown keeps the 20 USD notional floor and the entry-price rule its ranks depend on, so the two legitimately differ, in both directions. Measured on production 2026-09-22 over the 122,497 wallet-category pairs with at least 20 decided markets on both bases: the floored rate was higher in 56.5% of pairs, lower in 34.5% and equal in 9.0%, median +0.6 points, p10 -4.6, p90 +9.8, and 14.0% of pairs differ by 10 points or more. Neither rate corrects the other. The difference is not only small positions: on a 1-in-250 wallet sample the same day, admitted markets won 56.6% while markets dropped by the notional floor alone won 45.2% and markets dropped by the entry-price rule alone won 48.7%. The two tables also run on different clocks, this one rebuilt daily and that breakdown updated incrementally, so a same-day read can differ on timing alone. A category or game with fewer than min_decided_for_win_rate decided markets keeps its counts and returns win_rate null with status not_enough_data, so a caller can apply its own sample rule. A category the wallet has no settled market in is omitted entirely, and so is a game: an absent entry means no record, never a 0% record. A resolved trader with no settled market returns an empty records array (HTTP 200); an unknown address returns 404. Sports and esports only (#27311): records cover sports and esports categories only, so a wallet whose settled markets are all elsewhere returns an empty records array.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.traders.getTraderCategoryRecords({ address: "some example string" });
  // TODO: Handle 'response' of type ApiV1TraderCategoriesResponse
} catch (err) {
  // TODO: Handle 'err' of type Traders.GetTraderCategoryRecordsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.traders
  .getTraderCategoryRecords({ address: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1TraderCategoriesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>address</code> | <code>string</code> | Wallet address (0x...), username, or trd_-prefixed trader id. |
| <code>category?</code> | <code>string</code> | Filter to one canonical category, matched through the same rollup every other category surface uses: soccer, EPL and champions league all reach Soccer, every esports label folds into Esports, and football is AMERICAN football and reaches Football. A filter that reaches Esports returns the Esports record with all of its games; a game is not a filter of its own, so ask for esports and read games. A sports or esports category the wallet has no record in answers 200 with an empty records array, never 404. Sports and esports only (#27311): a category outside them, or a value that reaches no category, returns 400 bad_request with param category and names the accepted buckets. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>ifNoneMatch?</code> | <code>string</code> | Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with an empty body. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.traders.getTraderCategoryRecords(request)`

- **OnSuccess**: <code>[ApiV1TraderCategoriesResponse](src/models/api-v1-trader-categories-response.ts)</code>
- **OnError**: throws <code>[Traders.GetTraderCategoryRecordsError](src/resources/traders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.traders.getTraderCategoryRecords(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1TraderCategoriesResponse, Traders.GetTraderCategoryRecordsError&gt;</code>, with `result.value` of type <code>[ApiV1TraderCategoriesResponse](src/models/api-v1-trader-categories-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTraderContext(request: Traders.GetTraderContextRequest, options?: RequestOptions): ApiPromise&lt;ApiV1TraderContextResponse, Traders.GetTraderContextError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a single structured context object for one trader: the full trader profile (same shape as GET /api/v1/trader/{address}) plus a position_summary (sync coverage and realized/unrealized P&L rollups, with an as_of open-position freshness clock), the data_as_of freshness timestamp (the open-position data's latest /positions snapshot, else last completed sync; the snapshot advances only open positions, so resolved counts and win rate still date to the last full sync; native realized P&L follows its accounting snapshot), and a freshness_note describing the point-in-time snapshot semantics. The path accepts an Ethereum wallet address (0x...), a known trader username, or a trd_-prefixed trader ID emitted by this API. position_summary is omitted when the trader is not in the local database or native net economics is unavailable; realized fields remain numeric when present; a wallet address this API does not track yet returns 200 with sync_status 'unknown' on the nested trader (no 404), while a value that is not a wallet address and matches no username or trader ID this API knows returns 404 not_found with error.param address. Append .md to the path for the Markdown rendering.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.traders.getTraderContext({ address: "some example string" });
  // TODO: Handle 'response' of type ApiV1TraderContextResponse
} catch (err) {
  // TODO: Handle 'err' of type Traders.GetTraderContextError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.traders.getTraderContext({ address: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1TraderContextResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>address</code> | <code>string</code> | Ethereum wallet address (0x...), known trader username, or trd_-prefixed trader ID emitted by this API. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>ifNoneMatch?</code> | <code>string</code> | Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with an empty body. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.traders.getTraderContext(request)`

- **OnSuccess**: <code>[ApiV1TraderContextResponse](src/models/api-v1-trader-context-response.ts)</code>
- **OnError**: throws <code>[Traders.GetTraderContextError](src/resources/traders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.traders.getTraderContext(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1TraderContextResponse, Traders.GetTraderContextError&gt;</code>, with `result.value` of type <code>[ApiV1TraderContextResponse](src/models/api-v1-trader-context-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTraderContextMarkdown(request: Traders.GetTraderContextMarkdownRequest, options?: RequestOptions): ApiPromise&lt;string, Traders.GetTraderContextMarkdownError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a single human- and LLM-readable Markdown briefing for one trader: identity, grade, P&L, position coverage, and freshness. The path accepts an Ethereum wallet address (0x...), a known trader username, or a trd_-prefixed trader ID emitted by this API. A wallet address this API does not track yet still returns 200 with a degraded 'not yet synced' document (no 404). A value that is not a wallet address and matches no username or trader ID this API knows returns 404 not_found with error.param address, as the JSON error envelope. The Markdown variant does not emit an ETag and does not support conditional requests; use the JSON variant (drop the .md suffix) for ETag/If-None-Match handling.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.traders.getTraderContextMarkdown({ address: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Traders.GetTraderContextMarkdownError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.traders
  .getTraderContextMarkdown({ address: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>address</code> | <code>string</code> | Ethereum wallet address (0x...), known trader username, or trd_-prefixed trader ID emitted by this API. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.traders.getTraderContextMarkdown(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Traders.GetTraderContextMarkdownError](src/resources/traders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.traders.getTraderContextMarkdown(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Traders.GetTraderContextMarkdownError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTraderExportSnapshot(request: Traders.GetTraderExportSnapshotRequest, options?: RequestOptions): ApiPromise&lt;ApiV1TraderExportResponse, Traders.GetTraderExportSnapshotError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns export source-range, completeness, volume reconciliation, row-count estimate, and large-export policy for one trader. To download the full dataset programmatically, POST to this same path to submit an async export job (json | ndjson | csv), then poll the status route and follow the download route once ready.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.traders.getTraderExportSnapshot({ address: "some example string" });
  // TODO: Handle 'response' of type ApiV1TraderExportResponse
} catch (err) {
  // TODO: Handle 'err' of type Traders.GetTraderExportSnapshotError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.traders.getTraderExportSnapshot({ address: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1TraderExportResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>address</code> | <code>string</code> | Trader wallet address (0x...), known trader username-style lookup, or trd_-prefixed trader ID emitted by this API. Bare integer database IDs are not accepted. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.traders.getTraderExportSnapshot(request)`

- **OnSuccess**: <code>[ApiV1TraderExportResponse](src/models/api-v1-trader-export-response.ts)</code>
- **OnError**: throws <code>[Traders.GetTraderExportSnapshotError](src/resources/traders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.traders.getTraderExportSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1TraderExportResponse, Traders.GetTraderExportSnapshotError&gt;</code>, with `result.value` of type <code>[ApiV1TraderExportResponse](src/models/api-v1-trader-export-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTraderExportStatus(request: Traders.GetTraderExportStatusRequest, options?: RequestOptions): ApiPromise&lt;TraderExportJob, Traders.GetTraderExportStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the job resource for a submitted export: status (queued | running | cancel_requested | reconcile_required | ready | failed | expired | cancelled), terminal, next_action and poll_after_s, the lifecycle timestamps, the retention window (expires_at) and, once the file is written, data_as_of and the artifact identity. A ready job past expires_at reads expired; a queued, running or reconciling job past expires_at reads failed. Work stops at retention safe points; completion and reconciliation cannot publish ready after expiry. The failure event carries failure_reason expired_before_completion and next_action resubmit; delivery never extends retention. A running job its owner cancelled reads cancel_requested until the worker stops, then cancelled. failed, cancelled and expired jobs stay readable for 48 hours, then 404.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.traders.getTraderExportStatus({ address: "some example string", jobId: 1 });
  // TODO: Handle 'response' of type TraderExportJob
} catch (err) {
  // TODO: Handle 'err' of type Traders.GetTraderExportStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.traders
  .getTraderExportStatus({ address: "some example string", jobId: 1 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TraderExportJob
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>address</code> | <code>string</code> | Trader wallet address (0x...), known trader username-style lookup, or trd_-prefixed trader ID emitted by this API. |
| <code>jobId</code> | <code>number</code> | Export job id returned by the submit route. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.traders.getTraderExportStatus(request)`

- **OnSuccess**: <code>[TraderExportJob](src/models/trader-export-job.ts)</code>
- **OnError**: throws <code>[Traders.GetTraderExportStatusError](src/resources/traders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.traders.getTraderExportStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TraderExportJob, Traders.GetTraderExportStatusError&gt;</code>, with `result.value` of type <code>[TraderExportJob](src/models/trader-export-job.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTraderGradeAt(request: Traders.GetTraderGradeAtRequest, options?: RequestOptions): ApiPromise&lt;ApiV1TraderGradeAtResponse, Traders.GetTraderGradeAtError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Reads one trader's recorded grade at as_of from prospective visibility evidence. Before the first recorded observation, after deletion, or during a grade-transition gap, status is unknown and grade is null; a recorded ungraded trader instead has status ungraded. available_from is the first proven observation for this trader, not a claim that earlier grades can be reconstructed. observed_at is when the grade writer began the transition and published_by is the later confirmation that the row was committed, not an exact commit time. Older observations have null model_version, model_build_sha and source_observed_by; do not substitute a current grade or a dated ranking row. The requested event time, publication bounds and model provenance are separate. Use a grade only when status is graded. This is additive; the current-grade trader and leaderboard operations do not change.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.traders.getTraderGradeAt({
    address: "some example string",
    asOf: new Date(Date.UTC(2026, 8, 21, 12, 0, 0)),
  });
  // TODO: Handle 'response' of type ApiV1TraderGradeAtResponse
} catch (err) {
  // TODO: Handle 'err' of type Traders.GetTraderGradeAtError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.traders
  .getTraderGradeAt({ address: "some example string", asOf: new Date(Date.UTC(2026, 8, 21, 12, 0, 0)) })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1TraderGradeAtResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>address</code> | <code>string</code> | Wallet address (0x...), username, or trd_-prefixed trader id. |
| <code>asOf</code> | <code>Date</code> (date-time) | RFC3339 instant whose historically visible grade is requested. Future instants are refused. Send the trade or decision time, not the ranking date. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>ifNoneMatch?</code> | <code>string</code> | Conditional GET validator from a previous ETag. Matching values return 304 Not Modified with an empty body. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.traders.getTraderGradeAt(request)`

- **OnSuccess**: <code>[ApiV1TraderGradeAtResponse](src/models/api-v1-trader-grade-at-response.ts)</code>
- **OnError**: throws <code>[Traders.GetTraderGradeAtError](src/resources/traders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.traders.getTraderGradeAt(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1TraderGradeAtResponse, Traders.GetTraderGradeAtError&gt;</code>, with `result.value` of type <code>[ApiV1TraderGradeAtResponse](src/models/api-v1-trader-grade-at-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTraderPnl(request: Traders.GetTraderPnlRequest, options?: RequestOptions): ApiPromise&lt;ApiV1TraderPnlResponse, Traders.GetTraderPnlError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a trader's sports and esports daily P&L time series and pre-derived stats: entries (daily realized P&L and its running sum), period stats (all/90d/30d/7d), monthly aggregation, per-year totals, the drawdown series, series_status, and realized, which reconciles the days with the wallet's Sports P&L (pnl.in_scope.realized_pnl on GET /api/v1/trader/{address}): the days plus realized.undated_pnl equal it. A day's daily_change is the realized P&L of the wallet's sports and esports markets dated to that UTC day, the resolution day for a settled market, else the last trade day. series_status pending means the series is not computed yet; its empty sections never mean zero. A resolved trader with no sports or esports day returns an empty structured object (HTTP 200), as does a wallet that traded no sports or esports market (series_status ready, realized null, freshness_at its last completed sync; since 2026-10-29, #30589, #30657) or that trades only combos and holds no single sports or esports market (the same; since 2026-10-29, #30637); an unknown address returns 404. Optional from/to and sections bound what comes back: from/to clip the two daily series (entries, drawdown) to an inclusive UTC date window, and sections names which of the five sections the body carries. A request that sends none of the three receives the whole object and no data.view. A body built with any of them carries data.view, which names the bounds, the sections applied, the size of the full series and the last daily point before the window; a section the request excluded is absent from data, not null or empty. stats, monthly and year_totals keep their full-period definitions whatever the window says, so an economic value never changes meaning because a chart asked for seven days.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.traders.getTraderPnl({ address: "some example string" });
  // TODO: Handle 'response' of type ApiV1TraderPnlResponse
} catch (err) {
  // TODO: Handle 'err' of type Traders.GetTraderPnlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.traders.getTraderPnl({ address: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1TraderPnlResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>address</code> | <code>string</code> | Wallet address (0x...), username, or trd_-prefixed trader id. |
| <code>from?</code> | <code>string</code> | Inclusive UTC calendar-date lower bound in YYYY-MM-DD form for the daily series (entries and drawdown). Omit for the whole stored history. A value that is not a calendar date, or a from later than to, returns 400 bad_request with error.param from. Does not change stats, monthly or year_totals, which stay defined over the full history. |
| <code>to?</code> | <code>string</code> | Inclusive UTC calendar-date upper bound in YYYY-MM-DD form for the daily series (entries and drawdown). Omit for the whole stored history. A value that is not a calendar date returns 400 bad_request with error.param to. Does not change stats, monthly or year_totals. |
| <code>sections?</code> | <code>[Section](src/models/section.ts)[]</code> | Which sections of the object to return. Repeatable and comma-separated: entries, stats, monthly, year_totals, drawdown. Omit it, or send it empty, for all five. A section left out is absent from data. An unrecognized name returns 400 bad_request with error.param sections rather than being ignored, so a typo cannot look like a successful request that silently dropped the section you came for. |
| <code>sectionsQuery?</code> | <code>[Sections](src/models/sections.ts)[]</code> | Backward-compatible bracket alias for sections, for clients that emit array keys. Repeatable and comma-separated: entries, stats, monthly, year_totals, drawdown. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.traders.getTraderPnl(request)`

- **OnSuccess**: <code>[ApiV1TraderPnlResponse](src/models/api-v1-trader-pnl-response.ts)</code>
- **OnError**: throws <code>[Traders.GetTraderPnlError](src/resources/traders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.traders.getTraderPnl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1TraderPnlResponse, Traders.GetTraderPnlError&gt;</code>, with `result.value` of type <code>[ApiV1TraderPnlResponse](src/models/api-v1-trader-pnl-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getWhaleDatasetStatus(request: Traders.GetWhaleDatasetStatusRequest, options?: RequestOptions): ApiPromise&lt;WhaleDatasetJob, Traders.GetWhaleDatasetStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Read queued, running, cancel_requested, ready, failed, reconcile_required, expired or cancelled. Poll only while next_action is poll, after poll_after_s. Ready manifests contain count, content and compressed SHA-256, schema, filters, source, horizon, expiry and replay continuation. Deltas do not retain the finite time filter and can repeat rows; deduplicate by wt_ ID (payload.whale_alert_id when not expanded). This is an insertion feed, not update/delete CDC. Paid export scope; jobs are private to the credential owner. Shares the 20/day owner export quota and fair worker admission with trader exports; datasets also have a combined 5/hour quota. Three worker attempts, 24-hour retention, no partial download; cancellation consumes its reservation. Coverage is whale alerts, not all provider fills.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.traders.getWhaleDatasetStatus({ jobId: 1 });
  // TODO: Handle 'response' of type WhaleDatasetJob
} catch (err) {
  // TODO: Handle 'err' of type Traders.GetWhaleDatasetStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.traders.getWhaleDatasetStatus({ jobId: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type WhaleDatasetJob
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobId</code> | <code>number</code> | Dataset job ID returned by submit; another owner or a trader export returns 404. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.traders.getWhaleDatasetStatus(request)`

- **OnSuccess**: <code>[WhaleDatasetJob](src/models/whale-dataset-job.ts)</code>
- **OnError**: throws <code>[Traders.GetWhaleDatasetStatusError](src/resources/traders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.traders.getWhaleDatasetStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;WhaleDatasetJob, Traders.GetWhaleDatasetStatusError&gt;</code>, with `result.value` of type <code>[WhaleDatasetJob](src/models/whale-dataset-job.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>submitTraderExport(request: Traders.SubmitTraderExportRequest, options?: RequestOptions): ApiPromise&lt;TraderExportJob, Traders.SubmitTraderExportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Queues an async export of the trader's full dataset in the requested format (json default, ndjson, or csv) and returns the job resource. Poll the status route at poll_after_s until terminal is true, then follow the download route while status is 'ready' (until expires_at, 24 hours from submit). Reuse: without fresh=true, a live job for the same trader and format inside its retention window (queued, running, reconcile_required or ready) is returned with 200 instead of a new one, except a job its owner asked to cancel, which is never reused; its data_as_of says what its file is a snapshot of. With fresh=true only a queued job (which has not started reading) is reused; a running, reconciling or ready job is left alone and a new job is reserved, which consumes quota like any new job. Both decisions run under one per-account lock, so two concurrent submits cannot both reserve when one would have reused the other. Quotas are the per-user daily and per-address hourly export caps, keyed on the API key owner so an API key never widens its owner's quota. New full exports select one database read generation before delivery. JSON and NDJSON add export_metadata.generation (id, selected_at, consistency=repeatable_read, source_watermarks for positions, native P&L, categories and all matching trades), position_generation, provider_observations (provider values and observation/revision metadata), category_data_as_of, pnl_date_from/to, pnl_rows, pnl_row_limit (3650), markets_rows, markets_row_limit (50000), summary_basis and trades_basis. Summary counts cover all stored markets; the markets section retains its existing latest-activity 50000-row limit and P&L its earliest-3650-days limit. These are database consistency and section coverage facts, not a claim that providers observed every section simultaneously. CSV appends export_generation, export_selected_at and export_consistency columns. Downloaded objects also expose x-amz-meta-export-generation, x-amz-meta-export-selected-at, x-amz-meta-export-consistency, x-amz-meta-export-trades and x-amz-meta-export-provenance headers, including empty CSV files. Historical artifacts remain unchanged. Select CSV columns by name; JSON/NDJSON readers may ignore the additive fields. A read exceeding 600 seconds or an uncompressed artifact exceeding 2 GiB fails without publishing a partial file.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.traders.submitTraderExport({ address: "some example string" });
  // TODO: Handle 'response' of type TraderExportJob
} catch (err) {
  // TODO: Handle 'err' of type Traders.SubmitTraderExportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.traders.submitTraderExport({ address: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TraderExportJob
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>address</code> | <code>string</code> | Trader wallet address (0x...), known trader username-style lookup, or trd_-prefixed trader ID emitted by this API. |
| <code>format?</code> | <code>[Format](src/models/format.ts)</code> | Output serialization. json = full envelope document (default); ndjson = full envelope as line 1 then one trade object per line; csv = flat trades rows only.<br>**Default**: "json" |
| <code>fresh?</code> | <code>boolean</code> | true: do not reuse a finished, running or reconciling job; only a queued job is reused, so the file is a snapshot read after this submit. Consumes quota when nothing is queued. Default false.<br>**Default**: false |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.traders.submitTraderExport(request)`

- **OnSuccess**: <code>[TraderExportJob](src/models/trader-export-job.ts)</code>
- **OnError**: throws <code>[Traders.SubmitTraderExportError](src/resources/traders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.traders.submitTraderExport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TraderExportJob, Traders.SubmitTraderExportError&gt;</code>, with `result.value` of type <code>[TraderExportJob](src/models/trader-export-job.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>submitWhaleDataset(request: Traders.SubmitWhaleDatasetRequest, options?: RequestOptions): ApiPromise&lt;WhaleDatasetJob, Traders.SubmitWhaleDatasetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Extract at most 1,000,000 rows and 256 MiB uncompressed; exceeding either bound fails the job and publishes no partial file. Window and filters freeze on admission; rows and source facts freeze on one worker database snapshot. NDJSON uses exact decimal strings, with no current grade or market enrichment. The manifest checkpoint includes already committed arrivals after to plus later/open writers, with intentional overlap. Paid export scope; jobs are private to the credential owner. Shares the 20/day owner export quota and fair worker admission with trader exports; datasets also have a combined 5/hour quota. Three worker attempts, 24-hour retention, no partial download; cancellation consumes its reservation. Coverage is whale alerts, not all provider fills. Sports and esports markets only (#27430): trades on any other market are left out of the file, and a condition_id naming such a market returns 404 not_found with error.reason market_out_of_scope before any job is reserved.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.traders.submitWhaleDataset({
    body: { from: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)), to: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)) },
  });
  // TODO: Handle 'response' of type WhaleDatasetJob
} catch (err) {
  // TODO: Handle 'err' of type Traders.SubmitWhaleDatasetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.traders
  .submitWhaleDataset({
    body: { from: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)), to: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)) },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type WhaleDatasetJob
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[ApiV1DatasetsWhaleTradesRequest](src/models/api-v1-datasets-whale-trades-request.ts)</code> | Finite past [from, to) window up to 31 days, with optional stable source filters. Identical live normalized requests reuse their job without another reservation. A failed or expired job can be resubmitted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.traders.submitWhaleDataset(request)`

- **OnSuccess**: <code>[WhaleDatasetJob](src/models/whale-dataset-job.ts)</code>
- **OnError**: throws <code>[Traders.SubmitWhaleDatasetError](src/resources/traders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.traders.submitWhaleDataset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;WhaleDatasetJob, Traders.SubmitWhaleDatasetError&gt;</code>, with `result.value` of type <code>[WhaleDatasetJob](src/models/whale-dataset-job.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## UsageApi

> Source: [UsageApi](src/resources/usage-api.ts)

<details>
<summary><code>getUsage(request?: UsageApi.GetUsageRequest, options?: RequestOptions): ApiPromise&lt;Usage, UsageApi.GetUsageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the authenticated caller sliding-window request budget, UTC-day usage and monthly quota. This control-plane endpoint remains available for a valid credential after paid data access lapses and does not increment the primary Redis rate-limit counter, monthly quota or API usage table; it shares a separate 100 reads/minute per-user inspection bucket with GET /api/v1/me. UTC-day totals use finalized quarter-hour rollups plus the disjoint raw interval through request time; unavailable rollup progress returns an error. Late accounting records retain their original UTC day when closed-period usage is read or the monthly budget is rebuilt. Current periods reflect persisted records and remain provisional; quota limits, prices and response fields are unchanged.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.usageApi.getUsage();
  // TODO: Handle 'response' of type Usage
} catch (err) {
  // TODO: Handle 'err' of type UsageApi.GetUsageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.usageApi.getUsage().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Usage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.usageApi.getUsage(request)`

- **OnSuccess**: <code>[Usage](src/models/usage.ts)</code>
- **OnError**: throws <code>[UsageApi.GetUsageError](src/resources/usage-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.usageApi.getUsage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Usage, UsageApi.GetUsageError&gt;</code>, with `result.value` of type <code>[Usage](src/models/usage.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Webhooks

> Source: [Webhooks](src/resources/webhooks.ts)

<details>
<summary><code>activateWebhookSecret(request: Webhooks.ActivateWebhookSecretRequest, options?: RequestOptions): ApiPromise&lt;ApiV1WebhooksRotateSecretActivateResponse, Webhooks.ActivateWebhookSecretError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Promotes the prepared signing secret to current, returns it once, and signs every delivery with both the new and previous secrets for one hour. Call retire after the receiver has completed its rollout. The current secret remains available through the existing immediate rotate-secret route for emergency replacement.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.activateWebhookSecret({
    id: 1,
    idempotencyKey: "wh_idem_01HX7Y9ZQ4K7Z0Q2E4N6A8C1BF",
  });
  // TODO: Handle 'response' of type ApiV1WebhooksRotateSecretActivateResponse
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.ActivateWebhookSecretError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks
  .activateWebhookSecret({ id: 1, idempotencyKey: "wh_idem_01HX7Y9ZQ4K7Z0Q2E4N6A8C1BF" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1WebhooksRotateSecretActivateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Webhook endpoint id owned by the authenticated API key user. |
| <code>idempotencyKey?</code> | <code>string</code> | Optional safe-retry key. Reuse the same value only when retrying the exact same mutation request body; a different body returns 422 and an in-flight matching request returns 409. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.activateWebhookSecret(request)`

- **OnSuccess**: <code>[ApiV1WebhooksRotateSecretActivateResponse](src/models/api-v1-webhooks-rotate-secret-activate-response.ts)</code>
- **OnError**: throws <code>[Webhooks.ActivateWebhookSecretError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.activateWebhookSecret(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1WebhooksRotateSecretActivateResponse, Webhooks.ActivateWebhookSecretError&gt;</code>, with `result.value` of type <code>[ApiV1WebhooksRotateSecretActivateResponse](src/models/api-v1-webhooks-rotate-secret-activate-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createWebhook(request: Webhooks.CreateWebhookRequestParams, options?: RequestOptions): ApiPromise&lt;ApiV1WebhooksResponseWithoutHasMore, Webhooks.CreateWebhookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a pending HTTPS webhook destination. The response includes one-time signing_secret and verification.token values. Deliveries are not sent until the endpoint is verified, and verification requires the destination to answer 2xx to a signed webhook.verification challenge (see POST /api/v1/webhooks/{id}/verify). The subscribable event_types and their data payload shapes are described by GET /api/v1/webhooks/events; the per-endpoint delivery log is GET /api/v1/webhooks/{id}/deliveries. Export lifecycle event types (export_job_ready, export_job_failed, export_job_expired, export_job_cancelled) are delivered only to the API-key account that created the export and contain no download URL; use the authorized export status and download routes. Four subscribable event types are Pro-only and only deliver to API keys on an active Pro subscription. whale_trades_inserted is one of them, gated by the same SubscriberScope::InsiderOnly mechanism as the other three (each type carries its own LiveEventContract entry; they share the scope value). The other three: wallet_grade_changed (data: wallet, trader_id, old_grade, new_grade, direction (upgrade|downgrade), skill_index, final_score, date) fires on a Pass-2 grade transition; insider_radar_flag_raised (data: trade_id, wallet, trader_id, condition_id, suspicion_score, track, side (yes|no), size, price) fires the first time a trade's suspicion score crosses the radar flag threshold; sharp_money_flow_detected (data: condition_id, net_flow_usd, abs_net_flow_usd, dominant_side (yes|no), grade_floor (S|A|B|C|D|F), whale_trade_count, window) fires when a scheduled scanner detects ranked-trader net flow crossing a threshold (up or down) on a market, and smart_money_flow_detected is its deprecated spelling of the same event. live_sports_updated (data: event_slug, game_id, league, version, changed, observed_at, published_at, status, period, clock, live, ended, scores, series_format, snapshot_url) is ungated and fires as a bounded per-game pulse when a live game's scores, status, period or live/ended state moves: at most one delivery per game per 20 seconds, with a live or ended transition exempt from that interval, and the game clock alone never firing one. version is a durable per-game ordinal, changed lists the material fields that moved since that game's previous delivered pulse, and snapshot_url is where to re-read the whole game after a gap. Delivery signing: each delivery request carries one or more HMAC-SHA256 signatures in the x-0xinsider-signature header as comma-separated v1= candidates. During staged rotation, the current and previous signing secrets are both signed for one hour; while 0xinsider rotates the key every signing secret is derived from, each also signs under the previous key, so the secret you hold keeps verifying. Up to four candidates; accept any valid candidate. Each candidate is HMAC-SHA256(signing_secret, "."). The signed is sent separately as x-0xinsider-timestamp (unix seconds). To verify a delivery: read x-0xinsider-timestamp, reject it if it differs from the current time by more than 300 seconds, recompute each candidate over "." with the active secrets, and compare using a constant-time comparison. Each delivery also carries x-0xinsider-event-id, x-0xinsider-event-type, x-0xinsider-delivery-id, and x-0xinsider-delivery-attempt headers. Retries and disabling: ordinary transient delivery failures use stable jitter between half and the existing 60, 120, 240, 480, 960, 1920 and 3600-second upper bounds (retry_policy.retry_horizon_seconds = 7380); on 408, 429, or 5xx, a valid Retry-After delta-seconds or HTTP-date replaces that one wait and is clamped to 60–3600 seconds, while missing, malformed, past, or non-retryable-response hints use the ordinary schedule. The delivery still has eight attempts (retry_policy.max_attempts), and an eighth failure becomes dead_letter.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.createWebhook({
    idempotencyKey: "wh_idem_01HX7Y9ZQ4K7Z0Q2E4N6A8C1BF",
    body: {
      name: "Production webhook",
      url: "https://example.com/0xinsider/webhook",
      eventTypes: [WebhookEventType.WhaleTradesInserted],
    },
  });
  // TODO: Handle 'response' of type ApiV1WebhooksResponseWithoutHasMore
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.CreateWebhookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks
  .createWebhook({
    idempotencyKey: "wh_idem_01HX7Y9ZQ4K7Z0Q2E4N6A8C1BF",
    body: {
      name: "Production webhook",
      url: "https://example.com/0xinsider/webhook",
      eventTypes: [WebhookEventType.WhaleTradesInserted],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1WebhooksResponseWithoutHasMore
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>idempotencyKey?</code> | <code>string</code> | Optional safe-retry key. Reuse the same value only when retrying the exact same mutation request body; a different body returns 422 and an in-flight matching request returns 409. |
| <code>body</code> | <code>[CreateWebhookRequest](src/models/create-webhook-request.ts)</code> | Webhook destination to create. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.createWebhook(request)`

- **OnSuccess**: <code>[ApiV1WebhooksResponseWithoutHasMore](src/models/api-v1-webhooks-response-without-has-more.ts)</code>
- **OnError**: throws <code>[Webhooks.CreateWebhookError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.createWebhook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1WebhooksResponseWithoutHasMore, Webhooks.CreateWebhookError&gt;</code>, with `result.value` of type <code>[ApiV1WebhooksResponseWithoutHasMore](src/models/api-v1-webhooks-response-without-has-more.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createWebhookVerificationAttempt(request: Webhooks.CreateWebhookVerificationAttemptRequestParams, options?: RequestOptions): ApiPromise&lt;ApiV1WebhooksVerificationAttemptsResponse, Webhooks.CreateWebhookVerificationAttemptError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Additive asynchronous consent flow; the legacy POST /verify keeps its synchronous 200/422 behavior and retry policy. Commits one durable attempt and returns 202 without awaiting DNS or the receiver. Send the original verification_token. Optional Idempotency-Key replays the original admission response for the same endpoint/token identity; a changed request returns 422 and an in-flight matching key returns 409. Different keys for the same token revision recover the same attempt, including terminal attempts, without new receiver work. Poll status_url for current state; 202 is admission, not activation. A supervised worker sends the existing signed webhook.verification body with an additional verification_attempt_id and x-0xinsider-verification-attempt header, stable across at-least-once retries. Verify the timestamp/raw-body HMAC and answer 2xx. DNS is public-address-pinned; redirects and proxies are refused and response bodies are not read. Timeout/transport/429/5xx failures retry at most 4 attempts, with 5/15/45-second waits, until the earlier token deadline or 15-minute horizon. Other receiver statuses and URL/security refusals are terminal. Activation requires current owner eligibility, endpoint/token/URL/signing identity, unexpired attempt/token and valid lease. Configuration changes or disable/delete cancel obsolete work. Terminal ciphertext is erased; status exposes no token, signing secret, address or receiver body. History is available for 7 days.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.createWebhookVerificationAttempt({
    id: 1,
    idempotencyKey: "wh_idem_01HX7Y9ZQ4K7Z0Q2E4N6A8C1BF",
    body: { verificationToken: "whv_example" },
  });
  // TODO: Handle 'response' of type ApiV1WebhooksVerificationAttemptsResponse
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.CreateWebhookVerificationAttemptError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks
  .createWebhookVerificationAttempt({
    id: 1,
    idempotencyKey: "wh_idem_01HX7Y9ZQ4K7Z0Q2E4N6A8C1BF",
    body: { verificationToken: "whv_example" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1WebhooksVerificationAttemptsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Webhook endpoint id owned by the authenticated API key user. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>idempotencyKey?</code> | <code>string</code> | Optional safe-retry key. Reuse the same value only when retrying the exact same mutation request body; a different body returns 422 and an in-flight matching request returns 409. |
| <code>body</code> | <code>[CreateWebhookVerificationAttemptRequest](src/models/create-webhook-verification-attempt-request.ts)</code> | Original verification token; never use the signing secret here. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.createWebhookVerificationAttempt(request)`

- **OnSuccess**: <code>[ApiV1WebhooksVerificationAttemptsResponse](src/models/api-v1-webhooks-verification-attempts-response.ts)</code>
- **OnError**: throws <code>[Webhooks.CreateWebhookVerificationAttemptError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.createWebhookVerificationAttempt(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1WebhooksVerificationAttemptsResponse, Webhooks.CreateWebhookVerificationAttemptError&gt;</code>, with `result.value` of type <code>[ApiV1WebhooksVerificationAttemptsResponse](src/models/api-v1-webhooks-verification-attempts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteWebhook(request: Webhooks.DeleteWebhookRequest, options?: RequestOptions): ApiPromise&lt;ApiV1WebhooksResponseWithoutHasMore, Webhooks.DeleteWebhookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Soft-deletes a webhook destination owned by the authenticated API key user. Existing delivery audit rows remain retained.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.deleteWebhook({
    id: 1,
    idempotencyKey: "wh_idem_01HX7Y9ZQ4K7Z0Q2E4N6A8C1BF",
  });
  // TODO: Handle 'response' of type ApiV1WebhooksResponseWithoutHasMore
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.DeleteWebhookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks
  .deleteWebhook({ id: 1, idempotencyKey: "wh_idem_01HX7Y9ZQ4K7Z0Q2E4N6A8C1BF" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1WebhooksResponseWithoutHasMore
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Webhook endpoint id owned by the authenticated API key user. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>idempotencyKey?</code> | <code>string</code> | Optional safe-retry key. Reuse the same value only when retrying the exact same mutation request body; a different body returns 422 and an in-flight matching request returns 409. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.deleteWebhook(request)`

- **OnSuccess**: <code>[ApiV1WebhooksResponseWithoutHasMore](src/models/api-v1-webhooks-response-without-has-more.ts)</code>
- **OnError**: throws <code>[Webhooks.DeleteWebhookError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.deleteWebhook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1WebhooksResponseWithoutHasMore, Webhooks.DeleteWebhookError&gt;</code>, with `result.value` of type <code>[ApiV1WebhooksResponseWithoutHasMore](src/models/api-v1-webhooks-response-without-has-more.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getWebhook(request: Webhooks.GetWebhookRequest, options?: RequestOptions): ApiPromise&lt;ApiV1WebhooksResponseWithoutHasMore, Webhooks.GetWebhookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns one webhook destination owned by the authenticated API key user.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.getWebhook({ id: 1 });
  // TODO: Handle 'response' of type ApiV1WebhooksResponseWithoutHasMore
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.GetWebhookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks.getWebhook({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1WebhooksResponseWithoutHasMore
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Webhook endpoint id owned by the authenticated API key user. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.getWebhook(request)`

- **OnSuccess**: <code>[ApiV1WebhooksResponseWithoutHasMore](src/models/api-v1-webhooks-response-without-has-more.ts)</code>
- **OnError**: throws <code>[Webhooks.GetWebhookError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.getWebhook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1WebhooksResponseWithoutHasMore, Webhooks.GetWebhookError&gt;</code>, with `result.value` of type <code>[ApiV1WebhooksResponseWithoutHasMore](src/models/api-v1-webhooks-response-without-has-more.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getWebhookVerificationAttempt(request: Webhooks.GetWebhookVerificationAttemptRequest, options?: RequestOptions): ApiPromise&lt;ApiV1WebhooksVerificationAttemptsResponse, Webhooks.GetWebhookVerificationAttemptError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Fresh primary-database status for one attempt owned by the authenticated account and webhook. queued/running means consent is pending; only verified activates the unchanged endpoint after receiver 2xx. failed/cancelled/expired are terminal. Polling never issues a challenge or restarts work. At expiry the read reports expired immediately, even before the worker persists expiry. A missing, deleted or cross-owner endpoint/attempt returns 404. Outcomes and actual HTTP status are sanitized; no token, ciphertext, signing secret, destination address or receiver response body is returned. Terminal history is retained for 7 days.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.getWebhookVerificationAttempt({
    id: 1,
    attemptId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type ApiV1WebhooksVerificationAttemptsResponse
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.GetWebhookVerificationAttemptError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks
  .getWebhookVerificationAttempt({ id: 1, attemptId: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1WebhooksVerificationAttemptsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Webhook endpoint id owned by the authenticated API key user. |
| <code>attemptId</code> | <code>string</code> | Verification attempt UUID returned by admission. Must belong to this webhook and account. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.getWebhookVerificationAttempt(request)`

- **OnSuccess**: <code>[ApiV1WebhooksVerificationAttemptsResponse](src/models/api-v1-webhooks-verification-attempts-response.ts)</code>
- **OnError**: throws <code>[Webhooks.GetWebhookVerificationAttemptError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.getWebhookVerificationAttempt(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1WebhooksVerificationAttemptsResponse, Webhooks.GetWebhookVerificationAttemptError&gt;</code>, with `result.value` of type <code>[ApiV1WebhooksVerificationAttemptsResponse](src/models/api-v1-webhooks-verification-attempts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listWebhookDeliveries(request: Webhooks.ListWebhookDeliveriesRequest, options?: RequestOptions): ApiPromise&lt;ApiV1WebhooksDeliveriesResponse, Webhooks.ListWebhookDeliveriesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Recent delivery attempts for one webhook destination owned by the authenticated API key user, newest first, with opaque cursor pagination. Returns 404 (identical to an unknown id) when the endpoint is not owned by the caller, so a non-owner cannot tell an owned-but-empty log apart from someone else's endpoint. Delivery rows omit the request body and signing secret. next_attempt_at is when a pending or retry delivery is next attempted; retry_schedule_reason says whether the queue is following receiver_retry_after, transient_failure, permanent_or_auth_failure, manual_redelivery, or configuration_changed; both are null while an attempt is in flight and once the delivery is delivered or dead_letter. A delivery keeps the existing eight-attempt budget, endpoint failure budget, fairness limits, and ordinary 7380-second upper-bound schedule; see POST /api/v1/webhooks for the bounded Retry-After policy. Resend a dead_letter delivery with POST /api/v1/webhooks/{id}/deliveries/{delivery_id}/redeliver.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.listWebhookDeliveries({ id: 1 });
  // TODO: Handle 'response' of type ApiV1WebhooksDeliveriesResponse
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.ListWebhookDeliveriesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks.listWebhookDeliveries({ id: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1WebhooksDeliveriesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Webhook endpoint id owned by the authenticated API key user. |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor returned as next_cursor by a prior response. Omit to fetch the newest page. |
| <code>limit?</code> | <code>number</code> | Maximum delivery rows to return per page. Out-of-range values are clamped to 1..100.<br>**Default**: 20 |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.listWebhookDeliveries(request)`

- **OnSuccess**: <code>[ApiV1WebhooksDeliveriesResponse](src/models/api-v1-webhooks-deliveries-response.ts)</code>
- **OnError**: throws <code>[Webhooks.ListWebhookDeliveriesError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.listWebhookDeliveries(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1WebhooksDeliveriesResponse, Webhooks.ListWebhookDeliveriesError&gt;</code>, with `result.value` of type <code>[ApiV1WebhooksDeliveriesResponse](src/models/api-v1-webhooks-deliveries-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listWebhookEvents(request?: Webhooks.ListWebhookEventsRequest, options?: RequestOptions): ApiPromise&lt;ApiV1WebhooksEventsResponse, Webhooks.ListWebhookEventsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Self-describing catalog of every webhook event type: its description, data payload shape, and whether it is active (has a firing producer) or dormant (subscribable but not yet delivered; no event type is dormant today). The catalog is identical for every authenticated key and exposes no owner-scoped data. Pro-only event types (large_trades_inserted, whale_trades_inserted, wallet_grade_changed, suspicious_trade_flagged, insider_radar_flag_raised, sharp_money_flow_detected, smart_money_flow_detected) appear in the catalog but only deliver to API keys on an active Pro subscription. Export lifecycle event types (export_job_ready, export_job_failed, export_job_expired, export_job_cancelled) are owner-scoped to the API-key account that created the export and contain no download URL; use the authorized export status and download routes.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.listWebhookEvents();
  // TODO: Handle 'response' of type ApiV1WebhooksEventsResponse
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.ListWebhookEventsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks.listWebhookEvents().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1WebhooksEventsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.listWebhookEvents(request)`

- **OnSuccess**: <code>[ApiV1WebhooksEventsResponse](src/models/api-v1-webhooks-events-response.ts)</code>
- **OnError**: throws <code>[Webhooks.ListWebhookEventsError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.listWebhookEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1WebhooksEventsResponse, Webhooks.ListWebhookEventsError&gt;</code>, with `result.value` of type <code>[ApiV1WebhooksEventsResponse](src/models/api-v1-webhooks-events-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listWebhooks(request?: Webhooks.ListWebhooksRequest, options?: RequestOptions): ApiPromise&lt;ApiV1WebhooksResponse, Webhooks.ListWebhooksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns webhook destinations owned by the authenticated API key user. Deleted endpoints are omitted; an endpoint paused with PATCH or disabled after consecutive failures is listed with status disabled. Subscribable event_types and their payload shapes are described by GET /api/v1/webhooks/events. Export lifecycle event types (export_job_ready, export_job_failed, export_job_expired, export_job_cancelled) are delivered only to the API-key account that created the export and contain no download URL; use the authorized export status and download routes. Four subscribable event types are Pro-only and only deliver to API keys on an active Pro subscription. whale_trades_inserted is one of them, gated by the same SubscriberScope::InsiderOnly mechanism as the other three (each type carries its own LiveEventContract entry; they share the scope value). The other three: wallet_grade_changed (data: wallet, trader_id, old_grade, new_grade, direction (upgrade|downgrade), skill_index, final_score, date) fires on a Pass-2 grade transition; insider_radar_flag_raised (data: trade_id, wallet, trader_id, condition_id, suspicion_score, track, side (yes|no), size, price) fires the first time a trade's suspicion score crosses the radar flag threshold; sharp_money_flow_detected (data: condition_id, net_flow_usd, abs_net_flow_usd, dominant_side (yes|no), grade_floor (S|A|B|C|D|F), whale_trade_count, window) fires when a scheduled scanner detects ranked-trader net flow crossing a threshold (up or down) on a market, and smart_money_flow_detected is its deprecated spelling of the same event. live_sports_updated (data: event_slug, game_id, league, version, changed, observed_at, published_at, status, period, clock, live, ended, scores, series_format, snapshot_url) is ungated and fires as a bounded per-game pulse when a live game's scores, status, period or live/ended state moves: at most one delivery per game per 20 seconds, with a live or ended transition exempt from that interval, and the game clock alone never firing one. version is a durable per-game ordinal, changed lists the material fields that moved since that game's previous delivered pulse, and snapshot_url is where to re-read the whole game after a gap.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.listWebhooks();
  // TODO: Handle 'response' of type ApiV1WebhooksResponse
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.ListWebhooksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks.listWebhooks().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1WebhooksResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.listWebhooks(request)`

- **OnSuccess**: <code>[ApiV1WebhooksResponse](src/models/api-v1-webhooks-response.ts)</code>
- **OnError**: throws <code>[Webhooks.ListWebhooksError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.listWebhooks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1WebhooksResponse, Webhooks.ListWebhooksError&gt;</code>, with `result.value` of type <code>[ApiV1WebhooksResponse](src/models/api-v1-webhooks-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>prepareWebhookSecret(request: Webhooks.PrepareWebhookSecretRequest, options?: RequestOptions): ApiPromise&lt;ApiV1WebhooksRotateSecretPrepareResponse, Webhooks.PrepareWebhookSecretError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a pending signing secret while the current secret remains active. Deploy the returned one-time signing_secret to the receiver before calling activate. The response exposes secret_rotation.status=pending; an existing pending secret is returned again so a lost response can be recovered safely.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.prepareWebhookSecret({
    id: 1,
    idempotencyKey: "wh_idem_01HX7Y9ZQ4K7Z0Q2E4N6A8C1BF",
  });
  // TODO: Handle 'response' of type ApiV1WebhooksRotateSecretPrepareResponse
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.PrepareWebhookSecretError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks
  .prepareWebhookSecret({ id: 1, idempotencyKey: "wh_idem_01HX7Y9ZQ4K7Z0Q2E4N6A8C1BF" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1WebhooksRotateSecretPrepareResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Webhook endpoint id owned by the authenticated API key user. |
| <code>idempotencyKey?</code> | <code>string</code> | Optional safe-retry key. Reuse the same value only when retrying the exact same mutation request body; a different body returns 422 and an in-flight matching request returns 409. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.prepareWebhookSecret(request)`

- **OnSuccess**: <code>[ApiV1WebhooksRotateSecretPrepareResponse](src/models/api-v1-webhooks-rotate-secret-prepare-response.ts)</code>
- **OnError**: throws <code>[Webhooks.PrepareWebhookSecretError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.prepareWebhookSecret(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1WebhooksRotateSecretPrepareResponse, Webhooks.PrepareWebhookSecretError&gt;</code>, with `result.value` of type <code>[ApiV1WebhooksRotateSecretPrepareResponse](src/models/api-v1-webhooks-rotate-secret-prepare-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>redeliverWebhookDelivery(request: Webhooks.RedeliverWebhookDeliveryRequest, options?: RequestOptions): ApiPromise&lt;ApiV1WebhooksDeliveriesRedeliverResponse, Webhooks.RedeliverWebhookDeliveryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns one dead_letter delivery to the delivery queue with a fresh attempt budget: status becomes pending, attempt_count resets to 0, and next_attempt_at is now, so the delivery worker claims it like any queued delivery, under the same per-owner and per-origin concurrency limits. Use it after a failed delivery exhausts its retries, or after re-enabling an endpoint whose queued deliveries were dead-lettered when it was disabled: PATCH /api/v1/webhooks/{id} {"enabled": true} resends nothing by itself. The resend is signed with the endpoint's current signing secret and sent to its current URL, and keeps the delivery's event_id and idempotency-key header, so a receiver that already processed the event can deduplicate it; x-0xinsider-delivery-attempt starts again at 1. last_response_status and last_error keep the previous failure until the next attempt records its own. Returns 409 when the delivery is already delivered or still queued (pending, retry, or processing), or when the endpoint would not receive it (disabled, not verified, or no longer subscribed to the delivery's event_type); error.message names the step that lets the same request succeed. Returns 404 for an endpoint or delivery the caller does not own, including a delivery removed by the seven-day retention of delivered and dead_letter history.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.redeliverWebhookDelivery({
    id: 1,
    deliveryId: 1,
    idempotencyKey: "wh_idem_01HX7Y9ZQ4K7Z0Q2E4N6A8C1BF",
  });
  // TODO: Handle 'response' of type ApiV1WebhooksDeliveriesRedeliverResponse
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.RedeliverWebhookDeliveryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks
  .redeliverWebhookDelivery({ id: 1, deliveryId: 1, idempotencyKey: "wh_idem_01HX7Y9ZQ4K7Z0Q2E4N6A8C1BF" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1WebhooksDeliveriesRedeliverResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Webhook endpoint id owned by the authenticated API key user. |
| <code>deliveryId</code> | <code>number</code> | Delivery id from GET /api/v1/webhooks/{id}/deliveries. It must belong to the webhook endpoint named by id. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>idempotencyKey?</code> | <code>string</code> | Optional safe-retry key. Reuse the same value only when retrying the exact same mutation request body; a different body returns 422 and an in-flight matching request returns 409. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.redeliverWebhookDelivery(request)`

- **OnSuccess**: <code>[ApiV1WebhooksDeliveriesRedeliverResponse](src/models/api-v1-webhooks-deliveries-redeliver-response.ts)</code>
- **OnError**: throws <code>[Webhooks.RedeliverWebhookDeliveryError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.redeliverWebhookDelivery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1WebhooksDeliveriesRedeliverResponse, Webhooks.RedeliverWebhookDeliveryError&gt;</code>, with `result.value` of type <code>[ApiV1WebhooksDeliveriesRedeliverResponse](src/models/api-v1-webhooks-deliveries-redeliver-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retireWebhookSecret(request: Webhooks.RetireWebhookSecretRequest, options?: RequestOptions): ApiPromise&lt;ApiV1WebhooksRotateSecretRetireResponse, Webhooks.RetireWebhookSecretError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Ends the one-hour dual-signature overlap and removes the previous signing secret from future delivery authorization. Call this after the receiver accepts the activated secret. The operation is idempotent and does not return signing_secret.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.retireWebhookSecret({
    id: 1,
    idempotencyKey: "wh_idem_01HX7Y9ZQ4K7Z0Q2E4N6A8C1BF",
  });
  // TODO: Handle 'response' of type ApiV1WebhooksRotateSecretRetireResponse
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.RetireWebhookSecretError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks
  .retireWebhookSecret({ id: 1, idempotencyKey: "wh_idem_01HX7Y9ZQ4K7Z0Q2E4N6A8C1BF" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1WebhooksRotateSecretRetireResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Webhook endpoint id owned by the authenticated API key user. |
| <code>idempotencyKey?</code> | <code>string</code> | Optional safe-retry key. Reuse the same value only when retrying the exact same mutation request body; a different body returns 422 and an in-flight matching request returns 409. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.retireWebhookSecret(request)`

- **OnSuccess**: <code>[ApiV1WebhooksRotateSecretRetireResponse](src/models/api-v1-webhooks-rotate-secret-retire-response.ts)</code>
- **OnError**: throws <code>[Webhooks.RetireWebhookSecretError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.retireWebhookSecret(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1WebhooksRotateSecretRetireResponse, Webhooks.RetireWebhookSecretError&gt;</code>, with `result.value` of type <code>[ApiV1WebhooksRotateSecretRetireResponse](src/models/api-v1-webhooks-rotate-secret-retire-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rotateWebhookSecret(request: Webhooks.RotateWebhookSecretRequest, options?: RequestOptions): ApiPromise&lt;ApiV1WebhooksRotateSecretResponse, Webhooks.RotateWebhookSecretError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Rotates the endpoint signing secret and returns the new signing_secret once in the response. Returns 409 with error.reason=webhook_delivery_in_progress while a live delivery freezes the current signing nonce; retry after it completes.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.rotateWebhookSecret({
    id: 1,
    idempotencyKey: "wh_idem_01HX7Y9ZQ4K7Z0Q2E4N6A8C1BF",
  });
  // TODO: Handle 'response' of type ApiV1WebhooksRotateSecretResponse
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.RotateWebhookSecretError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks
  .rotateWebhookSecret({ id: 1, idempotencyKey: "wh_idem_01HX7Y9ZQ4K7Z0Q2E4N6A8C1BF" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1WebhooksRotateSecretResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Webhook endpoint id owned by the authenticated API key user. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>idempotencyKey?</code> | <code>string</code> | Optional safe-retry key. Reuse the same value only when retrying the exact same mutation request body; a different body returns 422 and an in-flight matching request returns 409. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.rotateWebhookSecret(request)`

- **OnSuccess**: <code>[ApiV1WebhooksRotateSecretResponse](src/models/api-v1-webhooks-rotate-secret-response.ts)</code>
- **OnError**: throws <code>[Webhooks.RotateWebhookSecretError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.rotateWebhookSecret(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1WebhooksRotateSecretResponse, Webhooks.RotateWebhookSecretError&gt;</code>, with `result.value` of type <code>[ApiV1WebhooksRotateSecretResponse](src/models/api-v1-webhooks-rotate-secret-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateWebhook(request: Webhooks.UpdateWebhookRequestParams, options?: RequestOptions): ApiPromise&lt;ApiV1WebhooksResponseWithoutHasMore, Webhooks.UpdateWebhookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates name, HTTPS URL, event types, or enabled state. URL changes force pending_verification and return a new verification token; the new destination must answer 2xx to the signed webhook.verification challenge before deliveries resume. A URL change returns 409 with error.reason=webhook_delivery_in_progress while this destination has an active delivery; retry the same mutation after that request completes.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.updateWebhook({
    id: 1,
    idempotencyKey: "wh_idem_01HX7Y9ZQ4K7Z0Q2E4N6A8C1BF",
    body: { name: "Updated webhook", enabled: true },
  });
  // TODO: Handle 'response' of type ApiV1WebhooksResponseWithoutHasMore
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.UpdateWebhookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks
  .updateWebhook({
    id: 1,
    idempotencyKey: "wh_idem_01HX7Y9ZQ4K7Z0Q2E4N6A8C1BF",
    body: { name: "Updated webhook", enabled: true },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1WebhooksResponseWithoutHasMore
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Webhook endpoint id owned by the authenticated API key user. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>idempotencyKey?</code> | <code>string</code> | Optional safe-retry key. Reuse the same value only when retrying the exact same mutation request body; a different body returns 422 and an in-flight matching request returns 409. |
| <code>body</code> | <code>[UpdateWebhookRequest](src/models/update-webhook-request.ts)</code> | Webhook fields to replace or preserve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.updateWebhook(request)`

- **OnSuccess**: <code>[ApiV1WebhooksResponseWithoutHasMore](src/models/api-v1-webhooks-response-without-has-more.ts)</code>
- **OnError**: throws <code>[Webhooks.UpdateWebhookError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.updateWebhook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1WebhooksResponseWithoutHasMore, Webhooks.UpdateWebhookError&gt;</code>, with `result.value` of type <code>[ApiV1WebhooksResponseWithoutHasMore](src/models/api-v1-webhooks-response-without-has-more.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>verifyWebhook(request: Webhooks.VerifyWebhookRequestParams, options?: RequestOptions): ApiPromise&lt;ApiV1WebhooksVerifyResponse, Webhooks.VerifyWebhookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Activates a pending webhook destination. Two conditions must both hold: the one-time verification token matches and has not expired, AND the destination answers 2xx to a signed challenge this operation POSTs to the endpoint's stored url. The challenge body is {"type":"webhook.verification","token":"","webhook_id":}. It carries x-0xinsider-event-type: webhook.verification plus the same x-0xinsider-timestamp and x-0xinsider-signature headers a delivery carries, signed with that endpoint's signing_secret, so verify it exactly as you verify a delivery. Answer any 2xx within 10 seconds; the challenge response body is never read, and the challenge follows no redirects. A status outside 2xx, no answer within 10 seconds, or a url that does not resolve to a publicly routable address leaves status at pending_verification and returns 422. The token alone never activates an endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooks.verifyWebhook({ id: 1, body: { verificationToken: "whv_example" } });
  // TODO: Handle 'response' of type ApiV1WebhooksVerifyResponse
} catch (err) {
  // TODO: Handle 'err' of type Webhooks.VerifyWebhookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooks
  .verifyWebhook({ id: 1, body: { verificationToken: "whv_example" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiV1WebhooksVerifyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>number</code> | Webhook endpoint id owned by the authenticated API key user. |
| <code>xQueryValidation?</code> | <code>[XQueryValidation](src/models/xquery-validation.ts)</code> | Opt into strict query-name validation. The default is compatible: unknown names are ignored and reported in X-Query-Ignored. With strict, an unknown name returns 400 bad_request with error.reason unknown_query_parameter before the handler runs, including when its percent escape is incomplete. |
| <code>body</code> | <code>[VerifyWebhookRequest](src/models/verify-webhook-request.ts)</code> | One-time verification token for the pending webhook. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooks.verifyWebhook(request)`

- **OnSuccess**: <code>[ApiV1WebhooksVerifyResponse](src/models/api-v1-webhooks-verify-response.ts)</code>
- **OnError**: throws <code>[Webhooks.VerifyWebhookError](src/resources/webhooks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooks.verifyWebhook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiV1WebhooksVerifyResponse, Webhooks.VerifyWebhookError&gt;</code>, with `result.value` of type <code>[ApiV1WebhooksVerifyResponse](src/models/api-v1-webhooks-verify-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[XinsiderCom0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

