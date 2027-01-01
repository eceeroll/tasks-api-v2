import { Router } from "express";
import type createTasksController from "../controllers/tasks.controller.js";

type TaskController = ReturnType<typeof createTasksController>;

const createTasksRouter = (controller: TaskController) => {
    const router = Router();

    // GET /tasks
    router.get("/", controller.getTasks);
    // GET /tasks/:id
    router.get("/:id", controller.getTaskById);
    // POST /tasks
    router.post("/", controller.createTask);
    // PUT /tasks/:id
    router.put("/:id", controller.replaceTask);
    // PATCH /tasks/:id
    router.patch("/:id", controller.updateTask);
    // DELETE /tasks/:id
    router.delete("/:id", controller.deleteTask);

    return router;
};

export default createTasksRouter;