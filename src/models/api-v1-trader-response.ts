import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import {
  trader0XinsiderComTradersApiInternalSchema,
  trader0XinsiderComTradersApiSchema,
  type Trader0XinsiderComTradersApi,
} from "./trader0-xinsider-com-traders-api.js";

export type ApiV1TraderResponse = {
  /** @default "trader" */
  object?: "trader";
  data: Trader0XinsiderComTradersApi;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1TraderResponseProperties: s.Shape<ApiV1TraderResponse> = {
  object: s.defaulted(s.literal("trader"), "trader"),
  data: trader0XinsiderComTradersApiInternalSchema,
  meta: responseMetaInternalSchema,
};

export const apiV1TraderResponseInternalSchema: Schema<ApiV1TraderResponse> = s.object<ApiV1TraderResponse>(
  apiV1TraderResponseProperties,
  { additionalProperties: s.json() },
);

export const apiV1TraderResponseSchema: Schema<ApiV1TraderResponse> = s.lazySchema(() =>
  s.object<ApiV1TraderResponse>(
    {
      ...apiV1TraderResponseProperties,
      data: trader0XinsiderComTradersApiSchema,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
