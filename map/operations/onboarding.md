<!-- Generated file — do not edit; regenerated with the SDK. -->

# Onboarding — operations

Accessor: `client.onboarding` · Source: `src/resources/onboarding.ts` · 1 operation · Request and error types: namespace `Onboarding`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xinsider-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### registerAgent

- **Signature**: `registerAgent(request?: Onboarding.RegisterAgentRequest, options?: RequestOptions): ApiPromise<ApiV1AgentsRegisterResponse, Onboarding.RegisterAgentError>`
- **Wire**: `POST /api/v1/agents/register`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV1AgentsRegisterResponse`
- **Error**: `XinsiderCom0Error` with `kind: "api"`, an instance of `Onboarding.RegisterAgentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"apiErrorModel"` [408] `ApiErrorModel` · `"apiErrorModel2"` [429] `ApiErrorModel` · `"apiErrorModel3"` [500] `ApiErrorModel` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Onboarding.RegisterAgentRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xQueryValidation` | `header` | `X-Query-Validation` | `XQueryValidation` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XQueryValidation` | `xQueryValidationSchema` | `src/models/xquery-validation.ts` |
| `ApiV1AgentsRegisterResponse` | `apiV1AgentsRegisterResponseSchema` | `src/models/api-v1-agents-register-response.ts` |
| `ApiErrorModel` | `apiErrorModelSchema` | `src/models/api-error-model.ts` |

