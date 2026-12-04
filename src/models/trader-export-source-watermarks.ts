import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  traderExportCategoryWatermarkSchema,
  type TraderExportCategoryWatermark,
} from "./trader-export-category-watermark.js";
import {
  traderExportPnlWatermarkSchema,
  type TraderExportPnlWatermark,
} from "./trader-export-pnl-watermark.js";
import {
  traderExportPositionWatermarkSchema,
  type TraderExportPositionWatermark,
} from "./trader-export-position-watermark.js";
import {
  traderExportTradeWatermarkSchema,
  type TraderExportTradeWatermark,
} from "./trader-export-trade-watermark.js";

export type TraderExportSourceWatermarks = {
  positions: TraderExportPositionWatermark;
  pnl: TraderExportPnlWatermark;
  categories: TraderExportCategoryWatermark;
  trades: TraderExportTradeWatermark;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const traderExportSourceWatermarksSchema: Schema<TraderExportSourceWatermarks> =
  s.object<TraderExportSourceWatermarks>(
    {
      positions: traderExportPositionWatermarkSchema,
      pnl: traderExportPnlWatermarkSchema,
      categories: traderExportCategoryWatermarkSchema,
      trades: traderExportTradeWatermarkSchema,
    },
    { additionalProperties: s.json() },
  );
