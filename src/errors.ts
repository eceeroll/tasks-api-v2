import { z } from "zod";

export class AppError extends Error {
    readonly status: number;

    constructor(status: number, message: string) {
        super(message);
        this.status = status;
        this.name = "AppError";
    }
}

export class NotFoundError extends AppError {
    readonly resource: string;
    readonly id: number;

    constructor(resource: string, id: number) {
        super(404, `${resource} with id: ${id} not found`);
        this.resource = resource;
        this.id = id;
        this.name = "NotFoundError";
    }
}

export class ValidationError extends AppError {
    readonly details: z.core.$ZodIssue[];

    constructor(details: z.core.$ZodIssue[]) {
        super(400, "Validation failed");
        this.details = details;
        this.name = "ValidationError";
    }
}