import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TraderExportTradeWatermark = {
  source: string;
  /**
   * sports_esports_rows: the file holds every stored trade in the wallet's sports and esports
   * markets. all_matching_rows on a file written before 2026-10-22, which holds every market's
   * trades.
   */
  coverage: string;
  /** Trade rows the file holds, counted in the same read snapshot as the rows. */
  rows: number;
  firstActivityDate: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const traderExportTradeWatermarkSchema: Schema<TraderExportTradeWatermark> =
  s.object<TraderExportTradeWatermark>(
    {
      source: s.string(),
      coverage: s.string(),
      rows: s.int(),
      firstActivityDate: s.nullable(s.dateOnly()),
      _keysMap: {
        firstActivityDate: "first_activity_date",
      },
    },
    { additionalProperties: s.json() },
  );
