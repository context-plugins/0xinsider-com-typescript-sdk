import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { counterpartyAnalysisSchema, type CounterpartyAnalysis } from "./counterparty-analysis.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiV1LargeTradesCounterpartiesExecutionsResponse = {
  /** @default "counterparty_analysis" */
  object?: "counterparty_analysis";
  data: CounterpartyAnalysis;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1LargeTradesCounterpartiesExecutionsResponseProperties: s.Shape<ApiV1LargeTradesCounterpartiesExecutionsResponse> =
  {
    object: s.defaulted(s.literal("counterparty_analysis"), "counterparty_analysis"),
    data: counterpartyAnalysisSchema,
    meta: responseMetaInternalSchema,
  };

export const apiV1LargeTradesCounterpartiesExecutionsResponseInternalSchema: Schema<ApiV1LargeTradesCounterpartiesExecutionsResponse> =
  s.object<ApiV1LargeTradesCounterpartiesExecutionsResponse>(
    apiV1LargeTradesCounterpartiesExecutionsResponseProperties,
    { additionalProperties: s.json() },
  );

export const apiV1LargeTradesCounterpartiesExecutionsResponseSchema: Schema<ApiV1LargeTradesCounterpartiesExecutionsResponse> =
  s.lazySchema(() =>
    s.object<ApiV1LargeTradesCounterpartiesExecutionsResponse>(
      {
        ...apiV1LargeTradesCounterpartiesExecutionsResponseProperties,
        meta: responseMetaSchema,
      },
      { additionalProperties: s.json() },
    ),
  );
