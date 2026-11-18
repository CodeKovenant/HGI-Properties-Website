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
API server.

## cPanel deployment

This project needs a cPanel hosting plan with **Setup Node.js App** (Passenger)
and SSH/Terminal access. A static-only plan cannot run the admin API or connect
property management to MySQL. Keep the whole workspace together; the API serves
the production frontend from `artifacts/hgi-properties/dist/public`.

1. In cPanel **MySQL Database Wizard**, create a database and database user,
   assign the user all privileges, and note the full cPanel-prefixed names.
2. Upload the repository to a directory outside `public_html`, such as
   `~/hgi-properties`. Include the workspace files and `pnpm-lock.yaml`.
3. In cPanel **Setup Node.js App**, create an application using Node.js 22 or
   newer. Set the application root to the uploaded repository and the URL to
   your domain's root. Set the startup file to
   `artifacts/api-server/dist/index.mjs`.
4. In the app's environment-variable settings, add:
   - `DATABASE_URL=mysql://CPANEL_DB_USER:DB_PASSWORD@localhost/CPANEL_DB_NAME`
   - `ADMIN_API_KEY` to a long, unique secret
   Passenger supplies the listening port. Do not hard-code a public port.
5. In cPanel Terminal, from the repository root, install/build and push the
   schema:

   ```sh
   corepack enable
   pnpm install --frozen-lockfile
   DATABASE_URL='mysql://CPANEL_DB_USER:DB_PASSWORD@localhost/CPANEL_DB_NAME' pnpm --filter @workspace/db push
   BASE_PATH=/ PORT=3000 pnpm --filter @workspace/hgi-properties build
   pnpm --filter @workspace/api-server build
   ```

   Replace the example database credentials with the values from cPanel. If
   the password contains URL-reserved characters, URL-encode it in
   `DATABASE_URL`. If Corepack or pnpm is unavailable, ask the host to enable
   it for your Node.js application.
6. Restart the Node.js application in cPanel and open `https://your-domain/`.
   The property manager will be at `https://your-domain/admin`.

Use HTTPS in production to protect the admin key in transit. Do not upload
database credentials or the admin key into the public frontend files.
