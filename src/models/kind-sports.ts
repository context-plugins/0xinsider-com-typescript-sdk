import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const KindSports = {
  Sports: "sports",
  Esports: "esports",
} as const;
export type KindSports = (typeof KindSports)[keyof typeof KindSports] | (string & {});

export const kindSportsSchema: EnumSchema<KindSports> = s.enumOf<KindSports>(KindSports);
