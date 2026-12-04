import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SideListPositions = {
  Yes: "yes",
  No: "no",
} as const;
export type SideListPositions = (typeof SideListPositions)[keyof typeof SideListPositions] | (string & {});

export const sideListPositionsSchema: EnumSchema<SideListPositions> =
  s.enumOf<SideListPositions>(SideListPositions);
