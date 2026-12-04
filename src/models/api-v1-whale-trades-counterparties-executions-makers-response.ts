import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { counterpartyMakerPageSchema, type CounterpartyMakerPage } from "./counterparty-maker-page.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiV1WhaleTradesCounterpartiesExecutionsMakersResponse = {
  /** @default "counterparty_maker_page" */
  object?: "counterparty_maker_page";
  data: CounterpartyMakerPage;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1WhaleTradesCounterpartiesExecutionsMakersResponseProperties: s.Shape<ApiV1WhaleTradesCounterpartiesExecutionsMakersResponse> =
  {
    object: s.defaulted(s.literal("counterparty_maker_page"), "counterparty_maker_page"),
    data: counterpartyMakerPageSchema,
    meta: responseMetaInternalSchema,
  };

export const apiV1WhaleTradesCounterpartiesExecutionsMakersResponseInternalSchema: Schema<ApiV1WhaleTradesCounterpartiesExecutionsMakersResponse> =
  s.object<ApiV1WhaleTradesCounterpartiesExecutionsMakersResponse>(
    apiV1WhaleTradesCounterpartiesExecutionsMakersResponseProperties,
    { additionalProperties: s.json() },
  );

export const apiV1WhaleTradesCounterpartiesExecutionsMakersResponseSchema: Schema<ApiV1WhaleTradesCounterpartiesExecutionsMakersResponse> =
  s.lazySchema(() =>
    s.object<ApiV1WhaleTradesCounterpartiesExecutionsMakersResponse>(
      {
        ...apiV1WhaleTradesCounterpartiesExecutionsMakersResponseProperties,
        meta: responseMetaSchema,
      },
      { additionalProperties: s.json() },
    ),
  );
