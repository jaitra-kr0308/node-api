# autopilot-node-api

Node.js + Express REST API demo for AutoPilot.

## Endpoints
- `GET /` — Service metadata
- `GET /api/hello` — Greeting response
- `GET /api/status` — Status & item count
- `GET /health` — Health check (`{"status":"UP"}`)
- `GET /api/items`, `POST /api/items`, `DELETE /api/items/{id}` — In-memory CRUD

## Local Run
`npm install && npm test && npm start` (port `8080`)
