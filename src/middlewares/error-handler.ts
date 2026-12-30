import type { ErrorRequestHandler } from "express";
import ValidationError from "../errors/validation-error.js";

const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
    if (err instanceof ValidationError) {
        return res.status(400).json(err.response);
    }

    if (
        err instanceof SyntaxError &&
        "status" in err &&
        err.status === 400
    ) {
        return res.status(400).json({
            error: {
                message: "Invalid JSON",
                details: [],
            },
        });
    }

    console.error(err);

    return res.status(500).json({
        error: {
            message: "Internal server error",
            details: [],
        },
    });
};

export default errorHandler;