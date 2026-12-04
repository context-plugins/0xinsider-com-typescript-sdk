import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { comboWindowStatsSchema, type ComboWindowStats } from "../combo-window-stats.js";

export type WindowCombo = ComboWindowStats;

export const windowComboSchema: Schema<WindowCombo> = s.of<WindowCombo>(
  s.union([s.lazy(() => comboWindowStatsSchema)]),
);
