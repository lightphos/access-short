# Access Short

Username/password sign-in and sign-up UI built with
[`@reuelworks/short`](https://www.npmjs.com/package/@reuelworks/short), backed by
its own Terse REST API with SQLite persistence under `server/src/app`.

## Backend (Terse)

The backend source lives in this repository (`server/src/app`) and uses the
Terse compiler/stdlib from the sibling `../terse` checkout (override with
`TERSE=/path/to/terse` if needed).

```bash
bun run api:build   # builds server/out/access-api
bun run api:start   # starts the API on port 8777 with server/access.db
```

Or run the steps directly:

```bash
mkdir -p server/out
TERSE_LIB=../terse/lib python3 ../terse/compiler/tersec.py build \
  server/src/app/svr/app.te -o server/out/access-api --feature sqlite
ACCESS_DB=server/access.db ACCESS_PORT=8777 ./server/out/access-api
```

Environment variables:

- `ACCESS_PORT` — listen port (default `8777`)
- `ACCESS_DB` — SQLite database file (default `access.db`)

Endpoints (CORS enabled for the local frontend):

- `POST /api/signup` (alias `/signup`) — `{ "username", "password" }`
- `POST /api/signin` (alias `/signin`) — `{ "username", "password" }`
- `GET /api/health`

Both auth endpoints return JSON shaped like:

```json
{
  "ok": true,
  "message": "Account created",
  "user": { "id": 1, "username": "alice" }
}
```

Errors return `{ "ok": false, "message": "..." }` with the matching HTTP status.
Users are stored in SQLite with a per-user salt and a
`PBKDF2-HMAC-SHA256` password hash (`pbkdf2-sha256$<iterations>$<hex>`, not
plaintext) implemented by the sibling pure-Terse `crypto` package in
`../terse/lib/crypto/crypto.te`. Salts come from SQLite `randomblob(16)` with a
`crypto.makeSalt` fallback; password hashing and verification use
`crypto.hashPassword` and `crypto.verifyPassword`.

## Frontend (Short.js)

```bash
bun install
bun run dev
# open http://localhost:3001/access.html
```

Build static output:

```bash
bun run build   # outputs to ./dist
```

The templates showcase Short.js built-in tags (`@reuelworks/short`
`1.0.0-beta.7`):

- `app/access.st` — `<usr>`, `<pwd>`, `<btn>`, `<alert>`, `<lnk>`, `<cmp>`, and
  `<tgl>` for switching between the sign-in and sign-up panels.
- `app/home.st` — `<cmp>`, `<alert>`, and `<btn>` for the signed-in view.

The API base URL is set by the `access-api-base` meta tag in
`app/access.st`. The dev and build scripts copy the Short.js runtime module to
the output directory so the page scripts can import `api`, `elem`, and `listen`
from `./short.js`.

After a successful sign-in, the user is stored in `localStorage` and the app
navigates to `home.html`, which displays the signed-in username and user ID.
Visiting `home.html` without a signed-in user redirects back to `access.html`,
and signing out clears the stored user and returns to the sign-in page.
