import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Polymarket exchange contract that emitted the execution: `ctf_v2` the CTF Exchange v2,
 * `neg_risk_ctf_v2` the Neg Risk CTF Exchange v2, `exchange_v3` ExchangeV3, which settles
 * Polymarket Protocol V2 binary and neg-risk markets. Treat an unknown value as another exchange.
 */
export const ExchangeFamily = {
  CtfV2: "ctf_v2",
  NegRiskCtfV2: "neg_risk_ctf_v2",
  ExchangeV3: "exchange_v3",
} as const;
export type ExchangeFamily = (typeof ExchangeFamily)[keyof typeof ExchangeFamily] | (string & {});

export const exchangeFamilySchema: EnumSchema<ExchangeFamily> = s.enumOf<ExchangeFamily>(ExchangeFamily);
