import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  edgeHunterRankedSignalInternalSchema,
  edgeHunterRankedSignalSchema,
  type EdgeHunterRankedSignal,
} from "./edge-hunter-ranked-signal.js";
import {
  edgeHunterSelectionVariantKmgtjuInternalSchema,
  edgeHunterSelectionVariantKmgtjuSchema,
  type EdgeHunterSelectionVariantKmgtju,
} from "./edge-hunter-selection-variant-kmgtju.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

/**
 * Full Edge Hunter signals list envelope. The view literal distinguishes advanced collections,
 * including empty pages.
 */
export type EdgeHunterSignalsResponse = {
  /** @default "list" */
  object?: "list";
  /** @default "signals" */
  view?: "signals";
  data: EdgeHunterRankedSignal[];
  hasMore: boolean;
  nextCursor?: string;
  total?: number;
  meta: ResponseMeta;
  /**
   * Normalized axes requested with a selector or category; omitted on an unselected default read.
   */
  selection?: EdgeHunterSelectionVariantKmgtju;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const edgeHunterSignalsResponseProperties: s.Shape<EdgeHunterSignalsResponse> = {
  object: s.defaulted(s.literal("list"), "list"),
  view: s.defaulted(s.literal("signals"), "signals"),
  data: s.array(s.lazy(() => edgeHunterRankedSignalInternalSchema)),
  hasMore: s.boolean(),
  nextCursor: s.optional(s.string()),
  total: s.optional(s.int()),
  meta: responseMetaInternalSchema,
  selection: s.optional(s.lazy(() => edgeHunterSelectionVariantKmgtjuInternalSchema)),
  _keysMap: {
    hasMore: "has_more",
    nextCursor: "next_cursor",
  },
};

export const edgeHunterSignalsResponseInternalSchema: Schema<EdgeHunterSignalsResponse> =
  s.object<EdgeHunterSignalsResponse>(edgeHunterSignalsResponseProperties, {
    additionalProperties: s.json(),
  });

export const edgeHunterSignalsResponseSchema: Schema<EdgeHunterSignalsResponse> = s.lazySchema(() =>
  s.object<EdgeHunterSignalsResponse>(
    {
      ...edgeHunterSignalsResponseProperties,
      data: s.array(s.lazy(() => edgeHunterRankedSignalSchema)),
      meta: responseMetaSchema,
      selection: s.optional(s.lazy(() => edgeHunterSelectionVariantKmgtjuSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
