import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Status0XinsiderComSystemApi = {
  Ok: "ok",
  Degraded: "degraded",
  Down: "down",
  Maintenance: "maintenance",
} as const;
export type Status0XinsiderComSystemApi =
  | (typeof Status0XinsiderComSystemApi)[keyof typeof Status0XinsiderComSystemApi]
  | (string & {});

export const status0XinsiderComSystemApiSchema: EnumSchema<Status0XinsiderComSystemApi> =
  s.enumOf<Status0XinsiderComSystemApi>(Status0XinsiderComSystemApi);
