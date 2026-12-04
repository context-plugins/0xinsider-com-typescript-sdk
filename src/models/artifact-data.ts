import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  whaleDatasetArtifactManifestInternalSchema,
  whaleDatasetArtifactManifestSchema,
  type WhaleDatasetArtifactManifest,
} from "./whale-dataset-artifact-manifest.js";

/**
 * Present only while status is ready: the stored object's identity, so a client can check the
 * download it receives.
 */
export type ArtifactData = {
  /**
   * Stable identity for this completed export artifact; unchanged when a temporary download URL is
   * renewed.
   */
  artifactId: string;
  /** The storage ETag of the object. */
  etag: string | null;
  /** Bytes on the wire (gzip); file_size is the decompressed size. */
  compressedSizeBytes: number | null;
  /** @default "application/x-ndjson" */
  contentType?: "application/x-ndjson";
  /** @default "gzip" */
  contentEncoding?: "gzip";
  /** Immutable source, window, replay handoff, count and hashes of both content and gzip bytes. */
  manifest: WhaleDatasetArtifactManifest | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const artifactDataProperties: s.Shape<ArtifactData> = {
  artifactId: s.string(),
  etag: s.nullable(s.string()),
  compressedSizeBytes: s.nullable(s.int()),
  contentType: s.defaulted(s.literal("application/x-ndjson"), "application/x-ndjson"),
  contentEncoding: s.defaulted(s.literal("gzip"), "gzip"),
  manifest: s.nullable(s.lazy(() => whaleDatasetArtifactManifestInternalSchema)),
  _keysMap: {
    artifactId: "artifact_id",
    compressedSizeBytes: "compressed_size_bytes",
    contentType: "content_type",
    contentEncoding: "content_encoding",
  },
};

export const artifactDataInternalSchema: Schema<ArtifactData> = s.object<ArtifactData>(
  artifactDataProperties,
  { additionalProperties: s.json() },
);

export const artifactDataSchema: Schema<ArtifactData> = s.lazySchema(() =>
  s.object<ArtifactData>(
    {
      ...artifactDataProperties,
      manifest: s.nullable(s.lazy(() => whaleDatasetArtifactManifestSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
