import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { comboCoverageSchema, type ComboCoverage } from "./combo-coverage.js";
import { comboFillInternalSchema, comboFillSchema, type ComboFill } from "./combo-fill.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import { sortSchema, type Sort } from "./sort.js";
import { windowSchema, type Window } from "./window.js";

export type ComboFillsResponse = {
  /** @default "list" */
  object?: "list";
  data: ComboFill[];
  sort: Sort;
  window: Window;
  limit: number;
  coverage: ComboCoverage;
  /** A continuation is available based on page fullness. Its next page may be empty. */
  hasMore: boolean;
  /** Exclusive block_number:log_index continuation for recent ordering. */
  nextCursor?: string;
  /** Continuation offset for largest or payout ordering. */
  nextOffset?: number;
  meta: ResponseMeta;
  /** Not computed for combo fill pages; omitted. */
  total?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const comboFillsResponseProperties: s.Shape<ComboFillsResponse> = {
  object: s.defaulted(s.literal("list"), "list"),
  data: s.array(s.lazy(() => comboFillInternalSchema)),
  sort: sortSchema,
  window: windowSchema,
  limit: s.int(),
  coverage: comboCoverageSchema,
  hasMore: s.boolean(),
  nextCursor: s.optional(s.string()),
  nextOffset: s.optional(s.int()),
  meta: responseMetaInternalSchema,
  total: s.optional(s.int()),
  _keysMap: {
    hasMore: "has_more",
    nextCursor: "next_cursor",
    nextOffset: "next_offset",
  },
};

export const comboFillsResponseInternalSchema: Schema<ComboFillsResponse> = s.object<ComboFillsResponse>(
  comboFillsResponseProperties,
  { additionalProperties: s.json() },
);

export const comboFillsResponseSchema: Schema<ComboFillsResponse> = s.lazySchema(() =>
  s.object<ComboFillsResponse>(
    {
      ...comboFillsResponseProperties,
      data: s.array(s.lazy(() => comboFillSchema)),
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
