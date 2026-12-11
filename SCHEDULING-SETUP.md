# Scheduling setup — activating the /schedule page

The portfolio's `/schedule` page talks to two endpoints on the Express API
(`~/Personal/API`):

- `GET /api/schedule/availability` — Google Calendar free/busy blocks
- `POST /api/schedule/book` — creates the event and emails the invite

Until the credentials below exist in the API's `.env`, both endpoints return
**503** and the page shows a graceful "isn't switched on yet" message. No fake
availability is ever shown.

## One-time credential steps (Matt)

1. **Google Cloud project** — go to <https://console.cloud.google.com>, create
   (or pick) a project, then **APIs & Services → Library → Google Calendar API
   → Enable**.
2. **OAuth consent screen** — APIs & Services → OAuth consent screen. User
   type **External**, app name anything (e.g. "Portfolio Scheduling"), your
   email for support/developer contact. Add yourself as a **test user**. You do
   not need Google verification for personal use with test users, but note:
   refresh tokens issued while the app is in "Testing" status expire after
   7 days. To avoid re-doing this weekly, click **Publish app** (still no
   verification needed for your own account at this scope level; Google may
   show an "unverified app" warning during consent — proceed via
   Advanced → Go to app).
3. **OAuth client** — APIs & Services → Credentials → Create credentials →
   OAuth client ID → **Web application**. Add authorized redirect URI:
   `https://developers.google.com/oauthplayground`
   Copy the **Client ID** and **Client secret**.
4. **Refresh token** — open <https://developers.google.com/oauthplayground>,
   click the gear icon, check **Use your own OAuth credentials**, paste the
   Client ID/secret. In the scope box enter:
   `https://www.googleapis.com/auth/calendar.events https://www.googleapis.com/auth/calendar.readonly`
   Authorize with your Google account, then **Exchange authorization code for
   tokens** and copy the **refresh token**.
5. **API `.env`** — in `~/Personal/API/.env` add (see `.env.example`):

   ```
   GOOGLE_CLIENT_ID=...
   GOOGLE_CLIENT_SECRET=...
   GOOGLE_REFRESH_TOKEN=...
   GOOGLE_CALENDAR_ID=primary
   ```

   `GOOGLE_CALENDAR_ID` can stay `primary`, or use a dedicated calendar's ID
   (Calendar settings → Integrate calendar) if you want bookings kept separate.
   A dedicated calendar is worth considering: availability then reflects only
   that calendar, so add your real commitments to it or share busy time into it.
6. **Restart the API** (PM2) so it picks up the new env vars and routes:
   `pm2 restart <api-app-name>` (check `pm2 list` for the name).
7. **Verify** — `curl "https://<api-host>/api/schedule/availability?from=2026-12-12T00:00:00Z&to=2026-12-19T00:00:00Z"`
   should return JSON with a `busy` array instead of 503. Then load
   <https://vue-alpha-gray.vercel.app/schedule> and book a test slot with your
   own email; the invite should arrive and the event appear on your calendar.

## Notes

- Bookings are 60 minutes, offered 9:00–16:00 America/Toronto starts, next
  7 days. Change `DAY_START_HOUR`/`DAY_END_HOUR` in `src/views/Schedule.vue`
  (Vue repo) and `MEETING_MINUTES` in `src/routes/schedule.ts` (API repo).
- The availability endpoint only ever exposes busy intervals — no event
  titles, attendees, or details.
- Booking re-checks free/busy at submit time, so double-booking returns 409.
- Secrets live only in the API `.env` (gitignored). Never commit them.
