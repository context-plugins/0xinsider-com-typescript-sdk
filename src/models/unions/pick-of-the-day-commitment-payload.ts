import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  pickOfTheDayCommitmentPayloadV1Schema,
  type PickOfTheDayCommitmentPayloadV1,
} from "../pick-of-the-day-commitment-payload-v1.js";
import {
  pickOfTheDayCommitmentPayloadV2InternalSchema,
  pickOfTheDayCommitmentPayloadV2Schema,
  type PickOfTheDayCommitmentPayloadV2,
} from "../pick-of-the-day-commitment-payload-v2.js";

/**
 * Select using the entry commitment_version, never implicit payload shape. All historic v1 hashes
 * remain unchanged.
 */
export type PickOfTheDayCommitmentPayload = PickOfTheDayCommitmentPayloadV1 | PickOfTheDayCommitmentPayloadV2;

export const pickOfTheDayCommitmentPayloadInternalSchema: Schema<PickOfTheDayCommitmentPayload> =
  s.of<PickOfTheDayCommitmentPayload>(
    s.union([
      s.lazy(() => pickOfTheDayCommitmentPayloadV1Schema),
      s.lazy(() => pickOfTheDayCommitmentPayloadV2InternalSchema),
    ]),
  );

export const pickOfTheDayCommitmentPayloadSchema: Schema<PickOfTheDayCommitmentPayload> = s.lazySchema(() =>
  s.of<PickOfTheDayCommitmentPayload>(
    s.union([
      s.lazy(() => pickOfTheDayCommitmentPayloadV1Schema),
      s.lazy(() => pickOfTheDayCommitmentPayloadV2Schema),
    ]),
  ),
);
