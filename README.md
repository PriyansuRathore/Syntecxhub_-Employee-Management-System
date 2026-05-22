# Employee Management System

A full-stack MERN employee management system with CRUD operations, validation, responsive UI, and MongoDB persistence.

## Tech stack

- React + Vite frontend
- Node.js + Express backend
- MongoDB with Mongoose

## Features

- Add, list, edit, and delete employees
- Store employee name, role, email, department, and salary
- Frontend form validation
- Backend schema validation and API error handling
- Responsive dashboard layout

## Project structure

```text
task3/
  backend/
  frontend/
```

## Backend setup

1. Open `backend/.env.example` and copy it to `backend/.env`
2. Update `MONGODB_URI` if needed
3. Install dependencies:

```bash
cd backend
npm install
```

4. Start the backend:

```bash
npm run dev
```

The API runs at `http://localhost:5001`.

## Frontend setup

1. Open `frontend/.env.example` and copy it to `frontend/.env`
2. Install dependencies:

```bash
cd frontend
npm install
```

3. Start the frontend:

```bash
npm run dev
```

The frontend will usually run at `http://localhost:5173`.

## API endpoints

- `GET /api/health`
- `GET /api/employees`
- `GET /api/employees/:id`
- `POST /api/employees`
- `PUT /api/employees/:id`
- `DELETE /api/employees/:id`
