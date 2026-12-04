import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Stable schema identifier for the selected serialization. */
export const SchemaVersion = {
  TraderExportJsonV1: "trader-export-json-v1",
  TraderExportNdjsonV1: "trader-export-ndjson-v1",
  TraderExportCsvV1: "trader-export-csv-v1",
} as const;
export type SchemaVersion = (typeof SchemaVersion)[keyof typeof SchemaVersion] | (string & {});

export const schemaVersionSchema: EnumSchema<SchemaVersion> = s.enumOf<SchemaVersion>(SchemaVersion);
