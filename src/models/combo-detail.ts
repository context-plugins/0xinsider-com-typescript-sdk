import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { comboCoverageSchema, type ComboCoverage } from "./combo-coverage.js";
import { comboFillInternalSchema, comboFillSchema, type ComboFill } from "./combo-fill.js";
import { comboInternalSchema, comboSchema, type Combo } from "./combo.js";
import { lifecycleSchema, type Lifecycle } from "./unions/lifecycle.js";

/**
 * One combo with its newest 100 fills and all-time lifecycle totals. Paid API callers receive full
 * access.
 */
export type ComboDetail = {
  /** @default "full" */
  access?: "full";
  combo: Combo;
  fills: ComboFill[];
  lifecycle: Lifecycle;
  coverage: ComboCoverage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const comboDetailProperties: s.Shape<ComboDetail> = {
  access: s.defaulted(s.literal("full"), "full"),
  combo: comboInternalSchema,
  fills: s.array(s.lazy(() => comboFillInternalSchema)),
  lifecycle: lifecycleSchema,
  coverage: comboCoverageSchema,
};

export const comboDetailInternalSchema: Schema<ComboDetail> = s.object<ComboDetail>(comboDetailProperties, {
  additionalProperties: s.json(),
});

export const comboDetailSchema: Schema<ComboDetail> = s.lazySchema(() =>
  s.object<ComboDetail>(
    {
      ...comboDetailProperties,
      combo: comboSchema,
      fills: s.array(s.lazy(() => comboFillSchema)).check(s.maxLength(100)),
    },
    { additionalProperties: s.json() },
  ),
);
