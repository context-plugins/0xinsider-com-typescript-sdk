import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TraderExportPositionWatermark = {
  source: string;
  coverage: string;
  generation: number | null;
  dataAsOf: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const traderExportPositionWatermarkSchema: Schema<TraderExportPositionWatermark> =
  s.object<TraderExportPositionWatermark>(
    {
      source: s.string(),
      coverage: s.string(),
      generation: s.nullable(s.int()),
      dataAsOf: s.nullable(s.dateTime()),
      _keysMap: {
        dataAsOf: "data_as_of",
      },
    },
    { additionalProperties: s.json() },
  );
