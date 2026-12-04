import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SourceCoverage = {
  PartialWhaleThresholdFills: "partial_whale_threshold_fills",
  GradedWalletFills: "graded_wallet_fills",
} as const;
export type SourceCoverage = (typeof SourceCoverage)[keyof typeof SourceCoverage] | (string & {});

export const sourceCoverageSchema: EnumSchema<SourceCoverage> = s.enumOf<SourceCoverage>(SourceCoverage);
