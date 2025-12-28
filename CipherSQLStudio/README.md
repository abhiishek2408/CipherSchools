# CipherSQLStudio

A browser-based SQL learning platform for practicing SQL queries with real-time execution and intelligent hints.

## Project Structure
- `backend/` - Node.js/Express API, MongoDB, PostgreSQL, LLM integration
- `frontend/` - React app, SCSS, Monaco Editor

## Setup Instructions
See `backend/README.md` and `frontend/README.md` for setup and run instructions.

## Data-Flow Diagram
Add your hand-drawn data-flow diagram as `Data-Flow-Diagram.jpg` in this folder.

## Environment Variables
See `.env.example` files in both backend and frontend folders.

## Technology Choices
- **Frontend:** React, SCSS, Monaco Editor
- **Backend:** Node.js, Express, MongoDB, PostgreSQL
- **LLM:** OpenAI API (or similar)

# Data Flow Diagram (DFD) - Level 1

```mermaid
title CipherSQLStudio - Level 1 DFD

external_entity(User, "User")
database(MongoDB, "MongoDB\n(Assignments, Progress)")
database(PostgreSQL, "PostgreSQL\n(SQL Workspace)")
external_entity(LLM, "LLM API (OpenAI)")
process(Frontend, "Frontend (React)")
process(Backend, "Backend (Node.js/Express)")

User --> Frontend : Uses Web App
Frontend --> Backend : API Requests (Assignments, SQL, Hints)
Backend --> MongoDB : Read/Write Assignments, Progress
Backend --> PostgreSQL : Execute SQL Queries
Backend --> LLM : Request Hint
LLM --> Backend : Hint Response
Backend --> Frontend : API Responses (Assignments, Results, Hints)
Frontend --> User : UI (Assignments, Results, Hints)
```

---

This diagram shows the main data flows between the user, frontend, backend, databases, and LLM API in CipherSQLStudio.

---

# Data Flow Diagram (DFD) - Level 2

```mermaid
title CipherSQLStudio - Level 2 DFD

external_entity(User, "User")
database(MongoDB, "MongoDB\n(Assignments, Progress)")
database(PostgreSQL, "PostgreSQL\n(SQL Workspace)")
external_entity(LLM, "LLM API (OpenAI)")
process(Frontend, "Frontend (React App)")
process(BackendAPI, "Backend API (Express)")
process(AssignmentCtrl, "Assignment Controller")
process(QueryCtrl, "Query Controller")
process(HintCtrl, "Hint Controller")
process(PGService, "PostgreSQL Service")
process(LLMService, "LLM Service")

User --> Frontend : UI Interactions (View, Submit, Request Hint)
Frontend --> BackendAPI : REST API Calls
BackendAPI --> AssignmentCtrl : /assignments
BackendAPI --> QueryCtrl : /query
BackendAPI --> HintCtrl : /hint
AssignmentCtrl --> MongoDB : Get/Save Assignments, Progress
QueryCtrl --> PGService : Execute SQL
PGService --> PostgreSQL : Run Query
HintCtrl --> LLMService : Get Hint
LLMService --> LLM : Prompt/Response
AssignmentCtrl --> BackendAPI : Assignment Data
QueryCtrl --> BackendAPI : Query Results
HintCtrl --> BackendAPI : Hint/Errors
BackendAPI --> Frontend : API Responses
Frontend --> User : Rendered Results, Hints
```

---

This Level 2 DFD details the internal flow between frontend, backend controllers/services, and databases/LLM for CipherSQLStudio.

---

# Data Flow Diagram (DFD) - Level 3

```mermaid
title CipherSQLStudio - Level 3 DFD

external_entity(User, "User")
process(Frontend, "Frontend (React App)")
process(BackendAPI, "Backend API (Express)")
process(AssignmentCtrl, "Assignment Controller")
process(QueryCtrl, "Query Controller")
process(HintCtrl, "Hint Controller")
process(MongooseModel, "Mongoose Assignment Model")
process(UserProgressModel, "Mongoose UserProgress Model")
process(PGService, "PostgreSQL Service")
process(LLMService, "LLM Service")
database(MongoDB, "MongoDB\n(Assignments, Progress)")
database(PostgreSQL, "PostgreSQL\n(SQL Workspace)")
external_entity(LLM, "LLM API (OpenAI)")

User --> Frontend : Selects Assignment / Submits Query / Requests Hint
Frontend --> BackendAPI : API Calls (assignments, query, hint)

%% Assignment Flow
BackendAPI --> AssignmentCtrl : /assignments
AssignmentCtrl --> MongooseModel : find()/create()/update()
MongooseModel --> MongoDB : Read/Write Assignment Data
AssignmentCtrl --> UserProgressModel : update progress
UserProgressModel --> MongoDB : Read/Write Progress
AssignmentCtrl --> BackendAPI : Assignment/Progress Data

%% Query Flow
BackendAPI --> QueryCtrl : /query
QueryCtrl --> PGService : format/validate SQL
PGService --> PostgreSQL : Execute Query
PGService --> QueryCtrl : Query Result/Error
QueryCtrl --> BackendAPI : Query Result/Error

%% Hint Flow
BackendAPI --> HintCtrl : /hint
HintCtrl --> LLMService : Build Prompt
LLMService --> LLM : Send Prompt
LLM --> LLMService : Hint Response
LLMService --> HintCtrl : Parse/Format Hint
HintCtrl --> BackendAPI : Hint/Error

BackendAPI --> Frontend : API Responses (Assignment, Query Result, Hint)
Frontend --> User : Rendered Data, Results, Hints
```

---

This Level 3 DFD shows detailed internal flows for assignment, query, and hint processes in CipherSQLStudio.

---

**Good luck!**
