# Requirements

Source: the professor's document "Projets GL 2025/2026", Projet 2 and the common sections 2 to 4.

**Two kinds of statement are kept apart.** FR, BR and N items come from the professor. R items are
engineering decisions made to fill gaps; they were approved by the student, not set by the professor.

## 1. Overview

DZ-MedQueue manages a medical office's waiting queue in real time. A patient takes a ticket remotely
and follows the estimated time of their turn instead of waiting up to 3 hours on site.

Targeted skills (professor): strict state machine, cascading dynamic computation, priority management.

## 2. Actors

| Actor | Description |
| --- | --- |
| Patient | Takes a ticket online and follows it |
| Secretary | Runs the consultation day and the queue |
| Doctor | Calls, starts and finishes consultations |

The professor names "Secrétaire/Médecin" and "Patient"; the split into two staff roles is R2.

## 3. Functional requirements (professor)

| ID | Requirement |
| --- | --- |
| FR1 | Authentication for Secrétaire/Médecin and Patient |
| FR2 | Creation of a consultation day |
| FR3 | Online ticket taking |
| FR4 | Real-time dashboard for calling the next patient |
| FR5 | Ticket with a QR code, generated without a paid service |
| FR6 | Initial import of a normalized CSV of medical specialties and average durations |

## 4. Business rules (professor)

| ID | Rule |
| --- | --- |
| BR1 | Standard durations: Contrôle 10 min, Consultation 20 min |
| BR2 | Urgence has priority at the head of the queue |
| BR3 | If a patient is Absent or runs late, all following estimated times are recalculated |
| BR4 | EN_ATTENTE → APPELE → EN_CONSULTATION → TERMINE (or ABSENT); illegal transitions are forbidden |

## 5. Non-functional requirements (professor)

| ID | Requirement |
| --- | --- |
| N1 | FastAPI or Django REST; Routes → Services → Models/Repositories; no complex logic in routes |
| N2 | REST verbs and status codes (200, 201, 400, 401, 403, 404, 409, 422); automatic /docs |
| N3 | PostgreSQL on Neon or Supabase through an ORM; no concatenated SQL |
| N4 | React with Vite; Context API or Zustand; Tailwind CSS or Material-UI |
| N5 | black, ruff or flake8, ESLint, Prettier with committed configuration; clean dependency files |
| N6 | No secrets in code; .env ignored; .env.example up to date |
| N7 | At least 5 unit tests on pure business logic, independent of any production database |
| N8 | At least 2 backend integration tests, from HTTP request to test database |
| N9 | Errors and unavailable services never crash the app or blank the screen |
| N10 | JWT with expiry; bcrypt or argon2 password hashing |
| N11 | Server-side RBAC and ownership checks |
| N12 | Typed validation on both sides; CORS limited to the deployed frontend and localhost |
| N13 | Indexes on foreign keys and filter/sort columns; no N+1 queries |
| N14 | Loading indicators; GET /health; clear message during cold start |
| N15 | Free hosting only, without a bank card; no uploaded files on Render's disk |
| N16 | Feature and fix branches, Pull Requests, GitHub Actions (lint, tests, build), README badges |
| N17 | Publicly deployed: Vercel, Cloudflare Pages or Firebase; Render; Neon or Supabase |

Solo work, approved by the professor, replaces peer approval of Pull Requests and the split of work
between three members.

## 6. Engineering decisions

| ID | Decision |
| --- | --- |
| R1 | One clinic, one doctor, at most one consultation day per date |
| R2 | Roles PATIENT, SECRETARY, DOCTOR. Patients self-register; staff accounts are seeded |
| R3 | Day: PLANNED → OPEN → CLOSED. Booking while planned or open; calling only while open. No closing while a ticket is APPELE or EN_CONSULTATION. Waiting tickets of a closed day stay EN_ATTENTE, read-only, shown as "not seen" |
| R4 | Sequential numbers per day; one active ticket per patient per day; no patient cancellation |
| R5 | Emergencies are declared by staff, last 20 min (configurable), go before all waiting tickets without interrupting the current patient, in the order flagged. A waiting ticket can be upgraded |
| R6 | Only the transitions in section 7; anything else returns 409 |
| R7 | At most one ticket per day is APPELE or EN_CONSULTATION |
| R8 | Estimates are computed on every read (section 9) |
| R9 | JWT valid 8 hours, no refresh token; 15 min block after 5 failed logins |
| R10 | WebSocket sends only "queue changed"; token in the first message; 15 s polling if disconnected |
| R11 | The QR code is a link with a random token; only the owner or staff can open it after sign-in |
| R12 | CSV columns code, name, average_duration_min; bad rows are skipped and reported; re-import creates no duplicates; specialty averages never override BR1 |

## 7. Ticket transitions

| From | To | Who | Condition |
| --- | --- | --- | --- |
| EN_ATTENTE | APPELE | Secretary or doctor | Day open, no current patient, first in queue |
| APPELE | EN_CONSULTATION | Doctor | Patient has arrived |
| APPELE | ABSENT | Secretary or doctor | Patient did not show |
| EN_CONSULTATION | TERMINE | Doctor | Consultation finished |

TERMINE and ABSENT are final.

## 8. Permissions

| Action | Patient | Secretary | Doctor |
| --- | --- | --- | --- |
| Create, open, close a day | No | Yes | No |
| Take a ticket | Own | Walk-in | No |
| View tickets | Own | All | All |
| Add or upgrade an emergency | No | Yes | Yes |
| Call next, mark absent | No | Yes | Yes |
| Start, finish a consultation | No | No | Yes |

## 9. Queue estimation

- Order: emergencies first by the time flagged, then the others by ticket number.
- Start point: the later of now and the opening time (Africa/Algiers).
- Current patient: add the full duration if APPELE, or the unused duration (never below zero) if
  EN_CONSULTATION.
- Each waiting ticket: the start point plus all durations ahead of it.
- Closed days have no estimates.

## 10. Use cases and acceptance criteria

| Use case | Accepted when |
| --- | --- |
| Register and sign in | A patient gets a token; a duplicate email returns 409; a wrong password returns 401 |
| Manage a day | A secretary creates, opens and closes it; a second day on the same date returns 409 |
| Take a ticket | The patient receives a number, an estimate and a QR code; a second active ticket returns 409 |
| Call next | The first ticket in queue order becomes APPELE; a second call with a current patient returns 409 |
| Start and finish | Only the doctor can; illegal transitions return 409 |
| Mark absent | Only from APPELE; later estimates move earlier |
| Emergency | Appears first among waiting tickets; later estimates move by 20 min |
| Follow a ticket | A patient cannot read another patient's ticket (403) |
| Live dashboard | A change in one browser appears in another without reloading |
