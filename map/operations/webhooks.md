<!-- Generated file — do not edit; regenerated with the SDK. -->

# Webhooks — operations

Accessor: `client.webhooks` · Source: `src/resources/webhooks.ts` · 15 operations · Request and error types: namespace `Webhooks`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xinsider-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### activateWebhookSecret

- **Signature**: `activateWebhookSecret(request: Webhooks.ActivateWebhookSecretRequest, options?: RequestOptions): ApiPromise<ApiV1WebhooksRotateSecretActivateResponse, Webhooks.ActivateWebhookSecretError>`
- **Wire**: `POST /api/v1/webhooks/{id}/rotate-secret/activate`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1WebhooksRotateSecretActivateResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Webhooks.ActivateWebhookSecretError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [408] `ApiErrorModel` · `"apiErrorModel7"` [409] `ApiErrorModel` · `"apiErrorModel8"` [422] `ApiErrorModel` · `"apiErrorModel9"` [423] `ApiErrorModel` · `"apiErrorModel10"` [429] `ApiErrorModel` · `"apiErrorModel11"` [500] `ApiErrorModel` · `"apiErrorModel12"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.ActivateWebhookSecretRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `number` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1WebhooksRotateSecretActivateResponse` | `apiV1WebhooksRotateSecretActivateResponseSchema` | `src/models/api-v1-webhooks-rotate-secret-activate-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### createWebhook

- **Signature**: `createWebhook(request: Webhooks.CreateWebhookRequestParams, options?: RequestOptions): ApiPromise<ApiV1WebhooksResponseWithoutHasMore, Webhooks.CreateWebhookError>`
- **Wire**: `POST /api/v1/webhooks`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `ApiV1WebhooksResponseWithoutHasMore`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Webhooks.CreateWebhookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [408] `ApiErrorModel` · `"apiErrorModel6"` [413] `ApiErrorModel` · `"apiErrorModel7"` [415] `ApiErrorModel` · `"apiErrorModel8"` [409] `ApiErrorModel` · `"apiErrorModel9"` [422] `ApiErrorModel` · `"apiErrorModel10"` [423] `ApiErrorModel` · `"apiErrorModel11"` [429] `ApiErrorModel` · `"apiErrorModel12"` [500] `ApiErrorModel` · `"apiErrorModel13"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.CreateWebhookRequestParams` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `CreateWebhookRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `CreateWebhookRequest` | `createWebhookRequestSchema` | `src/models/create-webhook-request.ts` |
| `ApiV1WebhooksResponseWithoutHasMore` | `apiV1WebhooksResponseWithoutHasMoreSchema` | `src/models/api-v1-webhooks-response-without-has-more.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### createWebhookVerificationAttempt

- **Signature**: `createWebhookVerificationAttempt(request: Webhooks.CreateWebhookVerificationAttemptRequestParams, options?: RequestOptions): ApiPromise<ApiV1WebhooksVerificationAttemptsResponse, Webhooks.CreateWebhookVerificationAttemptError>`
- **Wire**: `POST /api/v1/webhooks/{id}/verification-attempts`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `ApiV1WebhooksVerificationAttemptsResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Webhooks.CreateWebhookVerificationAttemptError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [408] `ApiErrorModel` · `"apiErrorModel7"` [413] `ApiErrorModel` · `"apiErrorModel8"` [415] `ApiErrorModel` · `"apiErrorModel9"` [422] `ApiErrorModel` · `"apiErrorModel10"` [423] `ApiErrorModel` · `"apiErrorModel11"` [429] `ApiErrorModel` · `"apiErrorModel12"` [500] `ApiErrorModel` · `"apiErrorModel13"` [503] `ApiErrorModel` · `"apiErrorModel14"` [409] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.CreateWebhookVerificationAttemptRequestParams` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `number` | yes |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `CreateWebhookVerificationAttemptRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `CreateWebhookVerificationAttemptRequest` | `createWebhookVerificationAttemptRequestSchema` | `src/models/create-webhook-verification-attempt-request.ts` |
| `ApiV1WebhooksVerificationAttemptsResponse` | `apiV1WebhooksVerificationAttemptsResponseSchema` | `src/models/api-v1-webhooks-verification-attempts-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### deleteWebhook

- **Signature**: `deleteWebhook(request: Webhooks.DeleteWebhookRequest, options?: RequestOptions): ApiPromise<ApiV1WebhooksResponseWithoutHasMore, Webhooks.DeleteWebhookError>`
- **Wire**: `DELETE /api/v1/webhooks/{id}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1WebhooksResponseWithoutHasMore`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Webhooks.DeleteWebhookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [401] `ApiErrorModel` · `"apiErrorModel2"` [402] `ApiErrorModel` · `"apiErrorModel3"` [403] `ApiErrorModel` · `"apiErrorModel4"` [404] `ApiErrorModel` · `"apiErrorModel5"` [408] `ApiErrorModel` · `"apiErrorModel6"` [409] `ApiErrorModel` · `"apiErrorModel7"` [422] `ApiErrorModel` · `"apiErrorModel8"` [423] `ApiErrorModel` · `"apiErrorModel9"` [429] `ApiErrorModel` · `"apiErrorModel10"` [500] `ApiErrorModel` · `"apiErrorModel11"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.DeleteWebhookRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `number` | yes |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1WebhooksResponseWithoutHasMore` | `apiV1WebhooksResponseWithoutHasMoreSchema` | `src/models/api-v1-webhooks-response-without-has-more.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### getWebhook

- **Signature**: `getWebhook(request: Webhooks.GetWebhookRequest, options?: RequestOptions): ApiPromise<ApiV1WebhooksResponseWithoutHasMore, Webhooks.GetWebhookError>`
- **Wire**: `GET /api/v1/webhooks/{id}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1WebhooksResponseWithoutHasMore`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Webhooks.GetWebhookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [401] `ApiErrorModel` · `"apiErrorModel2"` [402] `ApiErrorModel` · `"apiErrorModel3"` [403] `ApiErrorModel` · `"apiErrorModel4"` [404] `ApiErrorModel` · `"apiErrorModel5"` [408] `ApiErrorModel` · `"apiErrorModel6"` [423] `ApiErrorModel` · `"apiErrorModel7"` [429] `ApiErrorModel` · `"apiErrorModel8"` [500] `ApiErrorModel` · `"apiErrorModel9"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.GetWebhookRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `number` | yes |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1WebhooksResponseWithoutHasMore` | `apiV1WebhooksResponseWithoutHasMoreSchema` | `src/models/api-v1-webhooks-response-without-has-more.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### getWebhookVerificationAttempt

- **Signature**: `getWebhookVerificationAttempt(request: Webhooks.GetWebhookVerificationAttemptRequest, options?: RequestOptions): ApiPromise<ApiV1WebhooksVerificationAttemptsResponse, Webhooks.GetWebhookVerificationAttemptError>`
- **Wire**: `GET /api/v1/webhooks/{id}/verification-attempts/{attempt_id}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1WebhooksVerificationAttemptsResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Webhooks.GetWebhookVerificationAttemptError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [408] `ApiErrorModel` · `"apiErrorModel7"` [413] `ApiErrorModel` · `"apiErrorModel8"` [415] `ApiErrorModel` · `"apiErrorModel9"` [423] `ApiErrorModel` · `"apiErrorModel10"` [429] `ApiErrorModel` · `"apiErrorModel11"` [500] `ApiErrorModel` · `"apiErrorModel12"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.GetWebhookVerificationAttemptRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `number` | yes |
| `attemptId` | `path` | `attempt_id` | `string` | yes |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1WebhooksVerificationAttemptsResponse` | `apiV1WebhooksVerificationAttemptsResponseSchema` | `src/models/api-v1-webhooks-verification-attempts-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### listWebhookDeliveries

- **Signature**: `listWebhookDeliveries(request: Webhooks.ListWebhookDeliveriesRequest, options?: RequestOptions): ApiPromise<ApiV1WebhooksDeliveriesResponse, Webhooks.ListWebhookDeliveriesError>`
- **Wire**: `GET /api/v1/webhooks/{id}/deliveries`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1WebhooksDeliveriesResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Webhooks.ListWebhookDeliveriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [408] `ApiErrorModel` · `"apiErrorModel7"` [423] `ApiErrorModel` · `"apiErrorModel8"` [429] `ApiErrorModel` · `"apiErrorModel9"` [500] `ApiErrorModel` · `"apiErrorModel10"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.ListWebhookDeliveriesRequest` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `id` | `path` | — | `number` | yes | — |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `20` |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1WebhooksDeliveriesResponse` | `apiV1WebhooksDeliveriesResponseSchema` | `src/models/api-v1-webhooks-deliveries-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### listWebhookEvents

- **Signature**: `listWebhookEvents(request?: Webhooks.ListWebhookEventsRequest, options?: RequestOptions): ApiPromise<ApiV1WebhooksEventsResponse, Webhooks.ListWebhookEventsError>`
- **Wire**: `GET /api/v1/webhooks/events`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1WebhooksEventsResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Webhooks.ListWebhookEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [401] `ApiErrorModel` · `"apiErrorModel2"` [402] `ApiErrorModel` · `"apiErrorModel3"` [403] `ApiErrorModel` · `"apiErrorModel4"` [408] `ApiErrorModel` · `"apiErrorModel5"` [423] `ApiErrorModel` · `"apiErrorModel6"` [429] `ApiErrorModel` · `"apiErrorModel7"` [500] `ApiErrorModel` · `"apiErrorModel8"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.ListWebhookEventsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1WebhooksEventsResponse` | `apiV1WebhooksEventsResponseSchema` | `src/models/api-v1-webhooks-events-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### listWebhooks

- **Signature**: `listWebhooks(request?: Webhooks.ListWebhooksRequest, options?: RequestOptions): ApiPromise<ApiV1WebhooksResponse, Webhooks.ListWebhooksError>`
- **Wire**: `GET /api/v1/webhooks`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1WebhooksResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Webhooks.ListWebhooksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [408] `ApiErrorModel` · `"apiErrorModel6"` [423] `ApiErrorModel` · `"apiErrorModel7"` [429] `ApiErrorModel` · `"apiErrorModel8"` [500] `ApiErrorModel` · `"apiErrorModel9"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.ListWebhooksRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1WebhooksResponse` | `apiV1WebhooksResponseSchema` | `src/models/api-v1-webhooks-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### prepareWebhookSecret

- **Signature**: `prepareWebhookSecret(request: Webhooks.PrepareWebhookSecretRequest, options?: RequestOptions): ApiPromise<ApiV1WebhooksRotateSecretPrepareResponse, Webhooks.PrepareWebhookSecretError>`
- **Wire**: `POST /api/v1/webhooks/{id}/rotate-secret/prepare`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1WebhooksRotateSecretPrepareResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Webhooks.PrepareWebhookSecretError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [408] `ApiErrorModel` · `"apiErrorModel7"` [409] `ApiErrorModel` · `"apiErrorModel8"` [422] `ApiErrorModel` · `"apiErrorModel9"` [423] `ApiErrorModel` · `"apiErrorModel10"` [429] `ApiErrorModel` · `"apiErrorModel11"` [500] `ApiErrorModel` · `"apiErrorModel12"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.PrepareWebhookSecretRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `number` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1WebhooksRotateSecretPrepareResponse` | `apiV1WebhooksRotateSecretPrepareResponseSchema` | `src/models/api-v1-webhooks-rotate-secret-prepare-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### redeliverWebhookDelivery

- **Signature**: `redeliverWebhookDelivery(request: Webhooks.RedeliverWebhookDeliveryRequest, options?: RequestOptions): ApiPromise<ApiV1WebhooksDeliveriesRedeliverResponse, Webhooks.RedeliverWebhookDeliveryError>`
- **Wire**: `POST /api/v1/webhooks/{id}/deliveries/{delivery_id}/redeliver`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1WebhooksDeliveriesRedeliverResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Webhooks.RedeliverWebhookDeliveryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [408] `ApiErrorModel` · `"apiErrorModel7"` [409] `ApiErrorModel` · `"apiErrorModel8"` [422] `ApiErrorModel` · `"apiErrorModel9"` [423] `ApiErrorModel` · `"apiErrorModel10"` [429] `ApiErrorModel` · `"apiErrorModel11"` [500] `ApiErrorModel` · `"apiErrorModel12"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.RedeliverWebhookDeliveryRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `number` | yes |
| `deliveryId` | `path` | `delivery_id` | `number` | yes |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1WebhooksDeliveriesRedeliverResponse` | `apiV1WebhooksDeliveriesRedeliverResponseSchema` | `src/models/api-v1-webhooks-deliveries-redeliver-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### retireWebhookSecret

- **Signature**: `retireWebhookSecret(request: Webhooks.RetireWebhookSecretRequest, options?: RequestOptions): ApiPromise<ApiV1WebhooksRotateSecretRetireResponse, Webhooks.RetireWebhookSecretError>`
- **Wire**: `POST /api/v1/webhooks/{id}/rotate-secret/retire`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1WebhooksRotateSecretRetireResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Webhooks.RetireWebhookSecretError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [408] `ApiErrorModel` · `"apiErrorModel7"` [409] `ApiErrorModel` · `"apiErrorModel8"` [422] `ApiErrorModel` · `"apiErrorModel9"` [423] `ApiErrorModel` · `"apiErrorModel10"` [429] `ApiErrorModel` · `"apiErrorModel11"` [500] `ApiErrorModel` · `"apiErrorModel12"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.RetireWebhookSecretRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `number` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV1WebhooksRotateSecretRetireResponse` | `apiV1WebhooksRotateSecretRetireResponseSchema` | `src/models/api-v1-webhooks-rotate-secret-retire-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### rotateWebhookSecret

- **Signature**: `rotateWebhookSecret(request: Webhooks.RotateWebhookSecretRequest, options?: RequestOptions): ApiPromise<ApiV1WebhooksRotateSecretResponse, Webhooks.RotateWebhookSecretError>`
- **Wire**: `POST /api/v1/webhooks/{id}/rotate-secret`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV1WebhooksRotateSecretResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Webhooks.RotateWebhookSecretError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [408] `ApiErrorModel` · `"apiErrorModel7"` [409] `ApiErrorModel` · `"apiErrorModel8"` [422] `ApiErrorModel` · `"apiErrorModel9"` [423] `ApiErrorModel` · `"apiErrorModel10"` [429] `ApiErrorModel` · `"apiErrorModel11"` [500] `ApiErrorModel` · `"apiErrorModel12"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.RotateWebhookSecretRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `number` | yes |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1WebhooksRotateSecretResponse` | `apiV1WebhooksRotateSecretResponseSchema` | `src/models/api-v1-webhooks-rotate-secret-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### updateWebhook

- **Signature**: `updateWebhook(request: Webhooks.UpdateWebhookRequestParams, options?: RequestOptions): ApiPromise<ApiV1WebhooksResponseWithoutHasMore, Webhooks.UpdateWebhookError>`
- **Wire**: `PATCH /api/v1/webhooks/{id}`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `ApiV1WebhooksResponseWithoutHasMore`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Webhooks.UpdateWebhookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [408] `ApiErrorModel` · `"apiErrorModel7"` [413] `ApiErrorModel` · `"apiErrorModel8"` [415] `ApiErrorModel` · `"apiErrorModel9"` [409] `ApiErrorModel` · `"apiErrorModel10"` [422] `ApiErrorModel` · `"apiErrorModel11"` [423] `ApiErrorModel` · `"apiErrorModel12"` [429] `ApiErrorModel` · `"apiErrorModel13"` [500] `ApiErrorModel` · `"apiErrorModel14"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.UpdateWebhookRequestParams` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `number` | yes |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `UpdateWebhookRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `UpdateWebhookRequest` | `updateWebhookRequestSchema` | `src/models/update-webhook-request.ts` |
| `ApiV1WebhooksResponseWithoutHasMore` | `apiV1WebhooksResponseWithoutHasMoreSchema` | `src/models/api-v1-webhooks-response-without-has-more.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

### verifyWebhook

- **Signature**: `verifyWebhook(request: Webhooks.VerifyWebhookRequestParams, options?: RequestOptions): ApiPromise<ApiV1WebhooksVerifyResponse, Webhooks.VerifyWebhookError>`
- **Wire**: `POST /api/v1/webhooks/{id}/verify`
- **Auth**: any of `bearerAuth`, `oauth2` — the first one configured is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1WebhooksVerifyResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Webhooks.VerifyWebhookError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [400] `ApiErrorModel` · `"apiErrorModel2"` [401] `ApiErrorModel` · `"apiErrorModel3"` [402] `ApiErrorModel` · `"apiErrorModel4"` [403] `ApiErrorModel` · `"apiErrorModel5"` [404] `ApiErrorModel` · `"apiErrorModel6"` [408] `ApiErrorModel` · `"apiErrorModel7"` [413] `ApiErrorModel` · `"apiErrorModel8"` [415] `ApiErrorModel` · `"apiErrorModel9"` [422] `ApiErrorModel` · `"apiErrorModel10"` [423] `ApiErrorModel` · `"apiErrorModel11"` [429] `ApiErrorModel` · `"apiErrorModel12"` [500] `ApiErrorModel` · `"apiErrorModel13"` [503] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.VerifyWebhookRequestParams` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `path` | — | `number` | yes |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |
| `body` | `body` | — | `VerifyWebhookRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `VerifyWebhookRequest` | `verifyWebhookRequestSchema` | `src/models/verify-webhook-request.ts` |
| `ApiV1WebhooksVerifyResponse` | `apiV1WebhooksVerifyResponseSchema` | `src/models/api-v1-webhooks-verify-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

