import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { exploreGroupInternalSchema, exploreGroupSchema, type ExploreGroup } from "../explore-group.js";
import {
  exploreStandaloneInternalSchema,
  exploreStandaloneSchema,
  type ExploreStandalone,
} from "../explore-standalone.js";

export type ExploreEntry = (ExploreGroup & { type: "group" }) | (ExploreStandalone & { type: "standalone" });

export const exploreEntryInternalSchema: Schema<ExploreEntry> = s.discriminatedUnion<ExploreEntry>("type", {
  group: exploreGroupInternalSchema,
  standalone: exploreStandaloneInternalSchema,
});

export const exploreEntrySchema: Schema<ExploreEntry> = s.lazySchema(() =>
  s.discriminatedUnion<ExploreEntry>("type", {
    group: exploreGroupSchema,
    standalone: exploreStandaloneSchema,
  }),
);
