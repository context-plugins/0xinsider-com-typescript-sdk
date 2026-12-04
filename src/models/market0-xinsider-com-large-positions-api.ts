import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Market0XinsiderComLargePositionsApi = {
  /** Prefixed ID (`mkt_...`). */
  id: string;
  conditionId: string;
  title?: string;
  slug?: string;
  eventSlug?: string;
  category?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const market0XinsiderComLargePositionsApiSchema: Schema<Market0XinsiderComLargePositionsApi> =
  s.object<Market0XinsiderComLargePositionsApi>(
    {
      id: s.string(),
      conditionId: s.string(),
      title: s.optional(s.string()),
      slug: s.optional(s.string()),
      eventSlug: s.optional(s.string()),
      category: s.optional(s.string()),
      _keysMap: {
        conditionId: "condition_id",
        eventSlug: "event_slug",
      },
    },
    { additionalProperties: s.json() },
  );
