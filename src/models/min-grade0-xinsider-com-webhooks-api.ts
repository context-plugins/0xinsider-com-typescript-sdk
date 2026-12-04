import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** S is best; ungraded trades do not match. */
export const MinGrade0XinsiderComWebhooksApi = {
  S: "S",
  A: "A",
  B: "B",
  C: "C",
  D: "D",
  F: "F",
} as const;
export type MinGrade0XinsiderComWebhooksApi =
  | (typeof MinGrade0XinsiderComWebhooksApi)[keyof typeof MinGrade0XinsiderComWebhooksApi]
  | (string & {});

export const minGrade0XinsiderComWebhooksApiSchema: EnumSchema<MinGrade0XinsiderComWebhooksApi> =
  s.enumOf<MinGrade0XinsiderComWebhooksApi>(MinGrade0XinsiderComWebhooksApi);
