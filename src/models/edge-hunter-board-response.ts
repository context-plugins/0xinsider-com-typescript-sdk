import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  edgeHunterBoardInternalSchema,
  edgeHunterBoardSchema,
  type EdgeHunterBoard,
} from "./edge-hunter-board.js";
import {
  edgeHunterSelectionVariantKmgtjuInternalSchema,
  edgeHunterSelectionVariantKmgtjuSchema,
  type EdgeHunterSelectionVariantKmgtju,
} from "./edge-hunter-selection-variant-kmgtju.js";
import { responseMetaInternalSchema, responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type EdgeHunterBoardResponse = {
  /** @default "edge_hunter" */
  object?: "edge_hunter";
  /**
   * The full Max-only Edge Hunter board. Defaults cover all sports and esports with B grade floor,
   * 48-hour horizon and at most 30 rows; common selections, legacy category, min_grade and limit
   * narrow that projection. No pagination or ETag. Rows add frozen market_context discovery
   * metadata.
   */
  data: EdgeHunterBoard;
  meta: ResponseMeta;
  /**
   * Normalized axes requested with a selector or category; omitted on an unselected default read.
   */
  selection?: EdgeHunterSelectionVariantKmgtju;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const edgeHunterBoardResponseProperties: s.Shape<EdgeHunterBoardResponse> = {
  object: s.defaulted(s.literal("edge_hunter"), "edge_hunter"),
  data: edgeHunterBoardInternalSchema,
  meta: responseMetaInternalSchema,
  selection: s.optional(s.lazy(() => edgeHunterSelectionVariantKmgtjuInternalSchema)),
};

export const edgeHunterBoardResponseInternalSchema: Schema<EdgeHunterBoardResponse> =
  s.object<EdgeHunterBoardResponse>(edgeHunterBoardResponseProperties, { additionalProperties: s.json() });

export const edgeHunterBoardResponseSchema: Schema<EdgeHunterBoardResponse> = s.lazySchema(() =>
  s.object<EdgeHunterBoardResponse>(
    {
      ...edgeHunterBoardResponseProperties,
      data: edgeHunterBoardSchema,
      meta: responseMetaSchema,
      selection: s.optional(s.lazy(() => edgeHunterSelectionVariantKmgtjuSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
