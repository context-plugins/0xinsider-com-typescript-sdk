import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Completeness0XinsiderComLargeTradesApi = {
  /** @default "best_effort" */
  status?: "best_effort";
  /** Explains that local replay completeness can vary by market and time window. */
  reason: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const completeness0XinsiderComLargeTradesApiSchema: Schema<Completeness0XinsiderComLargeTradesApi> =
  s.object<Completeness0XinsiderComLargeTradesApi>(
    {
      status: s.defaulted(s.literal("best_effort"), "best_effort"),
      reason: s.string(),
    },
    { additionalProperties: s.json() },
  );
