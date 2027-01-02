import { z } from "zod";
import type { ApiValidationError } from "../types.js";

function formatZodError(issues: z.core.$ZodIssue[]): ApiValidationError {
  return {
    error: {
      message: "Validation failed",
      details: issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    },
  };
}

export default formatZodError;
