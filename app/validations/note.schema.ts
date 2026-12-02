import { z } from "zod";

export const noteContentSchema = z
  .string()
  .trim()
  .min(1, "Note must be 1-500 characters.")
  .max(500, "Note must be 1-500 characters.");
