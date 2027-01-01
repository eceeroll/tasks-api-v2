import type { Task } from "../types.js";
import { NotFoundError } from "../errors.js";
import { UpdateTaskInput } from "../schemas/task.schema.js";

function createTasksService() {
    const tasks: Task[] = [
        { id: 1, title: "go shopping", done: false },
        { id: 2, title: "read book", done: true },
    ];

    let nextId = Math.max(0, ...tasks.map(task => task.id)) + 1;

    const getAll = (): Task[] => [...tasks];

    const getFiltered = (done: boolean): Task[] => tasks.filter(task => task.done === done)

    const getById = (id: number): Task => {
        const task = tasks.find(task => task.id === id);
        if (task === undefined) throw new NotFoundError("Task", id);
        return task;
    };

    const createTask = (title: string): Task => {
        const newTask = {
            id: nextId++,
            title,
            done: false
        };
        tasks.push(newTask);
        return newTask;
    };

    const replaceTask = (id: number, data: {
        title: string,
        done: boolean
    }): Task => {
        const task = getById(id);
        Object.assign(task, data);
        return task;
    }

    const updateTask = (
        id: number,
        data: UpdateTaskInput
    ): Task => {
        const task = getById(id);
        Object.assign(task, data);
        return task;
    };

    const deleteTask = (id: number): void => {
        getById(id); // throws an error if task not found with the id
        const taskIndex = tasks.findIndex(task => task.id === id);
        tasks.splice(taskIndex, 1);
    };

    return {
        getAll,
        getFiltered,
        getById,
        createTask,
        replaceTask,
        updateTask,
        deleteTask,
    };
}

export default createTasksService;