# Job Application Tracker API


## Setup
1. Copy `.env.example` to `.env` and set values.
2. Install dependencies: `npm install`
3. Start MongoDB locally or provide MONGO_URI.
4. Run: `npm run dev`


## Auth flow (example requests)


### Register
POST /api/auth/register
Body JSON: { "name": "Alice", "email": "alice@example.com", "password": "secret" }


### Login
POST /api/auth/login
Body JSON: { "email": "alice@example.com", "password": "secret" }
Response: { token }


Use header: `Authorization: Bearer <token>` for jobs endpoints.


## Jobs endpoints
- POST /api/jobs -> create job
- GET /api/jobs -> list jobs. Query params: status, company, fromDate, toDate, page, limit, sortBy, order
- GET /api/jobs/:id -> get single
- PUT /api/jobs/:id -> update
- DELETE /api/jobs/:id -> delete


Example create body:
{ "company": "Acme Corp", "position": "Engineer", "status": "Applied", "dateApplied": "2025-10-20", "notes": "Applied via referral" }
```