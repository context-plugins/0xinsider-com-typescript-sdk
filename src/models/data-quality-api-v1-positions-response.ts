import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataQualityGroupSchema, type DataQualityGroup } from "./data-quality-group.js";
import {
  status0XinsiderComLargeTradesApiSchema,
  type Status0XinsiderComLargeTradesApi,
} from "./status0-xinsider-com-large-trades-api.js";

/**
 * Writer-backed age and coverage for this page; it is part of the representation and the ETag,
 * while transport cache facts remain in meta.
 */
export type DataQualityApiV1PositionsResponse = {
  /**
   * fresh when every group is fresh, unavailable when every group is unavailable, and partial in
   * every other case.
   */
  status: Status0XinsiderComLargeTradesApi;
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

export const dataQualityApiV1PositionsResponseSchema: Schema<DataQualityApiV1PositionsResponse> =
  s.object<DataQualityApiV1PositionsResponse>(
    {
      status: status0XinsiderComLargeTradesApiSchema,
      asOf: s.optional(s.dateTime()),
      fieldGroups: s.array(s.lazy(() => dataQualityGroupSchema)),
      _keysMap: {
        asOf: "as_of",
        fieldGroups: "field_groups",
      },
    },
    { additionalProperties: s.json() },
  );
