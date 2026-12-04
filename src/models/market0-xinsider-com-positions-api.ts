import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Market0XinsiderComPositionsApi = {
  /** Prefixed ID (`mkt_...`). */
  id: string;
  conditionId: string;
  title: string;
  slug?: string;
  eventSlug?: string;
  /** Provider-backed market_canonical category. */
  category?: string;
  /**
   * Provider-reported outcome label (e.g. team name for sports). Separate from `side` because
   * provider labels can diverge from the binary Yes/No axis.
   */
  outcomeLabel?: string;
  endDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const market0XinsiderComPositionsApiSchema: Schema<Market0XinsiderComPositionsApi> =
  s.object<Market0XinsiderComPositionsApi>(
    {
      id: s.string(),
      conditionId: s.string(),
      title: s.string(),
      slug: s.optional(s.string()),
      eventSlug: s.optional(s.string()),
      category: s.optional(s.string()),
      outcomeLabel: s.optional(s.string()),
      endDate: s.optional(s.dateTime()),
      _keysMap: {
        conditionId: "condition_id",
        eventSlug: "event_slug",
        outcomeLabel: "outcome_label",
        endDate: "end_date",
      },
    },
    { additionalProperties: s.json() },
  );
