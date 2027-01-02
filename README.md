# Tasks API v2

A RESTful Task Management API built with **Node.js, Express 5, TypeScript, and Zod**.

The API provides full CRUD functionality for managing tasks, request validation, centralized error handling, and integration tests.

## Features

- Full CRUD operations for tasks.
- Filter tasks by completion status.
- Request validation with Zod.
- Custom application errors.
- Centralized error-handling middleware.
- Consistent JSON error responses.
- CORS support.
- Request logging with HTTP method, path, status code, and duration.
- Environment variable configuration with dotenv.
- Integration testing with Vitest and Supertest.
- Dependency injection for services, controllers, and routes.

> **Note:** Tasks are stored in memory. Data is reset whenever the server restarts. No database is currently used.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express 5
- **Language:** TypeScript
- **Validation:** Zod
- **Testing:** Vitest, Supertest
- **Development:** tsx
- **Code Quality:** ESLint, Prettier

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd tasks-api-v2
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
PORT=3000
```

You can use `.env.example` as a reference.

The default port is `3000`. The application validates that the port is an integer between `1` and `65535`.

### 4. Start the development server

```bash
npm run dev
```

The API will be available at:

```text
http://localhost:3000
```

The development server automatically restarts when source files change.

## Available Scripts

| Command                | Description                                  |
| ---------------------- | -------------------------------------------- |
| `npm run dev`          | Start the development server with watch mode |
| `npm test`             | Run all tests once                           |
| `npm run typecheck`    | Check TypeScript types                       |
| `npm run lint`         | Run ESLint                                   |
| `npm run format`       | Format files with Prettier                   |
| `npm run format:check` | Check formatting without modifying files     |
| `npm run check`        | Run typecheck, lint, format check, and tests |

## API Endpoints

Base URL: `http://localhost:3000`

| Method | Endpoint            | Success | Possible Errors |
| ------ | ------------------- | ------: | --------------- |
| GET    | `/health`           |     200 | —               |
| GET    | `/tasks`            |     200 | —               |
| GET    | `/tasks?done=true`  |     200 | 400             |
| GET    | `/tasks?done=false` |     200 | 400             |
| GET    | `/tasks/:id`        |     200 | 400, 404        |
| POST   | `/tasks`            |     201 | 400             |
| PUT    | `/tasks/:id`        |     200 | 400, 404        |
| PATCH  | `/tasks/:id`        |     200 | 400, 404        |
| DELETE | `/tasks/:id`        |     204 | 400, 404        |

### Request Validation

**Task ID**

- Must be a positive integer.
- Numeric strings are converted into numbers.

**Create task — POST**

- `title` is required.
- Must be a string.
- Leading and trailing whitespace is trimmed.
- Must contain between 1 and 200 characters after trimming.
- New tasks are created with `done: false`.

**Replace task — PUT**

- Both `title` and `done` are required.
- `title` must be a non-empty string after trimming.
- `done` must be a boolean.

**Update task — PATCH**

- Both fields are optional.
- At least one field must be provided.
- Only provided fields are updated.
- `done` must be a boolean when provided.

**Filter tasks — GET**

- `done` is optional.
- Only `true` and `false` are accepted.

## Error Handling

All errors are processed by centralized error-handling middleware.

### Validation errors — 400

Validation errors return a message and field-specific details.

```json
{
  "error": {
    "message": "Validation failed",
    "details": [
      {
        "field": "title",
        "message": "Too small: expected string to have >=1 characters"
      }
    ]
  }
}
```

The exact validation detail message depends on the failed Zod rule.

### Application errors — 404

```json
{
  "error": {
    "message": "Task with id: 999 not found"
  }
}
```

### Invalid JSON — 400

```json
{
  "error": {
    "message": "invalid JSON"
  }
}
```

### Unexpected server errors — 500

```json
{
  "error": {
    "message": "internal server error"
  }
}
```

## Project Structure

```text
tasks-api-v2/
├── src/
│   ├── controllers/
│   │   └── tasks.controller.ts
│   ├── helpers/
│   │   ├── format-zod-error.ts
│   │   └── validate-with-zod.ts
│   ├── middlewares/
│   │   ├── error-handler.ts
│   │   └── logger.ts
│   ├── routes/
│   │   └── task.routes.ts
│   ├── schemas/
│   │   └── task.schema.ts
│   ├── services/
│   │   └── tasks.service.ts
│   ├── app.ts
│   ├── config.ts
│   ├── errors.ts
│   ├── server.ts
│   └── types.ts
├── tests/
│   └── app.test.ts
├── .env.example
├── .gitignore
├── .prettierrc
├── eslint.config.mjs
├── package.json
├── requests.http
├── tsconfig.json
└── vitest.config.ts
```

### Architecture

The application follows a layered structure:

- **Routes:** Define API endpoints and connect them to controllers.
- **Controllers:** Handle HTTP requests, validate input, call services, and return responses.
- **Services:** Contain task management and business logic.
- **Schemas:** Define request validation rules using Zod.
- **Middlewares:** Handle request logging and centralized errors.
- **Helpers:** Provide reusable validation and error-formatting utilities.
- **Tests:** Verify API behavior through integration tests.

The application uses dependency injection to keep services, controllers, routes, and the Express app independently testable.

## API Usage Examples

All examples use `http://localhost:3000`.

### 1. Health check

```bash
curl -i http://localhost:3000/health
```

**Response — 200 OK**

```json
{
  "message": "everything is ok!"
}
```

### 2. Get all tasks

```bash
curl -i http://localhost:3000/tasks
```

**Response — 200 OK**

```json
[]
```

The task list is initially empty.

### 3. Create a task

```bash
curl -i -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn Express"}'
```

**Response — 201 Created**

```json
{
  "message": "task created!",
  "newTask": {
    "id": 1,
    "title": "Learn Express",
    "done": false
  }
}
```

### 4. Create another task

```bash
curl -i -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Write integration tests"}'
```

**Response — 201 Created**

```json
{
  "message": "task created!",
  "newTask": {
    "id": 2,
    "title": "Write integration tests",
    "done": false
  }
}
```

### 5. Get all tasks again

```bash
curl -i http://localhost:3000/tasks
```

**Response — 200 OK**

```json
[
  {
    "id": 1,
    "title": "Learn Express",
    "done": false
  },
  {
    "id": 2,
    "title": "Write integration tests",
    "done": false
  }
]
```

### 6. Filter completed tasks

```bash
curl -i "http://localhost:3000/tasks?done=true"
```

**Response — 200 OK**

```json
[]
```

### 7. Filter incomplete tasks

```bash
curl -i "http://localhost:3000/tasks?done=false"
```

**Response — 200 OK**

```json
[
  {
    "id": 1,
    "title": "Learn Express",
    "done": false
  },
  {
    "id": 2,
    "title": "Write integration tests",
    "done": false
  }
]
```

### 8. Get a task by ID

```bash
curl -i http://localhost:3000/tasks/1
```

**Response — 200 OK**

```json
{
  "id": 1,
  "title": "Learn Express",
  "done": false
}
```

### 9. Replace a task with PUT

```bash
curl -i -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn TypeScript","done":true}'
```

**Response — 200 OK**

```json
{
  "id": 1,
  "title": "Learn TypeScript",
  "done": true
}
```

### 10. Partially update a task with PATCH

```bash
curl -i -X PATCH http://localhost:3000/tasks/2 \
  -H "Content-Type: application/json" \
  -d '{"done":true}'
```

**Response — 200 OK**

```json
{
  "id": 2,
  "title": "Write integration tests",
  "done": true
}
```

### 11. Delete a task

```bash
curl -i -X DELETE http://localhost:3000/tasks/1
```

**Response — 204 No Content**

No response body is returned.

### 12. Request a task that does not exist

```bash
curl -i http://localhost:3000/tasks/999
```

**Response — 404 Not Found**

```json
{
  "error": {
    "message": "Task with id: 999 not found"
  }
}
```

### 13. Create a task with invalid data

```bash
curl -i -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"   "}'
```

**Response — 400 Bad Request**

```json
{
  "error": {
    "message": "Validation failed",
    "details": [
      {
        "field": "title",
        "message": "Too small: expected string to have >=1 characters"
      }
    ]
  }
}
```

### 14. Send an invalid task ID

```bash
curl -i http://localhost:3000/tasks/abc
```

**Response — 400 Bad Request**

```json
{
  "error": {
    "message": "Validation failed",
    "details": [
      {
        "field": "id",
        "message": "Invalid input: expected number, received NaN"
      }
    ]
  }
}
```

### 15. Send an invalid JSON body

```bash
curl -i -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":'
```

**Response — 400 Bad Request**

```json
{
  "error": {
    "message": "invalid JSON"
  }
}
```

### 16. Request an unknown endpoint

```bash
curl -i http://localhost:3000/unknown
```

**Response — 404 Not Found**

```json
{
  "error": {
    "message": "invalid endpoint"
  }
}
```

> **Note:** Run the examples in order in the same server session if you want the task IDs and responses to match exactly. Restarting the server clears all tasks.

## Testing

The project uses **Vitest** and **Supertest** for integration testing.

The test suite covers:

- Health check and task retrieval.
- Filtering tasks by completion status.
- Creating, replacing, updating, and deleting tasks.
- Invalid IDs and request bodies.
- Validation errors and malformed JSON.
- Missing resources and unknown endpoints.
- Data integrity after failed requests.

Run all tests:

```bash
npm test
```

Run the complete project checks:

```bash
npm run check
```
