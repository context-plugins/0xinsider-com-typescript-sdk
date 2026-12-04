import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Provider binary-column selector: 0 selects outcome_yes/token_id_yes; 1 selects
 * outcome_no/token_id_no. It does not identify home/away or a participant. Use piled_side together
 * with title/event context for display.
 */
export const PiledOutcomeIndex = {
  _0: 0,
  _1: 1,
} as const;
export type PiledOutcomeIndex = (typeof PiledOutcomeIndex)[keyof typeof PiledOutcomeIndex] | (number & {});

export const piledOutcomeIndexSchema: EnumSchema<PiledOutcomeIndex> =
  s.enumOf<PiledOutcomeIndex>(PiledOutcomeIndex);
