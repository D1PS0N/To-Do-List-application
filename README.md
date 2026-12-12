# To-Do List REST API

Express + MongoDB (Mongoose) REST API with full CRUD, validation, filtering, and global error handling.

## 1. Prerequisites
- Node.js 18+
- MongoDB: either a local instance, or a free MongoDB Atlas cluster

## 2. Install
```bash
npm install express mongoose dotenv
```
(or `npm install` if dependencies are already listed in package.json)

## 3. Configure environment variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Then edit `.env`:

| Variable | Description | Example |
|---|---|---|
| `PORT` | Port the server listens on | `3000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/todo_api` |

### Option A: Local MongoDB
Install MongoDB Community Edition, start it (`mongod`), and use `mongodb://127.0.0.1:27017/todo_api`.

### Option B: MongoDB Atlas (cloud)
1. Create a free cluster at https://www.mongodb.com/atlas
2. Database Access: create a database user and password.
3. Network Access: add your IP address (or `0.0.0.0/0` for testing only).
4. Click Connect > Drivers and copy the URI, for example
   `mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/todo_api?retryWrites=true&w=majority`
5. Paste it as `MONGODB_URI` in `.env`.

## 4. Run
```bash
npm start
```
You should see `MongoDB connected` and `Server running on http://localhost:3000`.

## 5. Test the endpoints
- VS Code REST Client: open `api.http` and click "Send Request".
- Postman: import `postman_collection.json`.

## Endpoints
| Method | Path | Success | Errors |
|---|---|---|---|
| POST | `/api/tasks` | 201 + task | 400 missing/invalid title |
| GET | `/api/tasks` | 200 + array (`?completed=true\|false`) | 400 bad query |
| GET | `/api/tasks/:id` | 200 + task | 404 not found |
| PUT | `/api/tasks/:id` | 200 + updated task | 400, 404 |
| PATCH | `/api/tasks/:id` | 200 + updated task | 400, 404 |
| DELETE | `/api/tasks/:id` | 204 | 404 |

Any unexpected failure returns `500 {"error": "Internal Server Error"}` with no stack trace.

## Project structure
```
server.js              entry point (DB connect + listen)
src/app.js             express app, middleware, routes
src/config/db.js       Mongoose connection
src/models/Task.js     Task schema
src/controllers/       request handlers
src/routes/            route definitions
src/middleware/        404 + global error handler
```
