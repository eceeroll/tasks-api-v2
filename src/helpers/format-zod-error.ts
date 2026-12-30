import { ZodError } from "zod";
import { ApiValidationError } from "../types.js";

function formatZodError(zodError: ZodError): ApiValidationError {
  const error: ApiValidationError = {
    error: {
      message: "Validation failed",
      details: [],
    },
  };

  for (const issue of zodError.issues) {
    error.error.details.push({
      field: issue.path.join("."),
      message: issue.message,
    });
  }

  return error;
}

export default formatZodError;
