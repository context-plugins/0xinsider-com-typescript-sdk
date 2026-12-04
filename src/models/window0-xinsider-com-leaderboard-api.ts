import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Window0XinsiderComLeaderboardApi = {
  _7D: "7d",
  _30D: "30d",
} as const;
export type Window0XinsiderComLeaderboardApi =
  | (typeof Window0XinsiderComLeaderboardApi)[keyof typeof Window0XinsiderComLeaderboardApi]
  | (string & {});

export const window0XinsiderComLeaderboardApiSchema: EnumSchema<Window0XinsiderComLeaderboardApi> =
  s.enumOf<Window0XinsiderComLeaderboardApi>(Window0XinsiderComLeaderboardApi);
