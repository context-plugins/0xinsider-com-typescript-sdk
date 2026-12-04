import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { liveSchema, type Live } from "./unions/live.js";

/** Stored live combo count. Null means the first count is unavailable, never zero. */
export type CombosSummary = {
  live: Live;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const combosSummarySchema: Schema<CombosSummary> = s.object<CombosSummary>(
  {
    live: liveSchema,
  },
  { additionalProperties: s.json() },
);
