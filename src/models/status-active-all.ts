import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusActiveAll = {
  Active: "active",
  Closed: "closed",
  All: "all",
} as const;
export type StatusActiveAll = (typeof StatusActiveAll)[keyof typeof StatusActiveAll] | (string & {});

export const statusActiveAllSchema: EnumSchema<StatusActiveAll> = s.enumOf<StatusActiveAll>(StatusActiveAll);
