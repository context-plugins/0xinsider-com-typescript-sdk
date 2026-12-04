import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Sections represented by the artifact. JSON and NDJSON carry the full envelope and trades; CSV
 * carries trade rows only.
 */
export const Coverage = {
  FullEnvelopeAndTrades: "full_envelope_and_trades",
  TradesOnly: "trades_only",
} as const;
export type Coverage = (typeof Coverage)[keyof typeof Coverage] | (string & {});

export const coverageSchema: EnumSchema<Coverage> = s.enumOf<Coverage>(Coverage);
