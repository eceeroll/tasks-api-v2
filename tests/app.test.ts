
import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import { createApp } from "../src/app.js";
import createTasksService from "../src/services/tasks.service.js";
import type { Task } from "../src/types.js";

const seed: Task[] = [
    { id: 1, title: "done task", done: true },
    { id: 2, title: "undone task", done: false },
];

describe("Tasks API", () => {
    let app: ReturnType<typeof createApp>;

    beforeEach(() => {
        app = createApp(createTasksService(seed));
    });

    describe("GET /tasks", () => {
        it("should return an empty list when no tasks exist", async () => {
            const emptyApp = createApp(createTasksService());

            const response = await request(emptyApp).get("/tasks");

            expect(response.status).toBe(200);
            expect(response.body).toEqual([]);
        });

        it("should return all tasks", async () => {
            const response = await request(app).get("/tasks");

            expect(response.status).toBe(200);
            expect(response.body).toEqual(seed);
        });

        it("should return only completed tasks when done is true", async () => {
            const response = await request(app).get("/tasks?done=true");

            expect(response.status).toBe(200);
            expect(response.body).toEqual([seed[0]]);
        });

        it("should return only incomplete tasks when done is false", async () => {
            const response = await request(app).get("/tasks?done=false");

            expect(response.status).toBe(200);
            expect(response.body).toEqual([seed[1]]);
        });

        it("should return 400 when done query is invalid", async () => {
            const response = await request(app).get("/tasks?done=maybe");

            expect(response.status).toBe(400);
            expect(response.body.error.message).toBe("Validation failed");
        });
    });

    describe("GET /tasks/:id", () => {
        it("should return the task when the id exists", async () => {
            const response = await request(app).get("/tasks/1");

            expect(response.status).toBe(200);
            expect(response.body).toEqual(seed[0]);
        });

        it("should return 404 when the task does not exist", async () => {
            const response = await request(app).get("/tasks/999");

            expect(response.status).toBe(404);
            expect(response.body.error.message).toBe("Task with id: 999 not found");
        });

        it("should return 400 when the id is invalid", async () => {
            const response = await request(app).get("/tasks/abc");

            expect(response.status).toBe(400);
            expect(response.body.error.message).toBe("Validation failed");
        });
    });

    describe("POST /tasks", () => {
        it("should create and return a new task", async () => {
            const response = await request(app)
                .post("/tasks")
                .send({ title: "learn express" });

            expect(response.status).toBe(201);
            expect(response.body).toEqual({
                message: "task created!",
                newTask: {
                    id: 3,
                    title: "learn express",
                    done: false,
                },
            });
        });

        it("should return 400 when title contains only whitespace", async () => {
            const response = await request(app)
                .post("/tasks")
                .send({ title: "    " });

            expect(response.status).toBe(400);
            expect(response.body.error.message).toBe("Validation failed");
        });

        it("should return 400 when title is not a string", async () => {
            const response = await request(app)
                .post("/tasks")
                .send({ title: 123 });

            expect(response.status).toBe(400);
            expect(response.body.error.message).toBe("Validation failed");
        });

        it("should return 400 when JSON is invalid", async () => {
            const response = await request(app)
                .post("/tasks")
                .set("Content-Type", "application/json")
                .send('{"title": ');

            expect(response.status).toBe(400);
            expect(response.body.error.message).toBe("invalid JSON");
        });
    });

    describe("PUT /tasks/:id", () => {
        it("should replace the task when the id exists", async () => {
            const response = await request(app)
                .put("/tasks/1")
                .send({
                    title: "updated task",
                    done: false,
                });

            expect(response.status).toBe(200);
            expect(response.body).toEqual({
                id: 1,
                title: "updated task",
                done: false,
            });

            const getResponse = await request(app).get("/tasks/1");

            expect(getResponse.body).toEqual({
                id: 1,
                title: "updated task",
                done: false,
            });
        });

        it("should return 404 when the task does not exist", async () => {
            const response = await request(app)
                .put("/tasks/999")
                .send({
                    title: "updated task",
                    done: false,
                });

            expect(response.status).toBe(404);
            expect(response.body.error.message).toBe("Task with id: 999 not found");
        });

        it("should return 400 when the id is invalid", async () => {
            const response = await request(app)
                .put("/tasks/abc")
                .send({
                    title: "updated task",
                    done: false,
                });

            expect(response.status).toBe(400);
            expect(response.body.error.message).toBe("Validation failed");
        });

        it("should return 400 when the request body is incomplete", async () => {
            const response = await request(app)
                .put("/tasks/1")
                .send({ title: "updated task" });

            expect(response.status).toBe(400);
            expect(response.body.error.message).toBe("Validation failed");

            const getResponse = await request(app).get("/tasks/1");

            expect(getResponse.body).toEqual(seed[0]);
        });
    });

    describe("PATCH /tasks/:id", () => {
        it("should update only the provided fields", async () => {
            const response = await request(app)
                .patch("/tasks/1")
                .send({ title: "new title" });

            expect(response.status).toBe(200);
            expect(response.body).toEqual({
                id: 1,
                title: "new title",
                done: true,
            });

            const getResponse = await request(app).get("/tasks/1");

            expect(getResponse.body).toEqual({
                id: 1,
                title: "new title",
                done: true,
            });
        });

        it("should update only the done field", async () => {
            const response = await request(app)
                .patch("/tasks/2")
                .send({ done: true });

            expect(response.status).toBe(200);
            expect(response.body).toEqual({
                id: 2,
                title: "undone task",
                done: true,
            });

            const getResponse = await request(app).get("/tasks/2");

            expect(getResponse.body).toEqual({
                id: 2,
                title: "undone task",
                done: true,
            });
        });

        it("should return 404 when the task does not exist", async () => {
            const response = await request(app)
                .patch("/tasks/999")
                .send({ title: "new task" });

            expect(response.status).toBe(404);
            expect(response.body.error.message).toBe("Task with id: 999 not found");
        });

        it("should return 400 when the id is invalid", async () => {
            const response = await request(app)
                .patch("/tasks/abc")
                .send({ title: "new task" });

            expect(response.status).toBe(400);
            expect(response.body.error.message).toBe("Validation failed");

            const getResponse = await request(app).get("/tasks/1");

            expect(getResponse.body).toEqual(seed[0]);
        });

        it("should return 400 when the request body is empty", async () => {
            const response = await request(app)
                .patch("/tasks/1")
                .send({});

            expect(response.status).toBe(400);
            expect(response.body.error.message).toBe("Validation failed");

            const getResponse = await request(app).get("/tasks/1");

            expect(getResponse.body).toEqual(seed[0]);
        });

        it("should return 400 when title is not a string", async () => {
            const response = await request(app)
                .patch("/tasks/1")
                .send({ title: 123 });

            expect(response.status).toBe(400);
            expect(response.body.error.message).toBe("Validation failed");

            const getResponse = await request(app).get("/tasks/1");

            expect(getResponse.body).toEqual(seed[0]);
        });

        it("should return 400 when done is not a boolean", async () => {
            const response = await request(app)
                .patch("/tasks/1")
                .send({ done: "true" });

            expect(response.status).toBe(400);
            expect(response.body.error.message).toBe("Validation failed");

            const getResponse = await request(app).get("/tasks/1");

            expect(getResponse.body).toEqual(seed[0]);
        });
    });

    describe("DELETE /tasks/:id", () => {
        it("should delete the task when the id exists", async () => {
            const response = await request(app).delete("/tasks/1");

            expect(response.status).toBe(204);

            const getResponse = await request(app).get("/tasks/1");

            expect(getResponse.status).toBe(404);
            expect(getResponse.body.error.message).toBe("Task with id: 1 not found");

            const secondDeleteResponse = await request(app).delete("/tasks/1");

            expect(secondDeleteResponse.status).toBe(404);
            expect(secondDeleteResponse.body.error.message).toBe("Task with id: 1 not found");
        });

        it("should return 404 when the task does not exist", async () => {
            const response = await request(app).delete("/tasks/999");

            expect(response.status).toBe(404);
            expect(response.body.error.message).toBe("Task with id: 999 not found");
        });

        it("should return 400 when the id is invalid", async () => {
            const response = await request(app).delete("/tasks/abc");

            expect(response.status).toBe(400);
            expect(response.body.error.message).toBe("Validation failed");
        });
    });

    describe("Unknown routes", () => {
        it("should return 404 for an unknown endpoint", async () => {
            const response = await request(app).get("/unknown");

            expect(response.status).toBe(404);
            expect(response.body.error.message).toBe("invalid endpoint");
        });
    });
});
