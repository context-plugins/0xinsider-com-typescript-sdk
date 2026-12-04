import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Settlement outcome of the backed side; 'pending' until the market resolves. */
export const Outcome0XinsiderComPickOfTheDayApi = {
  Pending: "pending",
  Win: "win",
  Loss: "loss",
  Void: "void",
} as const;
export type Outcome0XinsiderComPickOfTheDayApi =
  | (typeof Outcome0XinsiderComPickOfTheDayApi)[keyof typeof Outcome0XinsiderComPickOfTheDayApi]
  | (string & {});

export const outcome0XinsiderComPickOfTheDayApiSchema: EnumSchema<Outcome0XinsiderComPickOfTheDayApi> =
  s.enumOf<Outcome0XinsiderComPickOfTheDayApi>(Outcome0XinsiderComPickOfTheDayApi);
