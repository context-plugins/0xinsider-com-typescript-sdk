import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import {
  data0XinsiderComPickOfTheDayApiInternalSchema,
  data0XinsiderComPickOfTheDayApiSchema,
  type Data0XinsiderComPickOfTheDayApi,
} from "./unions/data0-xinsider-com-pick-of-the-day-api.js";

export type ApiV1PickOfTheDayResponse = {
  /** @default "pick_of_the_day" */
  object?: "pick_of_the_day";
  data: Data0XinsiderComPickOfTheDayApi;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV1PickOfTheDayResponseProperties: s.Shape<ApiV1PickOfTheDayResponse> = {
  object: s.defaulted(s.literal("pick_of_the_day"), "pick_of_the_day"),
  data: data0XinsiderComPickOfTheDayApiInternalSchema,
  meta: responseMetaInternalSchema,
};

export const apiV1PickOfTheDayResponseInternalSchema: Schema<ApiV1PickOfTheDayResponse> =
  s.object<ApiV1PickOfTheDayResponse>(apiV1PickOfTheDayResponseProperties, {
    additionalProperties: s.json(),
  });

export const apiV1PickOfTheDayResponseSchema: Schema<ApiV1PickOfTheDayResponse> = s.lazySchema(() =>
  s.object<ApiV1PickOfTheDayResponse>(
    {
      ...apiV1PickOfTheDayResponseProperties,
      data: data0XinsiderComPickOfTheDayApiSchema,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
