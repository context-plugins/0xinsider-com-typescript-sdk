import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TraderExportPnlWatermark = {
  source: string;
  coverage: string;
  revision: number | null;
  observedAt: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const traderExportPnlWatermarkSchema: Schema<TraderExportPnlWatermark> =
  s.object<TraderExportPnlWatermark>(
    {
      source: s.string(),
      coverage: s.string(),
      revision: s.nullable(s.int()),
      observedAt: s.nullable(s.dateTime()),
      _keysMap: {
        observedAt: "observed_at",
      },
    },
    { additionalProperties: s.json() },
  );
