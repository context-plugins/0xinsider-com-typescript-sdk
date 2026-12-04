import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Result of the YES conjunction, independent of the wallet side or its P&L. */
export const Status = {
  Pending: "pending",
  Won: "won",
  Lost: "lost",
  Unknown: "unknown",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
