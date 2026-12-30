import type { ApiValidationError } from "../types.js";

class ValidationError extends Error {
    readonly response: ApiValidationError;

    constructor(error: ApiValidationError) {
        super("Validation failed");

        Object.setPrototypeOf(this, new.target.prototype);

        this.name = "ValidationError";
        this.response = error;
    }
}

export default ValidationError;