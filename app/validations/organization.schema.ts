import { z } from "zod";

export const orgNameSchema = z
  .string()
  .trim()
  .min(1, "Enter an organization name.")
  .max(100, "Organization name must be 100 characters or fewer.");
