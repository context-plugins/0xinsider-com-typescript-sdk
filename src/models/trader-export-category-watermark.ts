import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TraderExportCategoryWatermark = {
  source: string;
  coverage: string;
  publicationFence: Date | null;
  dataAsOf: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const traderExportCategoryWatermarkSchema: Schema<TraderExportCategoryWatermark> =
  s.object<TraderExportCategoryWatermark>(
    {
      source: s.string(),
      coverage: s.string(),
      publicationFence: s.nullable(s.dateTime()),
      dataAsOf: s.nullable(s.dateTime()),
      _keysMap: {
        publicationFence: "publication_fence",
        dataAsOf: "data_as_of",
      },
    },
    { additionalProperties: s.json() },
  );
