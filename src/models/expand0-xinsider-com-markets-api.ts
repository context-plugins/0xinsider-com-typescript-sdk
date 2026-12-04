import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Expand0XinsiderComMarketsApi = {
  Trust: "trust",
} as const;
export type Expand0XinsiderComMarketsApi =
  | (typeof Expand0XinsiderComMarketsApi)[keyof typeof Expand0XinsiderComMarketsApi]
  | (string & {});

export const expand0XinsiderComMarketsApiSchema: EnumSchema<Expand0XinsiderComMarketsApi> =
  s.enumOf<Expand0XinsiderComMarketsApi>(Expand0XinsiderComMarketsApi);
