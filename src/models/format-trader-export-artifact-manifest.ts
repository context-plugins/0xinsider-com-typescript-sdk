import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Serialization used for the decompressed content. */
export const FormatTraderExportArtifactManifest = {
  Json: "json",
  Ndjson: "ndjson",
  Csv: "csv",
} as const;
export type FormatTraderExportArtifactManifest =
  | (typeof FormatTraderExportArtifactManifest)[keyof typeof FormatTraderExportArtifactManifest]
  | (string & {});

export const formatTraderExportArtifactManifestSchema: EnumSchema<FormatTraderExportArtifactManifest> =
  s.enumOf<FormatTraderExportArtifactManifest>(FormatTraderExportArtifactManifest);
