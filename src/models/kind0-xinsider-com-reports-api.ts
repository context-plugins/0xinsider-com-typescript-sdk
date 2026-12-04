import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Kind0XinsiderComReportsApi = {
  Daily: "daily",
  Weekly: "weekly",
  Monthly: "monthly",
} as const;
export type Kind0XinsiderComReportsApi =
  | (typeof Kind0XinsiderComReportsApi)[keyof typeof Kind0XinsiderComReportsApi]
  | (string & {});

export const kind0XinsiderComReportsApiSchema: EnumSchema<Kind0XinsiderComReportsApi> =
  s.enumOf<Kind0XinsiderComReportsApi>(Kind0XinsiderComReportsApi);
