import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * complete only on a final body (snapshot.status final). partial for a live range and for a closed
 * range whose body was read before final_after; reason says which. empty when the range has no
 * whale activity.
 */
export const Status0XinsiderComReportsApi = {
  Complete: "complete",
  Partial: "partial",
  Empty: "empty",
} as const;
export type Status0XinsiderComReportsApi =
  | (typeof Status0XinsiderComReportsApi)[keyof typeof Status0XinsiderComReportsApi]
  | (string & {});

export const status0XinsiderComReportsApiSchema: EnumSchema<Status0XinsiderComReportsApi> =
  s.enumOf<Status0XinsiderComReportsApi>(Status0XinsiderComReportsApi);
