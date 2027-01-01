import * as z from "zod";

// POST /tasks
// Validates the request body.
// - title must be a string.
// - Trims leading and trailing whitespace.
// - Must contain 1-200 characters after trimming.
export const createTaskSchema = z.object({
  title: z.string().trim().min(1).max(200),
});

// GET /tasks?done=true
// Validates query parameters.
// - done is optional.
// - Only accepts the strings "true" or "false".
// - Transforms the accepted string into a boolean.
export const listTaskQuerySchema = z.object({
  done: z
    .enum(["true", "false"])
    .transform((value) => value === "true")
    .optional(),
});

// GET /tasks/:id
// Validates route parameters.
// - Coerces the string ID into a number.
// - Must be an integer.
// - Must be greater than zero.
export const taskIdParamSchema = z.object({
  id: z.coerce.number().int().positive(),
});


// PUT /tasks/:id
// Validates the request body.
// - title and done are both required.
// - Trims leading and trailing whitespace from title.
// - title must contain 1-200 characters after trimming.
// - Only accepts "true" or "false" for done.
// - Transforms done into a boolean.
export const replaceTaskSchema = z.object({
  title: z.string().trim().min(1).max(200),
  done: z.enum(["true", "false"]).transform(value => value === "true")
});

// PATCH /tasks/:id
// Validates the request body.
// - title and done are both optional.
// - Trims leading and trailing whitespace from title.
// - title must contain 1-200 characters after trimming.
// - Only accepts "true" or "false" for done.
// - Transforms done into a boolean.
// - At least one field must be provided.
export const updateTaskSchema = z.object({
  title: z.string().trim().min(1).max(200).optional(),
  done: z
    .enum(["true", "false"])
    .transform(value => value === "true")
    .optional()
}).refine(
  data => data.title !== undefined || data.done !== undefined,
  { message: "At least one field must be provided" }
);

export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type ListTaskQuery = z.infer<typeof listTaskQuerySchema>;
export type TaskIdParams = z.infer<typeof taskIdParamSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;
export type ReplaceTaskInput = z.infer<typeof replaceTaskSchema>;