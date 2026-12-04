import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReportSourceRange = {
  startDate: string;
  endDate: string;
  /** @default "UTC" */
  timezone?: "UTC";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reportSourceRangeSchema: Schema<ReportSourceRange> = s.object<ReportSourceRange>(
  {
    startDate: s.dateOnly(),
    endDate: s.dateOnly(),
    timezone: s.defaulted(s.literal("UTC"), "UTC"),
    _keysMap: {
      startDate: "start_date",
      endDate: "end_date",
    },
  },
  { additionalProperties: s.json() },
);
