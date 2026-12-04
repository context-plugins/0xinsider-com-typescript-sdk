import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { comboTotalsSchema, type ComboTotals } from "../combo-totals.js";

export type Totals = ComboTotals;

export const totalsSchema: Schema<Totals> = s.of<Totals>(s.union([s.lazy(() => comboTotalsSchema)]));
