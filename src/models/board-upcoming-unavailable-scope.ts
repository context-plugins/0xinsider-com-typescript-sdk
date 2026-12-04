import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const BoardUpcomingUnavailableScope = {
  Category: "category",
  Nfl: "nfl",
  Cfb: "cfb",
  Nba: "nba",
  Wnba: "wnba",
  EuroleagueBasketball: "euroleague-basketball",
  Nhl: "nhl",
  Mls: "mls",
  Valorant: "valorant",
  LeagueOfLegends: "league-of-legends",
  CounterStrike2: "counter-strike-2",
  Dota2: "dota-2",
  Registry: "registry",
  Union: "union",
  Wave: "wave",
} as const;
export type BoardUpcomingUnavailableScope =
  | (typeof BoardUpcomingUnavailableScope)[keyof typeof BoardUpcomingUnavailableScope]
  | (string & {});

export const boardUpcomingUnavailableScopeSchema: EnumSchema<BoardUpcomingUnavailableScope> =
  s.enumOf<BoardUpcomingUnavailableScope>(BoardUpcomingUnavailableScope);
