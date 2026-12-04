import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusExportCompleteness = {
  Complete: "complete",
  Partial: "partial",
  Empty: "empty",
} as const;
export type StatusExportCompleteness =
  | (typeof StatusExportCompleteness)[keyof typeof StatusExportCompleteness]
  | (string & {});

export const statusExportCompletenessSchema: EnumSchema<StatusExportCompleteness> =
  s.enumOf<StatusExportCompleteness>(StatusExportCompleteness);
