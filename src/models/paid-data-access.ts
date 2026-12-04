import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PaidDataAccess = {
  Active: "active",
  Lapsed: "lapsed",
} as const;
export type PaidDataAccess = (typeof PaidDataAccess)[keyof typeof PaidDataAccess] | (string & {});

export const paidDataAccessSchema: EnumSchema<PaidDataAccess> = s.enumOf<PaidDataAccess>(PaidDataAccess);
