import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  whaleDatasetGenerationInternalSchema,
  whaleDatasetGenerationSchema,
  type WhaleDatasetGeneration,
} from "./whale-dataset-generation.js";

export type WhaleDatasetArtifactManifest = {
  /** Version of the artifact manifest contract. */
  manifestVersion: string;
  /** @default "ndjson" */
  format?: "ndjson";
  /** @default "whale_dataset_v1" */
  schemaVersion?: "whale_dataset_v1";
  /** @default "best_effort_detected_whale_alerts" */
  coverage?: "best_effort_detected_whale_alerts";
  generation: WhaleDatasetGeneration;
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

const whaleDatasetArtifactManifestProperties: s.Shape<WhaleDatasetArtifactManifest> = {
  manifestVersion: s.string(),
  format: s.defaulted(s.literal("ndjson"), "ndjson"),
  schemaVersion: s.defaulted(s.literal("whale_dataset_v1"), "whale_dataset_v1"),
  coverage: s.defaulted(s.literal("best_effort_detected_whale_alerts"), "best_effort_detected_whale_alerts"),
  generation: whaleDatasetGenerationInternalSchema,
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

export const whaleDatasetArtifactManifestInternalSchema: Schema<WhaleDatasetArtifactManifest> =
  s.object<WhaleDatasetArtifactManifest>(whaleDatasetArtifactManifestProperties, {
    additionalProperties: s.json(),
  });

export const whaleDatasetArtifactManifestSchema: Schema<WhaleDatasetArtifactManifest> = s.lazySchema(() =>
  s.object<WhaleDatasetArtifactManifest>(
    {
      ...whaleDatasetArtifactManifestProperties,
      generation: whaleDatasetGenerationSchema,
      contentSha256: s.string().check(s.pattern("^[0-9a-f]{64}$")),
      compressedSha256: s.string().check(s.pattern("^[0-9a-f]{64}$")),
    },
    { additionalProperties: s.json() },
  ),
);
