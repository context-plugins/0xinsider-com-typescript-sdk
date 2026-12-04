import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Binary outcome side. Non-binary positions are not surfaced on V1. */
export const Side0XinsiderComPositionsApi = {
  Yes: "YES",
  No: "NO",
} as const;
export type Side0XinsiderComPositionsApi =
  | (typeof Side0XinsiderComPositionsApi)[keyof typeof Side0XinsiderComPositionsApi]
  | (string & {});

export const side0XinsiderComPositionsApiSchema: EnumSchema<Side0XinsiderComPositionsApi> =
  s.enumOf<Side0XinsiderComPositionsApi>(Side0XinsiderComPositionsApi);
