# Node File API

A secure, sandboxed file & folder CRUD HTTP API built with Express. Ready to deploy (Docker).

## Quick Start

```bash
cp .env.example .env  # edit as needed
npm ci
npm start
# or
docker compose up --build
```

- **Base directory**: All operations are restricted to `STORAGE_DIR` (default `./storage`).
- **Auth**: Optional shared API key via `Authorization: Bearer <API_KEY>`.
- **Upload**: `multipart/form-data` supported.

## Endpoints (prefix: `/api`)

### Folders
- `POST   /folders`                → create a folder (`{ path }`)
- `GET    /folders`                → list entries in a folder (`?path=`)
- `DELETE /folders`                → delete an empty folder (`{ path }`)

### Files
- `POST   /files`                  → create text/binary file (`{ path, content? }` or upload)
- `GET    /files`                  → read file (`?path=`) (text streamed or binary download with `?download=true`)
- `PUT    /files`                  → update/overwrite file (`{ path, content }`)
- `PATCH  /files/rename`           → rename (`{ from, to }`)
- `PATCH  /files/move`             → move (`{ from, to }`)
- `DELETE /files`                  → delete (`{ path }`)
- `GET    /meta`                   → stat (`?path=`)

### Uploads
- `POST   /upload`                 → multipart upload to `dest` folder (`field: file`, `?dest=/relative/path`)

> All `path`, `from`, `to`, and `dest` values must be **relative** to `STORAGE_DIR`.

## Security
- Path traversal is prevented by canonical path checks.
- Rate limiting via `express-rate-limit`.
- Basic headers hardening via `helmet`.
- Optional Bearer API key.

