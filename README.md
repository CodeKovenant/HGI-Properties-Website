# HGI Properties

## Admin dashboard and MySQL

The property manager is available at `/admin`. It uses the API server's
`/api/admin/properties` endpoints and requires a server-side admin key.

Configure these environment variables for the API server:

- `DATABASE_URL` — a MySQL connection URL, for example
  `mysql://hgi_user:your-password@localhost:3306/hgi_properties`
- `ADMIN_API_KEY` — a long, unique secret used to authorize admin requests
- `PORT` — the API server port
- `API_URL` — optional Vite proxy target for local development (defaults to
  `http://127.0.0.1:3001`)

Create/update the MySQL schema after configuring `DATABASE_URL`:

```sh
pnpm --filter @workspace/db push
```

Run the API server on port `3001` with `pnpm --filter @workspace/api-server dev`
and the React app with `pnpm --filter @workspace/hgi-properties dev` (set
`PORT` and `BASE_PATH=/` for Vite). The Vite dev server forwards `/api` to the
API server. In production, serve the React application from the same origin or
configure the deployment proxy to forward `/api` to the API server. Use HTTPS
in production to protect the admin key in transit.
