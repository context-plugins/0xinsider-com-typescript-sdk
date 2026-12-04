import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Consistency = {
  Live: "live",
  Snapshot: "snapshot",
} as const;
export type Consistency = (typeof Consistency)[keyof typeof Consistency] | (string & {});

export const consistencySchema: EnumSchema<Consistency> = s.enumOf<Consistency>(Consistency);
