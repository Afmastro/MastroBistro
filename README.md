# MastroBistro — Backend/Frontend Local Setup and Testing

This repository contains a FastAPI backend and a React+Vite frontend. Summary of recent changes:

- Added secure authentication with hashed passwords (bcrypt via passlib) and JWT tokens.
- Protected endpoints with token authentication and admin checks.
- Added Pydantic schemas for request/response models.

Quick start (Windows PowerShell):

1) Backend

```powershell
# optional: create venv
python -m venv .venv
.venv\Scripts\Activate.ps1

# install deps
pip install -r requirements.txt

# set SECRET_KEY for JWT (change to a long random value)
$env:SECRET_KEY = "mi-secreto-de-desarrollo"

# run backend
uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000
```

2) Frontend

```powershell
cd frontend\react-app
npm install
npm run dev
# open http://localhost:5173/
```

API Examples (curl)

- Register user:

```bash
curl -X POST http://localhost:8000/users/create \
  -H "Content-Type: application/json" \
  -d '{"id":1,"nombre":"Admin","email":"admin@example.com","password":"secret","rol":"admin"}'
```

- Login (OAuth2 form):

```bash
curl -X POST http://localhost:8000/auth/login \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=admin@example.com&password=secret"
```

- Create product (requires admin token):

```bash
curl -X POST http://localhost:8000/productos/create \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Pizza","precio":12.5,"descripcion":"Muzza","categoria":"Comida"}'
```

Notes & next steps

- Limit CORS in production by editing `backend/main.py`.
- Add Alembic for DB migrations.
- Add unit/integration tests and CI checks (lint/format).
- Review logging and error handling for production readiness.

If you want, I can now:
- Protect additional endpoints with role checks.
- Add more Pydantic schemas and standardize responses across routers.
- Walk you through a guided browser test while you interact with the UI.
