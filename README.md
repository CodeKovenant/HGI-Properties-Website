# HGI Properties

## Admin dashboard and MySQL

The property manager is available at `/admin`. It uses the API server's
`/api/admin/properties` endpoints and requires server-side admin credentials.

Configure these environment variables for the API server:

- `DATABASE_URL` — a MySQL connection URL, for example
  `mysql://hgi_user:your-password@localhost:3306/hgi_properties`
- `ADMIN_USERNAME` — the username used to sign in to the admin dashboard
- `ADMIN_PASSWORD` — a long, unique password used to authorize admin requests
- `PORT` — the API server port
- `API_URL` — optional Vite proxy target for local development (defaults to
  `http://127.0.0.1:3001`)

Create/update the MySQL schema after configuring `DATABASE_URL`:

```sh
npm run push --workspace @workspace/db
```

Run the API server on port `3001` with
`npm run dev --workspace @workspace/api-server` and the React app with
`npm run dev --workspace @workspace/hgi-properties`. The Vite dev server
forwards `/api` to the API server.

## Run on Windows

Use 64-bit Node.js 22, npm, and a MySQL server. Create a local database and
user first; the application needs MySQL for both startup and property
management.

Open PowerShell in the repository folder:

```powershell
npm ci
$env:DATABASE_URL = "mysql://hgi_user:your-password@127.0.0.1:3306/hgi_properties"
npm run push --workspace @workspace/db
```

In the first PowerShell window, configure the database and admin credentials,
then start the API:

```powershell
$env:DATABASE_URL = "mysql://hgi_user:your-password@127.0.0.1:3306/hgi_properties"
$env:ADMIN_USERNAME = "hgi-admin"
$env:ADMIN_PASSWORD = "replace-with-a-long-random-password"
$env:PORT = "3001"
npm run dev --workspace @workspace/api-server
```

Open a second PowerShell window in the repository and start the website:

```powershell
$env:API_URL = "http://127.0.0.1:3001"
npm run dev --workspace @workspace/hgi-properties
```

Open the Vite URL printed in the terminal (normally
`http://localhost:5173/`); the dashboard is at `/admin`. The API listens on
port `3001` by default, and Vite proxies `/api` to it. Build all packages on
Windows with `npm run build`. Install dependencies separately on each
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
   `~/hgi-properties`. Include the workspace files and `package-lock.json`.
3. In cPanel **Setup Node.js App** or **Application Manager**, create an
   application using Node.js 22. Set the application root to the
   uploaded repository and the URL to your domain's root. Set the startup file
   to `app.js` (the repository-root Passenger entry point).
4. In the app's environment-variable settings, add:
   - `DATABASE_URL=mysql://CPANEL_DB_USER:DB_PASSWORD@localhost/CPANEL_DB_NAME`
   - `ADMIN_USERNAME` to the chosen admin username
   - `ADMIN_PASSWORD` to a long, unique secret
   Passenger supplies the listening port. Do not hard-code a public port.
5. In cPanel Terminal, from the repository root, install/build and push the
   schema:

   ```sh
   set -e
   npm ci
   read -srp "MySQL DATABASE_URL: " DATABASE_URL
   echo
   export DATABASE_URL
   npm run push --workspace @workspace/db
   unset DATABASE_URL
   npm run build:cpanel
   ```

   The build sets `BASE_PATH=/` for the domain-root frontend and `PORT=3000`
   for build-time configuration. Passenger still supplies the runtime port.
   When prompted, enter the full cPanel MySQL URL using your database
   credentials. URL-encode reserved characters in the password. If the schema
   push fails, stop and fix the database URL/permissions before building.
6. Restart the Node.js application in cPanel. If there is no restart button,
   run `mkdir -p tmp && touch tmp/restart.txt` from the application root.
7. Verify the deployment:
   - Open `https://your-domain/` and confirm the HGI home page loads.
   - Open `https://your-domain/admin` and confirm the admin login appears.
   - Open `https://your-domain/api/healthz`; it should return `{"status":"ok"}`.
   - Enter the admin username and password from the cPanel app environment, add
     a test property, confirm it appears, then edit and delete it.

Use HTTPS in production to protect the admin credentials in transit. Do not
upload database credentials or the admin password into the public frontend files.
