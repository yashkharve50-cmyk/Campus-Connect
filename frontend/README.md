# CampusConnect frontend

Responsive React + Vite frontend for the existing CampusConnect API.

## Local development

1. Install Node.js 18 or newer.
2. From this directory, run `npm install`.
3. Copy `.env.example` to `.env.local` and set `VITE_API_BASE_URL` if the backend is not at `http://127.0.0.1:8000`.
4. Run `npm run dev` and open the local URL printed by Vite.

For a deployed frontend, set `VITE_API_BASE_URL` in the frontend host’s build environment to the deployed backend URL, then rebuild. Vite embeds `VITE_` variables into the client bundle, so this value must be a public API URL and must not contain secrets.

## Pages

- `/` — Explore and search events, with category filters.
- `/events/:eventId` — Event details and registration.
- `/confirmation` — Registration success and current registrations.
- `/my-registrations` — Current registrations.

The UI displays optional event dates and locations only when the API response includes those fields.
