import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Present only with consistency=snapshot. Dates the frozen response rows, not the provider's
 * underlying observations.
 */
export type Snapshot = {
  asOf: Date;
  expiresAt: Date;
  rowCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const snapshotSchema: Schema<Snapshot> = s.object<Snapshot>(
  {
    asOf: s.dateTime(),
    expiresAt: s.dateTime(),
    rowCount: s.int(),
    _keysMap: {
      asOf: "as_of",
      expiresAt: "expires_at",
      rowCount: "row_count",
    },
  },
  { additionalProperties: s.json() },
);
