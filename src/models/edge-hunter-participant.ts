import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EdgeHunterParticipant = {
  providerId?: number;
  logo?: string;
  logoMarkDark?: boolean;
  color?: string;
  headshot?: string;
  headshotRevision?: number;
  tour?: string;
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const edgeHunterParticipantSchema: Schema<EdgeHunterParticipant> = s.object<EdgeHunterParticipant>(
  {
    providerId: s.optional(s.int()),
    logo: s.optional(s.string()),
    logoMarkDark: s.optional(s.boolean()),
    color: s.optional(s.string()),
    headshot: s.optional(s.string()),
    headshotRevision: s.optional(s.int()),
    tour: s.optional(s.string()),
    name: s.string(),
    _keysMap: {
      providerId: "provider_id",
      logoMarkDark: "logo_mark_dark",
      headshotRevision: "headshot_revision",
    },
  },
  { additionalProperties: s.json() },
);
