# Move37 Real-Time Polling App (Backend)

## Setup

1. Install dependencies:
   npm install

2. Configure PostgreSQL in .env

3. Setup database:
   npx prisma migrate dev --name init

4. Start server:
   node src/server.js

## REST Endpoints

- POST /users
- GET /users
- POST /polls
- GET /polls
- GET /polls/:id
- POST /votes

## WebSocket

- Connect and emit 'join-poll' (with pollId)
- Emit 'vote' ({ userId, pollId, optionId })
- Listen for 'update' for real-time poll state

