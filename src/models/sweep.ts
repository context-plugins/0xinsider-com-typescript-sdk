import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * win when every decided pick on the day won, loss when every one lost, over at least three decided
 * (win or loss) picks with nothing pending. Omitted for every other day. A void is not a result: it
 * neither lifts a day over the floor nor spoils a sweep.
 */
export const Sweep = {
  Win: "win",
  Loss: "loss",
} as const;
export type Sweep = (typeof Sweep)[keyof typeof Sweep] | (string & {});

export const sweepSchema: EnumSchema<Sweep> = s.enumOf<Sweep>(Sweep);
