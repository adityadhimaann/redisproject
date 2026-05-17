# Real-Time Shared Sticky Notes

A simple web application to create, update, and delete sticky notes, persisted in Redis.

## Prerequisites

- **Node.js** (v14 or higher)
- **Redis Server** (Running locally on port 6379, or provide a `REDIS_URL`)

## Setup Instructions

### 1. Start Redis

#### Using Docker (Recommended)
```bash
docker run -d --name redis-stack -p 6379:6379 -p 8001:8001 redis/redis-stack:latest
```

#### Running Locally (Native)
If you have Redis installed on your machine, simply run:
```bash
redis-server
```

### 2. Install Dependencies

Navigate to the project directory and run:
```bash
npm install
```

### 3. Run the Application

```bash
npm start
```
The server will start at `http://localhost:3000`.

## Features
- **Persisted Storage**: Notes are stored in a Redis Hash (`sticky_notes`).
- **Real-Time Simulation**: Any changes (add, edit, delete) are instantly synced with the backend.
- **Modern UI**: Clean, responsive grid layout.

## API Endpoints
- `GET /api/notes`: Retrieve all saved notes.
- `POST /api/notes`: Create or update a note (requires `id` and `content`).
- `DELETE /api/notes/:id`: Remove a note by ID.
