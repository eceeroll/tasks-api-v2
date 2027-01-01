import type { Request, Response } from "express";
import type createTasksService from "../services/tasks.service.js";
import validateWithZod from "../helpers/validate-with-zod.js";
import { createTaskSchema, listTaskQuerySchema, replaceTaskSchema, taskIdParamSchema, updateTaskSchema } from "../schemas/task.schema.js";

type TasksService = ReturnType<typeof createTasksService>;

const createTasksController = (service: TasksService) => {
    const getTasks = (req: Request, res: Response) => {
        const query = validateWithZod(req.query, listTaskQuerySchema);

        const tasks = query.done === undefined
            ? service.getAll()
            : service.getFiltered(query.done)


        return res.status(200).json(tasks);
    };

    const getTaskById = (req: Request, res: Response) => {
        const params = validateWithZod(req.params, taskIdParamSchema);

        const task = service.getById(params.id);

        return res.status(200).json(task);
    };

    const createTask = (req: Request, res: Response) => {
        const body = validateWithZod(req.body, createTaskSchema);

        const newTask = service.createTask(body.title);

        return res.status(201).json({
            message: "task created!",
            newTask,
        });
    };

    const replaceTask = (req: Request, res: Response) => {
        const params = validateWithZod(req.params, taskIdParamSchema);
        const body = validateWithZod(req.body, replaceTaskSchema);

        const replacedTask = service.replaceTask(params.id, body);

        return res.status(200).json(replacedTask);
    };

    const updateTask = (req: Request, res: Response) => {
        const params = validateWithZod(req.params, taskIdParamSchema);
        const body = validateWithZod(req.body, updateTaskSchema);

        const updatedTask = service.updateTask(params.id, body);

        return res.status(200).json(updatedTask);
    };

    const deleteTask = (req: Request, res: Response) => {
        const params = validateWithZod(req.params, taskIdParamSchema);

        service.deleteTask(params.id);

        return res.status(204).end();
    };

    return {
        getTasks,
        getTaskById,
        createTask,
        replaceTask,
        updateTask,
        deleteTask
    };
};

export default createTasksController;