import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { minGradeSchema, type MinGrade } from "./min-grade.js";

/**
 * The effective filter set this page ran with and next_cursor is bound to. Absent on an unfiltered
 * walk.
 */
export type Filters = {
  /** The trader parameter as given. */
  trader?: string;
  /** The raw provider condition id after mkt_ is stripped. */
  conditionId?: string;
  minGrade?: MinGrade;
  minSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filtersSchema: Schema<Filters> = s.object<Filters>(
  {
    trader: s.optional(s.string()),
    conditionId: s.optional(s.string()),
    minGrade: s.optional(s.lazy(() => minGradeSchema)),
    minSize: s.optional(s.float64()),
    _keysMap: {
      conditionId: "condition_id",
      minGrade: "min_grade",
      minSize: "min_size",
    },
  },
  { additionalProperties: s.json() },
);
