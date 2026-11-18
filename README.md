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

## Run on Windows

Use 64-bit Node.js 22, pnpm (through Corepack), and a MySQL server. Create a
local database and user first; the application needs MySQL for both startup
and property management.

Open PowerShell in the repository folder:

```powershell
corepack enable
pnpm install --frozen-lockfile
$env:DATABASE_URL = "mysql://hgi_user:your-password@127.0.0.1:3306/hgi_properties"
pnpm --filter @workspace/db push
```

In the first PowerShell window, configure the database and admin key, then
start the API:

```powershell
$env:DATABASE_URL = "mysql://hgi_user:your-password@127.0.0.1:3306/hgi_properties"
$env:ADMIN_API_KEY = "replace-with-a-long-random-secret"
$env:PORT = "3001"
pnpm --filter @workspace/api-server dev
```

Open a second PowerShell window in the repository and start the website:

```powershell
$env:API_URL = "http://127.0.0.1:3001"
pnpm --filter @workspace/hgi-properties dev
```

Open the Vite URL printed in the terminal (normally
`http://localhost:5173/`); the dashboard is at `/admin`. The API listens on
port `3001` by default, and Vite proxies `/api` to it. Build all packages on
Windows with `pnpm run build`. Install dependencies separately on each
operating system; do not copy `node_modules` from Windows to Linux or vice
versa.

## cPanel deployment

This project needs a cPanel hosting plan with **Setup Node.js App** (Passenger)
and SSH/Terminal access. A static-only plan cannot run the admin API or connect
property management to MySQL. Keep the whole workspace together; the API serves
the production frontend from `artifacts/hgi-properties/dist/public`.

1. In cPanel **MySQL Database Wizard**, create a database and database user,
   assign the user all privileges, and note the full cPanel-prefixed names.
2. Upload the repository to a directory outside `public_html`, such as
   `~/hgi-properties`. Include the workspace files and `pnpm-lock.yaml`.
3. In cPanel **Setup Node.js App** or **Application Manager**, create an
   application using Node.js 22. Set the application root to the
   uploaded repository and the URL to your domain's root. Set the startup file
   to `app.js` (the repository-root Passenger entry point).
4. In the app's environment-variable settings, add:
   - `DATABASE_URL=mysql://CPANEL_DB_USER:DB_PASSWORD@localhost/CPANEL_DB_NAME`
   - `ADMIN_API_KEY` to a long, unique secret
   Passenger supplies the listening port. Do not hard-code a public port.
5. In cPanel Terminal, from the repository root, install/build and push the
   schema:

   ```sh
   set -e
   corepack enable
   pnpm install --frozen-lockfile
   read -srp "MySQL DATABASE_URL: " DATABASE_URL
   echo
   export DATABASE_URL
   pnpm --filter @workspace/db push
   unset DATABASE_URL
   BASE_PATH=/ PORT=3000 pnpm --filter @workspace/hgi-properties build
   pnpm --filter @workspace/api-server build
   ```

   When prompted, enter the full cPanel MySQL URL using your database
   credentials. URL-encode reserved characters in the password. If the schema
   push fails, stop and fix the database URL/permissions before building. If
   Corepack or pnpm is unavailable, ask the host to enable it for your Node.js
   application.
6. Restart the Node.js application in cPanel. If there is no restart button,
   run `mkdir -p tmp && touch tmp/restart.txt` from the application root.
7. Verify the deployment:
   - Open `https://your-domain/` and confirm the HGI home page loads.
   - Open `https://your-domain/admin` and confirm the admin login appears.
   - Open `https://your-domain/api/healthz`; it should return `{"status":"ok"}`.
   - Enter the `ADMIN_API_KEY` from the cPanel app environment, add a test
     property, confirm it appears, then edit and delete it.

Use HTTPS in production to protect the admin key in transit. Do not upload
database credentials or the admin key into the public frontend files.
