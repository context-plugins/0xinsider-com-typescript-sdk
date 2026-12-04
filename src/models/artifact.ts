import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contentTypeSchema, type ContentType } from "./content-type.js";
import {
  traderExportArtifactManifestInternalSchema,
  traderExportArtifactManifestSchema,
  type TraderExportArtifactManifest,
} from "./trader-export-artifact-manifest.js";

/**
 * Present only while status is ready: the stored object's identity, so a client can check the
 * download it receives.
 */
export type Artifact = {
  /**
   * Stable identity for this completed export artifact; unchanged when a temporary download URL is
   * renewed.
   */
  artifactId: string;
  /** The storage ETag of the object. */
  etag: string | null;
  /** Bytes on the wire (gzip); file_size is the decompressed size. */
  compressedSizeBytes: number | null;
  contentType: ContentType;
  /** @default "gzip" */
  contentEncoding?: "gzip";
  /**
   * Immutable manifest for artifacts generated with manifest support; null on historical artifacts
   * written before this contract.
   */
  manifest: TraderExportArtifactManifest | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const artifactProperties: s.Shape<Artifact> = {
  artifactId: s.string(),
  etag: s.nullable(s.string()),
  compressedSizeBytes: s.nullable(s.int()),
  contentType: contentTypeSchema,
  contentEncoding: s.defaulted(s.literal("gzip"), "gzip"),
  manifest: s.nullable(s.lazy(() => traderExportArtifactManifestInternalSchema)),
  _keysMap: {
    artifactId: "artifact_id",
    compressedSizeBytes: "compressed_size_bytes",
    contentType: "content_type",
    contentEncoding: "content_encoding",
  },
};

export const artifactInternalSchema: Schema<Artifact> = s.object<Artifact>(artifactProperties, {
  additionalProperties: s.json(),
});

export const artifactSchema: Schema<Artifact> = s.lazySchema(() =>
  s.object<Artifact>(
    {
      ...artifactProperties,
      manifest: s.nullable(s.lazy(() => traderExportArtifactManifestSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
