import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Identifier for the policy recorded with this authorization. It does not replace the returned
 * max_entry_price or expires_at. Existing grants retain their recorded values.
 */
export const PolicyVersion = {
  _7: 7,
  _8: 8,
} as const;
export type PolicyVersion = (typeof PolicyVersion)[keyof typeof PolicyVersion] | (number & {});

export const policyVersionSchema: EnumSchema<PolicyVersion> = s.enumOf<PolicyVersion>(PolicyVersion);
