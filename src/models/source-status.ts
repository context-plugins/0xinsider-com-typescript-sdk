import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Whether that half returned a truthful source body for this read. */
export const SourceStatus = {
  Ok: "ok",
  Unavailable: "unavailable",
} as const;
export type SourceStatus = (typeof SourceStatus)[keyof typeof SourceStatus] | (string & {});

export const sourceStatusSchema: EnumSchema<SourceStatus> = s.enumOf<SourceStatus>(SourceStatus);
