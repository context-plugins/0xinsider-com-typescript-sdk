import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExploreFacetValue = {
  value: string;
  label: string;
  count: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exploreFacetValueSchema: Schema<ExploreFacetValue> = s.object<ExploreFacetValue>(
  {
    value: s.string(),
    label: s.string(),
    count: s.int(),
  },
  { additionalProperties: s.json() },
);
