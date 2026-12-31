# Architecture decision record

## ADR 1: Queue model and concurrency

**Context.** Tickets follow a strict life cycle, and two requests may arrive at the same moment
(two patients booking, two staff members calling the next patient).

**Alternatives.** (a) Store each ticket's position and estimated time and rewrite them on every
change. (b) Store only facts (number, urgency, status, timestamps) and compute order and estimates
when read. (c) Keep the queue in server memory.

**Decision.** (b). A status column driven by one transition table in a service. Writes lock the
consultation day row (`SELECT ... FOR UPDATE`). Unique constraints guarantee one number per day, one
current patient per day and one active ticket per patient per day.

**Consequences.** Estimates cannot go stale and the calculation is a pure, testable function. Each
read recomputes the queue, which is cheap for one clinic's day. Booking is serialised per day.

## ADR 2: External data, real time and indexing

**Context.** The project must import a CSV of specialties and show changes live, on free hosting.

**Alternatives.** Import by upload screen or by seed script; QR code built by a web service or in the
browser; polling only, server-sent events or WebSocket.

**Decision.** The CSV ships with the repository and is imported by the seed script, which validates
each row, reports rejected ones and can be re-run safely. QR codes are generated in the browser, so
no external API can fail or time out. A WebSocket only signals "queue changed"; clients then read
through the REST API, with 15 s polling as fallback. Indexes cover foreign keys and
(day, status, urgency, number).

**Consequences.** No runtime dependency on a third-party API and one place for access control.
The WebSocket hub is in memory, so it assumes a single server instance.

## ADR 3: Security and free-tier deployment

**Context.** Patients must only see their own data; hosting must cost nothing and needs no card.

**Alternatives.** Argon2 or bcrypt; role checks inside each route or as reusable dependencies;
server sessions or JWT; Neon or Supabase.

**Decision.** Argon2 password hashes, JWT valid 8 hours, role and ownership checks as FastAPI
dependencies and service rules. React on Vercel, FastAPI on Render, PostgreSQL on Neon. CORS lists
only the deployed frontend and localhost. Secrets are environment variables.

**Consequences.** A token cannot be revoked before it expires. Render's free service sleeps after
15 idle minutes, so the app exposes `/health` and shows a waking-up message.
