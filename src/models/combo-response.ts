import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { comboDetailInternalSchema, comboDetailSchema, type ComboDetail } from "./combo-detail.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ComboResponse = {
  /** @default "combo" */
  object?: "combo";
  /**
   * One combo with its newest 100 fills and all-time lifecycle totals. Paid API callers receive
   * full access.
   */
  data: ComboDetail;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const comboResponseProperties: s.Shape<ComboResponse> = {
  object: s.defaulted(s.literal("combo"), "combo"),
  data: comboDetailInternalSchema,
  meta: responseMetaInternalSchema,
};

export const comboResponseInternalSchema: Schema<ComboResponse> = s.object<ComboResponse>(
  comboResponseProperties,
  { additionalProperties: s.json() },
);

export const comboResponseSchema: Schema<ComboResponse> = s.lazySchema(() =>
  s.object<ComboResponse>(
    {
      ...comboResponseProperties,
      data: comboDetailSchema,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
