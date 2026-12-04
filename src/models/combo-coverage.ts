import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { comboCoverageCursorSchema, type ComboCoverageCursor } from "./combo-coverage-cursor.js";
import { stateComboCoverageSchema, type StateComboCoverage } from "./state-combo-coverage.js";

export type ComboCoverage = {
  state: StateComboCoverage;
  ingestEnabled: boolean;
  cursors: ComboCoverageCursor[];
  maxLagBlocks: number | null;
  oldestCursorUpdate: Date | null;
  lifecycleLagBlocks: number | null;
  lifecycleBackfilling: boolean;
  /** Time the coverage state was evaluated; not a market-price timestamp. */
  computedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const comboCoverageSchema: Schema<ComboCoverage> = s.object<ComboCoverage>(
  {
    state: stateComboCoverageSchema,
    ingestEnabled: s.boolean(),
    cursors: s.array(s.lazy(() => comboCoverageCursorSchema)),
    maxLagBlocks: s.nullable(s.int()),
    oldestCursorUpdate: s.nullable(s.dateTime()),
    lifecycleLagBlocks: s.nullable(s.int()),
    lifecycleBackfilling: s.boolean(),
    computedAt: s.dateTime(),
    _keysMap: {
      ingestEnabled: "ingest_enabled",
      maxLagBlocks: "max_lag_blocks",
      oldestCursorUpdate: "oldest_cursor_update",
      lifecycleLagBlocks: "lifecycle_lag_blocks",
      lifecycleBackfilling: "lifecycle_backfilling",
      computedAt: "computed_at",
    },
  },
  { additionalProperties: s.json() },
);
