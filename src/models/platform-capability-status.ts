import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Every capability the API serves reports supported. The field names a per-capability status so a
 * client can branch on coverage; no other value is emitted.
 */
export const PlatformCapabilityStatus = {
  Supported: "supported",
} as const;
export type PlatformCapabilityStatus =
  | (typeof PlatformCapabilityStatus)[keyof typeof PlatformCapabilityStatus]
  | (string & {});

export const platformCapabilityStatusSchema: EnumSchema<PlatformCapabilityStatus> =
  s.enumOf<PlatformCapabilityStatus>(PlatformCapabilityStatus);
