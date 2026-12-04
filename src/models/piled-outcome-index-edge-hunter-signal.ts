import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PiledOutcomeIndexEdgeHunterSignal = {
  _0: 0,
  _1: 1,
} as const;
export type PiledOutcomeIndexEdgeHunterSignal =
  | (typeof PiledOutcomeIndexEdgeHunterSignal)[keyof typeof PiledOutcomeIndexEdgeHunterSignal]
  | (number & {});

export const piledOutcomeIndexEdgeHunterSignalSchema: EnumSchema<PiledOutcomeIndexEdgeHunterSignal> =
  s.enumOf<PiledOutcomeIndexEdgeHunterSignal>(PiledOutcomeIndexEdgeHunterSignal);
