import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusTraderEsportsGameRecordSchema,
  type StatusTraderEsportsGameRecord,
} from "./status-trader-esports-game-record.js";

export type TraderEsportsGameRecord = {
  /**
   * The game, by the same name every holder chip carries in category_win_rate_game: LoL, CS2, Dota
   * 2, Valorant, Call of Duty, Honor of Kings, Mobile Legends: Bang Bang, Overwatch, Rainbow Six
   * Siege, Rocket League or StarCraft II. Match a chip to this row by string equality.
   */
  game: string;
  /**
   * The Polymarket series slug the record is keyed on: league-of-legends, counter-strike, dota-2,
   * valorant, call-of-duty, honor-of-kings, mobile-legends-bang-bang, overwatch, rainbow-six-siege,
   * rocket-league or starcraft-2. The stable key; game is the label.
   */
  seriesSlug: string;
  /** Markets in this game the wallet closed with a profit. */
  wins: number;
  /**
   * Markets in this game it closed with a profit or a loss. A subset of the parent Esports record's
   * decided: the two are read from the same daily rebuild.
   */
  decided: number;
  /** wins / decided in [0,1], truncated to four decimals. Null when status is not_enough_data. */
  winRate: number | null;
  /**
   * The same rule as the parent record: measured when decided cleared min_decided_for_win_rate,
   * not_enough_data when the counts are real but the sample is under the floor. A chip on a market
   * in this game shows this row's rate when it is measured and the Esports bucket's otherwise.
   */
  status: StatusTraderEsportsGameRecord;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const traderEsportsGameRecordSchema: Schema<TraderEsportsGameRecord> =
  s.object<TraderEsportsGameRecord>(
    {
      game: s.string(),
      seriesSlug: s.string(),
      wins: s.int(),
      decided: s.int(),
      winRate: s.nullable(s.float64()),
      status: statusTraderEsportsGameRecordSchema,
      _keysMap: {
        seriesSlug: "series_slug",
        winRate: "win_rate",
      },
    },
    { additionalProperties: s.json() },
  );
