import type { ErrorRequestHandler } from "express";
import { AppError, ValidationError } from "../errors.js";
import formatZodError from "../helpers/format-zod-error.js";

const errorHandler: ErrorRequestHandler = (err, _req, res, next) => {
    if (res.headersSent) return next(err);

    // validation errors
    if (err instanceof ValidationError) {
        return res.status(err.status).json(
            formatZodError(err.details)
        );
    }

    // application errors
    if (err instanceof AppError) {
        return res.status(err.status).json({
            error: {
                message: err.message,
            },
        });
    }

    // invalid JSON body
    if (err instanceof SyntaxError && "status" in err && err.status === 400) {
        return res.status(400).json({
            error: {
                message: "invalid JSON",
            },
        });
    }

    // log unexpected errors
    console.error(err);

    return res.status(500).json({
        error: {
            message: "internal server error",
        },
    });
};

export default errorHandler;