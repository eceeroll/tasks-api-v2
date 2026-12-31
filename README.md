# Tasks API

A RESTful Task Management API built with **Node.js, Express, TypeScript, and Zod**.

## Features

- CRUD operations for tasks
- Request validation with Zod
- Custom application errors
- Centralized error handling middleware
- JSON error responses
- CORS and request logging

## Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Health check |
| GET | `/tasks` | Get all tasks |
| GET | `/tasks?done=true` | Filter tasks |
| GET | `/tasks/:id` | Get task by ID |
| POST | `/tasks` | Create a task |
| DELETE | `/tasks/:id` | Delete a task |

## Getting Started

```bash
npm install
npm run dev
```

The API runs at `http://localhost:3000`.

## Validation & Error Handling

- **400** – Validation errors and malformed JSON
- **404** – Resource or endpoint not found
- **500** – Unexpected server errors

All errors are handled through centralized error middleware.

## Testing

Use the `requests.http` file to test API endpoints with the VS Code REST Client extension.

```bash
npm run typecheck
```