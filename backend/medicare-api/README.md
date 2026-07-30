# MediCare API

Runnable Express API implementing the core workflows for a Healthcare Management System: registration/login, RBAC, appointments, EMR, prescriptions, lab reports, invoicing, notifications, and audit logs.

## Run locally

```powershell
cd backend/medicare-api
Copy-Item .env.example .env
npm install
npm start
```

The health endpoint is `GET http://localhost:8080/health`.

## Roles and main routes

| Role | Capabilities |
| --- | --- |
| Patient | Register/login, book appointments, see own records, prescriptions, reports, invoices, and notifications |
| Doctor | Login after administrator provisioning; see doctor dashboard/catalog, manage own appointments, create EMRs, prescriptions, and lab reports |
| Admin | Dashboard, invoices, and immutable audit-log access |

Doctor login endpoints: `GET /api/doctor/dashboard` returns the doctor's appointments, available medicines, lab tests, and prescriptions; `GET /api/doctor/catalog` returns the medicines and lab-test names alone.

Send an `Authorization: Bearer <token>` header to all `/api/*` routes other than registration/login. Create admin users through a trusted provisioning process; public admin registration is intentionally disabled.

For local development, set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env`; the API provisions that one administrator at startup. Log in with these credentials, then use **User management** to create doctor and additional administrator accounts. Public registration is restricted to patients. Never use the example password outside local development.

## Production notes

The starter persists data to `data/medicare.json` (configure `DATA_DIR`). When running Docker, mount a named volume at `/app/data` so users and clinical data survive container replacement. For production, replace `src/store.js` with PostgreSQL/MongoDB and add encryption, backups, consent policies, and compliant email/SMS providers. Change `JWT_SECRET` to a secure secret in deployment.
