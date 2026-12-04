import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { comboLifecycleStatsSchema, type ComboLifecycleStats } from "../combo-lifecycle-stats.js";

export type Lifecycle = ComboLifecycleStats;

export const lifecycleSchema: Schema<Lifecycle> = s.of<Lifecycle>(
  s.union([s.lazy(() => comboLifecycleStatsSchema)]),
);
