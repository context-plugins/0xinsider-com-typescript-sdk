import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { counterpartyMakerPageSchema, type CounterpartyMakerPage } from "./counterparty-maker-page.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiV1LargeTradesCounterpartiesExecutionsMakersResponse = {
  /** @default "counterparty_maker_page" */
  object?: "counterparty_maker_page";
  data: CounterpartyMakerPage;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1LargeTradesCounterpartiesExecutionsMakersResponseProperties: s.Shape<ApiV1LargeTradesCounterpartiesExecutionsMakersResponse> =
  {
    object: s.defaulted(s.literal("counterparty_maker_page"), "counterparty_maker_page"),
    data: counterpartyMakerPageSchema,
    meta: responseMetaInternalSchema,
  };

export const apiV1LargeTradesCounterpartiesExecutionsMakersResponseInternalSchema: Schema<ApiV1LargeTradesCounterpartiesExecutionsMakersResponse> =
  s.object<ApiV1LargeTradesCounterpartiesExecutionsMakersResponse>(
    apiV1LargeTradesCounterpartiesExecutionsMakersResponseProperties,
    { additionalProperties: s.json() },
  );

export const apiV1LargeTradesCounterpartiesExecutionsMakersResponseSchema: Schema<ApiV1LargeTradesCounterpartiesExecutionsMakersResponse> =
  s.lazySchema(() =>
    s.object<ApiV1LargeTradesCounterpartiesExecutionsMakersResponse>(
      {
        ...apiV1LargeTradesCounterpartiesExecutionsMakersResponseProperties,
        meta: responseMetaSchema,
      },
      { additionalProperties: s.json() },
    ),
  );
