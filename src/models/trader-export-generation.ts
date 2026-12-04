import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { productScopeSchema, type ProductScope } from "./product-scope.js";
import {
  traderExportSourceWatermarksSchema,
  type TraderExportSourceWatermarks,
} from "./trader-export-source-watermarks.js";

export type TraderExportGeneration = {
  /** Opaque generation identity selected for the coherent read snapshot. */
  id: string;
  selectedAt: Date;
  /** @default "repeatable_read" */
  consistency?: "repeatable_read";
  sourceWatermarks: TraderExportSourceWatermarks;
  /**
   * The markets the file's trades and markets sections hold: sports and esports markets only
   * (export_metadata.scope_note in a JSON or NDJSON file names the sections that still cover every
   * market). Absent on a file written before 2026-10-22, which holds every market; a submit never
   * reuses such a file.
   */
  productScope?: ProductScope;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const traderExportGenerationSchema: Schema<TraderExportGeneration> = s.object<TraderExportGeneration>(
  {
    id: s.string(),
    selectedAt: s.dateTime(),
    consistency: s.defaulted(s.literal("repeatable_read"), "repeatable_read"),
    sourceWatermarks: traderExportSourceWatermarksSchema,
    productScope: s.optional(s.lazy(() => productScopeSchema)),
    _keysMap: {
      selectedAt: "selected_at",
      sourceWatermarks: "source_watermarks",
      productScope: "product_scope",
    },
  },
  { additionalProperties: s.json() },
);
