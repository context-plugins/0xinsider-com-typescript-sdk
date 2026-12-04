import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const IdentityStatus = {
  Resolved: "resolved",
  Infrastructure: "infrastructure",
  Unavailable: "unavailable",
} as const;
export type IdentityStatus = (typeof IdentityStatus)[keyof typeof IdentityStatus] | (string & {});

export const identityStatusSchema: EnumSchema<IdentityStatus> = s.enumOf<IdentityStatus>(IdentityStatus);
