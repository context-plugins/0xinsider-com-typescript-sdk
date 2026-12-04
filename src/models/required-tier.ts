import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The account or paid tier needed to open this unresolved rank. */
export const RequiredTier = {
  Account: "account",
  Insider: "insider",
  Max: "max",
} as const;
export type RequiredTier = (typeof RequiredTier)[keyof typeof RequiredTier] | (string & {});

export const requiredTierSchema: EnumSchema<RequiredTier> = s.enumOf<RequiredTier>(RequiredTier);
