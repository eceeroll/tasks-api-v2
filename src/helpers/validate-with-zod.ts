import { z } from "zod";
import formatZodError from "./format-zod-error.js";
import { ValidationError } from "../errors.js";

function validateWithZod<Output>(
    value: unknown,
    schema: z.ZodType<Output>
): Output {
    const result = schema.safeParse(value);
    // result is a discriminated union:
    // { success: true, data: ... } || 
    // { success: false, error: ...} 

    if (!result.success) {
        throw new ValidationError(result.error.issues);
    }

    return result.data;
}

export default validateWithZod;