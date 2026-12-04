import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Provider platform. Always polymarket. */
export const Platform0XinsiderComPickOfTheDayApi = {
  Polymarket: "polymarket",
} as const;
export type Platform0XinsiderComPickOfTheDayApi =
  | (typeof Platform0XinsiderComPickOfTheDayApi)[keyof typeof Platform0XinsiderComPickOfTheDayApi]
  | (string & {});

export const platform0XinsiderComPickOfTheDayApiSchema: EnumSchema<Platform0XinsiderComPickOfTheDayApi> =
  s.enumOf<Platform0XinsiderComPickOfTheDayApi>(Platform0XinsiderComPickOfTheDayApi);
