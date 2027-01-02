import express, { type Request, type Response } from "express";
import cors from "cors";
import logger from "./middlewares/logger.js";
import errorHandler from "./middlewares/error-handler.js";
import { AppError } from "./errors.js";
import type createTasksService from "./services/tasks.service.js";
import createTasksController from "./controllers/tasks.controller.js";
import createTasksRouter from "./routes/task.routes.js";

type TasksService = ReturnType<typeof createTasksService>;

export const createApp = (service: TasksService) => {
    const app = express();

    app.use(express.json());
    app.use(cors());
    app.use(logger);

    const controller = createTasksController(service);
    const tasksRouter = createTasksRouter(controller);

    // GET /health
    app.get("/health", (req: Request, res: Response) => {
        res.status(200).json({
            message: "everything is ok!",
        });
    });

    app.use("/tasks", tasksRouter);

    // 404 middleware
    app.use((req, res, next) => {
        next(new AppError(404, "invalid endpoint"));
    });

    // Error handler middleware
    app.use(errorHandler);

    return app;
};

export default createApp;
