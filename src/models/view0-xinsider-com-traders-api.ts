import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { anchorSchema, type Anchor } from "./anchor.js";
import { sectionSchema, type Section } from "./section.js";

/**
 * Representation parameters applied to this body. Present only when the request sent `from`, `to`
 * or `sections`; omitted otherwise, which is what keeps a no-parameter response identical to the
 * one this route served before the parameters existed.
 */
export type View0XinsiderComTradersApi = {
  /**
   * Inclusive UTC lower bound applied to the daily series; null when the request left the series
   * unbounded below.
   */
  from: string | null;
  /**
   * Inclusive UTC upper bound applied to the daily series; null when the request left the series
   * unbounded above.
   */
  to: string | null;
  /**
   * Sections this body carries, in the order the object publishes them, whatever order the query
   * listed.
   */
  sections: Section[];
  /**
   * Points in the full stored daily series, before the window. Compare with entries_in_window to
   * tell a clipped chart from a wallet that really has that many days.
   */
  entriesTotal: number;
  /**
   * Points of the daily series inside the window. Equal to entries_total when no bound narrowed it,
   * and reported whether or not entries was among the requested sections.
   */
  entriesInWindow: number;
  /**
   * The last daily point strictly before `from`: the cumulative baseline the window was cut away
   * from. null when the request set no lower bound, or when the window starts at or before the
   * first stored point and the slice already begins at the start of the history. Cumulative values
   * in `entries` and `drawdown` are never rebased to the window, so this is the figure to subtract
   * for a window-relative change.
   */
  anchor: Anchor | null;
};

export const view0XinsiderComTradersApiSchema: Schema<View0XinsiderComTradersApi> =
  s.object<View0XinsiderComTradersApi>({
    from: s.nullable(s.dateOnly()),
    to: s.nullable(s.dateOnly()),
    sections: s.array(s.lazy(() => sectionSchema)),
    entriesTotal: s.int(),
    entriesInWindow: s.int(),
    anchor: s.nullable(s.lazy(() => anchorSchema)),
    _keysMap: {
      entriesTotal: "entries_total",
      entriesInWindow: "entries_in_window",
    },
  });
