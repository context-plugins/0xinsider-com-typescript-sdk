import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Kind0XinsiderComMarketsApi = {
  Provider: "provider",
  Database: "database",
  Cache: "cache",
  Computed: "computed",
  ClientInput: "client_input",
  Unavailable: "unavailable",
} as const;
export type Kind0XinsiderComMarketsApi =
  | (typeof Kind0XinsiderComMarketsApi)[keyof typeof Kind0XinsiderComMarketsApi]
  | (string & {});

export const kind0XinsiderComMarketsApiSchema: EnumSchema<Kind0XinsiderComMarketsApi> =
  s.enumOf<Kind0XinsiderComMarketsApi>(Kind0XinsiderComMarketsApi);
