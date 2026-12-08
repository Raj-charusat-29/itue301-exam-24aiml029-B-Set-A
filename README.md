# SwiftParcel

A courier booking and tracking system built with the MERN stack (MongoDB, Express, React, Node.js).

## MongoDB Setup

1. Ensure MongoDB is running locally on `mongodb://127.0.0.1:27017` (or use a MongoDB Atlas URI).
2. Create `backend/.env` based on `backend/.env.example`:
   ```env
   MONGO_URI=mongodb://127.0.0.1:27017/swiftparcel
   JWT_SECRET=your_jwt_secret_here
   PORT=5000
   SEED_PASSWORD=password123
   ```
3. Create `frontend/.env` based on `frontend/.env.example`:
   ```env
   VITE_API_URL=http://localhost:5000/api/v1
   ```

## Run Steps

### Backend
```bash
cd backend
npm install
npm run seed
npm start
```
The API server runs at `http://localhost:5000` (base path `/api/v1`).

### Frontend
```bash
cd frontend
npm install
npm run dev
```
For a production build:
```bash
npm run build
```

## Richardson Maturity Model Level

**Level 2 (HTTP Verbs & Status Codes)**

SwiftParcel models endpoints as plural nouns (`/api/v1/hubs`, `/api/v1/parcels`) and uses appropriate HTTP methods (`GET`, `POST`, `PATCH`) along with semantic HTTP status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409`, `500`). It is Level 2 rather than Level 3 because responses return clean JSON payloads without HATEOAS hypermedia action links.

## Bundle Size Comparison (`AgentPanel` Lazy Loading)

| Build Mode | Main JS Bundle | Main Size (Raw / Gzip) | Separate `AgentPanel` Chunk |
| --- | --- | --- | --- |
| Before (Normal Import) | `dist/assets/index-Bojuh347.js` | `273.02 kB` / `86.39 kB` | None |
| After (`React.lazy` + `Suspense`) | `dist/assets/index-DwtR4dyc.js` | `274.10 kB` / `86.86 kB` | `dist/assets/AgentPanel-D2s965q4.js` (`0.28 kB` / `0.21 kB` gzip) |

## Hub Cache Performance (`GET /api/v1/hubs`)

| Run | MISS Time (ms) | HIT Time (ms) |
| --- | --- | --- |
| 1 | | |
| 2 | | |
| 3 | | |
| **Average** | | |

**Interpretation:** ________________________________________________________________________

## Scaling to 3 Backend Instances

If 3 instances of the backend run behind a load balancer, each instance holds its own in-memory `node-cache`, so a `PATCH /hubs/:id` on one instance will leave stale hub data in the other two instances; replacing `node-cache` with a shared Redis cache solves this. Similarly, Node's in-process `EventEmitter` and `setTimeout` notifications only exist inside one process and are lost on a crash, so they should be replaced with a persistent message queue such as BullMQ or RabbitMQ. Finally, keeping the Express services completely stateless (using JWTs and shared external stores) allows any instance to handle any request safely.
