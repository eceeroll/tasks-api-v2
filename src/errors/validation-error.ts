import { ApiValidationError } from "../types.js";

class ValidationError extends Error {
    readonly response: ApiValidationError;

    constructor(error: ApiValidationError) {
        super("Validation failed");
        this.name = "ValidationError";
        this.response = error;
    }
}

export default ValidationError;