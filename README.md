# Habit-Port AI

An AI-powered habit, schedule, and wellness productivity platform.

## Current Stack

- React, TypeScript, Vite frontend
- FastAPI, SQLAlchemy backend
- PostgreSQL database
- Docker Compose development environment

## Run Locally

1. Copy `.env.example` to `.env` and change the database password if needed.
2. Run `docker compose up --build`.
3. Open the frontend at <http://localhost:5173>.
4. Open the API docs at <http://localhost:8000/docs>.

The current vertical slice supports creating habits, listing habits, and checking habits complete. Data is stored in PostgreSQL through the backend; AI, authentication, scheduling, goals, reminders, and analytics are planned for later phases.

## Development Status

Current branch: `develop`
