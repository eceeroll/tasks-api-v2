import express, { type Request, type Response } from "express";
import cors from "cors";
import type { Task } from "./types.js";
import {
    createTaskSchema,
    listTaskQuerySchema,
    taskIdParamSchema
} from "./schemas/task.schema.js";
import validateWithZod from "./helpers/validate-with-zod.js";
import logger from "./middlewares/logger.js";
import errorHandler from "./middlewares/error-handler.js";

const app = express();

const tasks: Task[] = [
    { id: 1, title: "go shopping", done: false },
    { id: 2, title: "read book", done: true },
];

app.use(express.json());
app.use(cors());
app.use(logger);

// GET /health
app.get("/health", (req: Request, res: Response) => {
    res.status(200).json({
        message: "everything is ok!",
    });
});

// GET /tasks?done=true
app.get("/tasks", (req: Request, res: Response) => {
    const query = validateWithZod(req.query, listTaskQuerySchema);

    if (query.done === undefined) {
        return res.status(200).json(tasks);
    }

    const filteredTasks = tasks.filter((task) => task.done === query.done);
    return res.status(200).json(filteredTasks);
});

// GET /tasks/:id
app.get("/tasks/:id", (req: Request, res: Response) => {
    const params = validateWithZod(req.params, taskIdParamSchema);

    const task = tasks.find((task) => task.id === params.id);

    if (!task)
        return res.status(404).json({
            message: "task not found",
        });

    return res.status(200).json(task);
});

// POST /tasks
app.post("/tasks", (req: Request, res: Response) => {
    const body = validateWithZod(req.body, createTaskSchema);

    const nextId = Math.max(0, ...tasks.map((task) => task.id)) + 1;

    const newTask = {
        id: nextId,
        title: body.title,
        done: false,
    };

    tasks.push(newTask);

    return res.status(201).json({
        message: "task created!",
        newTask,
    });
});

// DELETE /tasks/:id
app.delete("/tasks/:id", (req: Request, res: Response) => {
    const params = validateWithZod(req.params, taskIdParamSchema);

    const taskIndex = tasks.findIndex((task) => task.id === params.id);

    if (taskIndex === -1)
        return res.status(404).json({
            message: "task not found",
        });

    // remove task
    tasks.splice(taskIndex, 1);

    return res.status(204).end();
});

// 404 middleware
app.use((req: Request, res: Response) => {
    return res.status(404).json({
        message: "invalid endpoint",
    });
});

// error handler middleware
app.use(errorHandler);

export default app;
