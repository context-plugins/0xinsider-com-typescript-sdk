import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { counterpartyAnalysisSchema, type CounterpartyAnalysis } from "./counterparty-analysis.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiV1WhaleTradesCounterpartiesExecutionsResponse = {
  /** @default "counterparty_analysis" */
  object?: "counterparty_analysis";
  data: CounterpartyAnalysis;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1WhaleTradesCounterpartiesExecutionsResponseProperties: s.Shape<ApiV1WhaleTradesCounterpartiesExecutionsResponse> =
  {
    object: s.defaulted(s.literal("counterparty_analysis"), "counterparty_analysis"),
    data: counterpartyAnalysisSchema,
    meta: responseMetaInternalSchema,
  };

export const apiV1WhaleTradesCounterpartiesExecutionsResponseInternalSchema: Schema<ApiV1WhaleTradesCounterpartiesExecutionsResponse> =
  s.object<ApiV1WhaleTradesCounterpartiesExecutionsResponse>(
    apiV1WhaleTradesCounterpartiesExecutionsResponseProperties,
    { additionalProperties: s.json() },
  );

export const apiV1WhaleTradesCounterpartiesExecutionsResponseSchema: Schema<ApiV1WhaleTradesCounterpartiesExecutionsResponse> =
  s.lazySchema(() =>
    s.object<ApiV1WhaleTradesCounterpartiesExecutionsResponse>(
      {
        ...apiV1WhaleTradesCounterpartiesExecutionsResponseProperties,
        meta: responseMetaSchema,
      },
      { additionalProperties: s.json() },
    ),
  );
