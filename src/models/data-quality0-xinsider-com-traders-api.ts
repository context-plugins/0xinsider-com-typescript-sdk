import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataQualityGroupSchema, type DataQualityGroup } from "./data-quality-group.js";
import { statusDataQualitySchema, type StatusDataQuality } from "./status-data-quality.js";

/**
 * Compact data age and coverage for a response body, always present on the operations that publish
 * it. Read status and as_of to decide whether to use the body at all, and field_groups to see which
 * part is weak. Everything here comes from stored observation clocks, so a cached body reports the
 * same ages a freshly computed one does: meta.cached and meta.cache_age_s stay the only
 * transport-time facts and neither makes this block newer. The per-field audit object is still
 * available through expand=trust; this is the default summary of the same question.
 */
export type DataQuality0XinsiderComTradersApi = {
  /**
   * fresh when every group is fresh, unavailable when every group is unavailable, and partial in
   * every other case.
   */
  status: StatusDataQuality;
  /**
   * The oldest as_of among the groups that carry one: the age of the weakest clock this body rests
   * on. Omitted when no group carries a clock.
   */
  asOf?: Date;
  /**
   * One entry per field group. Entries may be added in later releases, so match on group rather
   * than on position or length.
   */
  fieldGroups: DataQualityGroup[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataQuality0XinsiderComTradersApiSchema: Schema<DataQuality0XinsiderComTradersApi> =
  s.object<DataQuality0XinsiderComTradersApi>(
    {
      status: statusDataQualitySchema,
      asOf: s.optional(s.dateTime()),
      fieldGroups: s.array(s.lazy(() => dataQualityGroupSchema)),
      _keysMap: {
        asOf: "as_of",
        fieldGroups: "field_groups",
      },
    },
    { additionalProperties: s.json() },
  );
