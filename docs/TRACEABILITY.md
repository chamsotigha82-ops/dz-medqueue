# Requirement tracking

Statuses: Not started, In progress, Created, Tested, Verified. IDs are defined in
[REQUIREMENTS.md](REQUIREMENTS.md).

| ID | Requirement | Implementation / deliverable | Evidence required | Status | Evidence so far |
| --- | --- | --- | --- | --- | --- |
| FR1 | Authentication by role | Auth service, sign-in screens | API tests | Not started | - |
| FR2 | Consultation day | Day service and screen | Integration test | Not started | - |
| FR3 | Online ticket | Ticket service, patient screen | Integration and end-to-end tests | Not started | - |
| FR4 | Real-time calling dashboard | Dashboard, WebSocket | Two-browser check | Not started | - |
| FR5 | QR ticket | QR component | Scan on a phone | Not started | - |
| FR6 | CSV specialty import | Importer, backend/data/specialties.csv | Unit test, seed output | Not started | - |
| BR1 | 10 and 20 min durations | Visit reasons | Unit test | Not started | - |
| BR2 | Emergency priority | Queue ordering | Unit and API tests | Not started | - |
| BR3 | Cascading recalculation | Estimate function | Unit tests | Not started | - |
| BR4 | Strict state machine | State service | Transition tests | Not started | - |
| N1 | Python framework, layers | backend/app/ | Code review | Not started | - |
| N2 | REST, status codes, /docs | API routes | API tests, live /docs | Not started | - |
| N3 | PostgreSQL and ORM | SQLAlchemy, Neon | Migration run | Not started | - |
| N4 | React, state, UI framework | frontend/ | Build log | Not started | - |
| N5 | Lint, format, dependencies | Config and dependency files | CI jobs | Tested | black, ruff, ESLint and Prettier pass in CI (PR #1) |
| N6 | No secrets in code | .env.example, .gitignore | Secret scan of history | Created | .env.example and .gitignore committed |
| N7 | At least 5 unit tests | backend/tests/unit | CI report | Not started | - |
| N8 | At least 2 integration tests | backend/tests/integration | CI report | Not started | - |
| N9 | Robust error handling | Error handlers, UI states | Failure tests | Not started | - |
| N10 | JWT expiry, hashed passwords | Security module | Tests, database inspection | Not started | - |
| N11 | RBAC and ownership | Route dependencies | 401 and 403 tests | Not started | - |
| N12 | Validation and CORS | Pydantic, Zod, settings | 422 and CORS tests | Not started | - |
| N13 | Indexes, no N+1 | Migrations, eager loading | Query count check | Not started | - |
| N14 | Loading, health, cold start | UI states, /health | Live check after sleep | Created | /health tested in CI; waking message not yet tested |
| N15 | Free hosting, no stored uploads | Hosting setup | Account plans, review | Not started | - |
| N16 | Branches, PRs, CI, badges | Solo workflow, ci.yml | GitHub history, green run | Created | Feature branches, PR #1, CI and README badge |
| N17 | Public deployment | Vercel, Render, Neon | Live URLs tested | Not started | - |
| M1 | Week 1 design milestone | Repository, draft UML, board | Commit and board | Not started | - |
| D1 | Source, .gitignore, .env.example | Repository | Clean clone builds | Not started | - |
| D2 | History, branches, PRs | GitHub | PR list | Created | History and PR #1 on GitHub |
| D3 | Complete README | README.md | Every link and account tried | Not started | - |
| D4 | Green CI | .github/workflows/ | Run link | Verified | CI run 53017022109 passed (PR #1) |
| D5 | Migrations | backend/alembic/ | Rebuild from empty | Not started | - |
| D6 | Seed script | backend/seed.py | Run on empty database | Not started | - |
| D7 | Six UML diagrams | docs/uml/, docs/UML.md | Render and compare with code | Created | First draft rendered and visually checked; not yet compared with code |
| D8 | Decision record | docs/ADR.md | Three topics, 1-2 pages | Created | First draft |
| D9 | Online API documentation | /docs | Live page | Not started | - |
| D10 | Deployment guide | docs/DEPLOYMENT.md | Followed during deployment | Not started | - |
| D11 | Public Kanban | GitHub Projects | Link opens signed out | Not started | - |
| D12 | Two sprint reports | docs/SPRINT_1.md, SPRINT_2.md | Match board and history | Not started | - |
| D13 | Deployed app and API | Public URLs | Each role tested | Not started | - |
| D14 | 8-12 slides | docs/presentation.pptx | Visual check, slide count | Not started | - |
| D15 | Live code audit | Walkthroughs and exercises | Student practice run | Not started | - |
