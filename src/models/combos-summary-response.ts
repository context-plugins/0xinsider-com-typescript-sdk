import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { combosSummarySchema, type CombosSummary } from "./combos-summary.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type CombosSummaryResponse = {
  /** @default "combos_summary" */
  object?: "combos_summary";
  /** Stored live combo count. Null means the first count is unavailable, never zero. */
  data: CombosSummary;
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const combosSummaryResponseProperties: s.Shape<CombosSummaryResponse> = {
  object: s.defaulted(s.literal("combos_summary"), "combos_summary"),
  data: combosSummarySchema,
  meta: responseMetaInternalSchema,
};

export const combosSummaryResponseInternalSchema: Schema<CombosSummaryResponse> =
  s.object<CombosSummaryResponse>(combosSummaryResponseProperties, { additionalProperties: s.json() });

export const combosSummaryResponseSchema: Schema<CombosSummaryResponse> = s.lazySchema(() =>
  s.object<CombosSummaryResponse>(
    {
      ...combosSummaryResponseProperties,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
