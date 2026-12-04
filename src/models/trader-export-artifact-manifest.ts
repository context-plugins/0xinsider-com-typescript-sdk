import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coverageSchema, type Coverage } from "./coverage.js";
import {
  formatTraderExportArtifactManifestSchema,
  type FormatTraderExportArtifactManifest,
} from "./format-trader-export-artifact-manifest.js";
import { schemaVersionSchema, type SchemaVersion } from "./schema-version.js";
import { traderExportGenerationSchema, type TraderExportGeneration } from "./trader-export-generation.js";

export type TraderExportArtifactManifest = {
  /** Version of the artifact manifest contract. */
  manifestVersion: string;
  /** Serialization used for the decompressed content. */
  format: FormatTraderExportArtifactManifest;
  /** Stable schema identifier for the selected serialization. */
  schemaVersion: SchemaVersion;
  /**
   * Sections represented by the artifact. JSON and NDJSON carry the full envelope and trades; CSV
   * carries trade rows only.
   */
  coverage: Coverage;
  generation: TraderExportGeneration;
  /** Number of trade rows written. */
  rowCount: number;
  /** Exact byte count of the decompressed content stream clients receive. */
  contentSizeBytes: number;
  /** Lowercase SHA-256 of the decompressed content bytes. */
  contentSha256: string;
  /** Exact byte count of the gzip-compressed bytes stored by the object provider. */
  compressedSizeBytes: number;
  /**
   * Lowercase SHA-256 of the stored gzip bytes; the multipart ETag is not used as this checksum.
   */
  compressedSha256: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const traderExportArtifactManifestProperties: s.Shape<TraderExportArtifactManifest> = {
  manifestVersion: s.string(),
  format: formatTraderExportArtifactManifestSchema,
  schemaVersion: schemaVersionSchema,
  coverage: coverageSchema,
  generation: traderExportGenerationSchema,
  rowCount: s.int(),
  contentSizeBytes: s.int(),
  contentSha256: s.string(),
  compressedSizeBytes: s.int(),
  compressedSha256: s.string(),
  _keysMap: {
    manifestVersion: "manifest_version",
    schemaVersion: "schema_version",
    rowCount: "row_count",
    contentSizeBytes: "content_size_bytes",
    contentSha256: "content_sha256",
    compressedSizeBytes: "compressed_size_bytes",
    compressedSha256: "compressed_sha256",
  },
};

export const traderExportArtifactManifestInternalSchema: Schema<TraderExportArtifactManifest> =
  s.object<TraderExportArtifactManifest>(traderExportArtifactManifestProperties, {
    additionalProperties: s.json(),
  });

export const traderExportArtifactManifestSchema: Schema<TraderExportArtifactManifest> = s.lazySchema(() =>
  s.object<TraderExportArtifactManifest>(
    {
      ...traderExportArtifactManifestProperties,
      contentSha256: s.string().check(s.pattern("^[0-9a-f]{64}$")),
      compressedSha256: s.string().check(s.pattern("^[0-9a-f]{64}$")),
    },
    { additionalProperties: s.json() },
  ),
);
