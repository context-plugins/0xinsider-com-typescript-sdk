import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ComboLiveCount = {
  /** Traded combos whose YES conjunction remains pending. */
  count: number;
  /** Time the count was computed; check its age before using it. */
  computedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const comboLiveCountSchema: Schema<ComboLiveCount> = s.object<ComboLiveCount>(
  {
    count: s.int(),
    computedAt: s.dateTime(),
    _keysMap: {
      computedAt: "computed_at",
    },
  },
  { additionalProperties: s.json() },
);
