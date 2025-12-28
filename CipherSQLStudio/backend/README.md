# CipherSQLStudio Backend

## Setup

1. Copy `.env.example` to `.env` and fill in your credentials.
2. Install dependencies:
   ```
   npm install
   ```
3. Start the server:
   ```
   npm start
   ```

## Folder Structure
- `src/controllers` - Route handlers
- `src/models` - Mongoose models
- `src/routes` - Express routes
- `src/services` - Business logic (Postgres, LLM)
- `src/utils` - Utility functions

## API Endpoints
- `GET /api/assignments` - List assignments
- `GET /api/assignments/:id` - Assignment details
- `POST /api/query` - Execute SQL query
- `POST /api/hint` - Get LLM hint
