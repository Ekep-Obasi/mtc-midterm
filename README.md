# Name: Bessong Ekep Obasi Arrey-Etta N01708502

## Setup

1. Make sure Node.js is installed.
2. Install dependencies:
   - `cd backend && npm install`
   - `cd frontend && npm install`

## MongoDB Connection

Create `backend/src/.env` with:

```env
MONGO_URI=your_mongodb_connection_string
PORT=3001
```

## Port Configuration

- Backend: `http://localhost:3001`
- Frontend: `http://localhost:3000`
- Frontend API env (`frontend/.env`):

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## Run the Applications

- Backend: `cd backend && npm run dev`
- Frontend: `cd frontend && npm run dev`

## Required Screenshots to Submit

- MongoDB data persistence
- Task creation
- Task retrieval
- Task status update
- Task deletion
