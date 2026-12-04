import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** `large_positions_updated` data: one large-positions refresh finished. */
export type LargePositionsUpdatedData = {
  /** Positions the refresh published. */
  count: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const largePositionsUpdatedDataSchema: Schema<LargePositionsUpdatedData> =
  s.object<LargePositionsUpdatedData>(
    {
      count: s.int(),
    },
    { additionalProperties: s.json() },
  );
