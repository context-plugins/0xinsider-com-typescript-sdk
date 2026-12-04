import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exploreFacetValueSchema, type ExploreFacetValue } from "./explore-facet-value.js";

export type ExploreFacets = {
  categories: ExploreFacetValue[];
  platforms: ExploreFacetValue[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exploreFacetsSchema: Schema<ExploreFacets> = s.object<ExploreFacets>(
  {
    categories: s.array(s.lazy(() => exploreFacetValueSchema)),
    platforms: s.array(s.lazy(() => exploreFacetValueSchema)),
  },
  { additionalProperties: s.json() },
);
