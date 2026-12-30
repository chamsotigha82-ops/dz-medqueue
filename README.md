# DZ-MedQueue

Intelligent waiting queue for a medical office: a patient takes a ticket remotely and follows the
estimated time of their turn.

[![CI](https://github.com/chamsotigha82-ops/dz-medqueue/actions/workflows/ci.yml/badge.svg)](https://github.com/chamsotigha82-ops/dz-medqueue/actions/workflows/ci.yml)

## About

- Software engineering project (Projet 2), ESTIN.
- Individual project by **Chamso**; solo work is approved by the professor.
- Developed with AI assistance (Claude). Commits record their actual author.

## Status

Stage 1 (design and scaffolding). The queue features are not implemented yet and the application is
not deployed.

## Documentation

- [Requirements](docs/REQUIREMENTS.md)
- [UML diagrams](docs/UML.md)
- [Architecture decisions](docs/ADR.md)
- [Requirement tracking](docs/TRACEABILITY.md)

## Run locally

Requires Python 3.13 and Node.js 22.

Backend (PowerShell):

```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements-dev.txt
copy .env.example .env
uvicorn app.main:app --reload
```

Frontend (second terminal):

```powershell
cd frontend
npm install
copy .env.example .env
npm run dev
```

The API runs on http://localhost:8000 (documentation at `/docs`), the web app on
http://localhost:5173.
