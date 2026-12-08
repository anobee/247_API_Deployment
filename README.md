<img width="1920" height="1200" alt="Screenshot (15)" src="https://github.com/user-attachments/assets/851cbbfb-13e9-4811-924b-531707ef95b7" />
# Komik REST API

Express API for managing comics, with JWT authentication for create, update, and delete operations.

## Run locally

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env` and set the database and JWT values.
3. Start the server with `npm start`.

The local server listens on port `3000` by default.

## Deploy to Vercel

Set the database connection in Vercel Project Settings > Environment Variables. Use either `DATABASE_URL` (recommended), `POSTGRES_URL`, or the existing `POSTGRESS_URL` spelling; alternatively set `DB_USER`, `DB_PASS`, `DB_DATABASE`, `DB_HOST`, and `DB_PORT`. Set `JWT_SECRET` and optionally `JWT_EXPIRES_IN` as well. Redeploy after setting the variables.

## Postman

Use `https://247apideployment.vercel.app` as the base URL after the latest code has been deployed. The API accepts both `/komik` and `/api/komik`; the examples below use `/api`.

| Method | URL | Auth |
| --- | --- | --- |
| GET | `/api/komik` | None |
| GET | `/api/komik/:id` | None |
| POST | `/api/komik` | Bearer token |
| PUT | `/api/komik/:id` | Bearer token |
| DELETE | `/api/komik/:id` | Bearer token |
| POST | `/api/register` | None |
| POST | `/api/login` | None |

For register, send **Body > raw > JSON**:

```json
{
  "email": "user@example.com",
  "password": "your-password"
}
```

Login uses the same body and returns a JWT token. For POST, send JSON such as:

```json
{
  "title": "Judul Komik",
  "description": "Deskripsi komik",
  "author": "Nama Pengarang"
}
```

For POST, PUT, and DELETE, set **Authorization > Bearer Token** to the token returned by login. PUT uses the same JSON fields; all fields are optional when updating.

The current Vercel deployment must be redeployed with this configuration before the routes are available. GET/POST/PUT/DELETE also require a reachable PostgreSQL database configured in Vercel.
