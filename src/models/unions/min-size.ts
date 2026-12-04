import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type MinSize = string | number;

export const minSizeInternalSchema: Schema<MinSize> = s.of<MinSize>(s.union([s.string(), s.float64()]));

export const minSizeSchema: Schema<MinSize> = s.lazySchema(() =>
  s.of<MinSize>(s.union([s.string(), s.float64().check(s.gte(0), s.lte(1000000000000000))])),
);
