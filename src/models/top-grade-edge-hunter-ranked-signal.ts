import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Best grade present on the piled side; null when none. */
export const TopGradeEdgeHunterRankedSignal = {
  S: "S",
  A: "A",
  B: "B",
} as const;
export type TopGradeEdgeHunterRankedSignal =
  | (typeof TopGradeEdgeHunterRankedSignal)[keyof typeof TopGradeEdgeHunterRankedSignal]
  | (string & {});

export const topGradeEdgeHunterRankedSignalSchema: EnumSchema<TopGradeEdgeHunterRankedSignal> =
  s.enumOf<TopGradeEdgeHunterRankedSignal>(TopGradeEdgeHunterRankedSignal);
