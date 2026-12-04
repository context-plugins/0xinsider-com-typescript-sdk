import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { kindSchema, type Kind } from "./kind.js";

export type ContentSearchResult = {
  /** Backend-owned stable editorial content identifier. */
  contentId: string;
  /** Editorial content kind. */
  kind: Kind;
  /** Backend-owned content slug. */
  slug: string;
  /** Editorial title. */
  title: string;
  /** Search-result excerpt. */
  excerpt: string;
  /** Canonical first-party content URL. */
  url: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contentSearchResultSchema: Schema<ContentSearchResult> = s.object<ContentSearchResult>(
  {
    contentId: s.string(),
    kind: kindSchema,
    slug: s.string(),
    title: s.string(),
    excerpt: s.string(),
    url: s.string(),
    _keysMap: {
      contentId: "content_id",
    },
  },
  { additionalProperties: s.json() },
);
