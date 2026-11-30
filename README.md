# Sehat Saathi

The patient app and the doctor/admin/chemist portal are now separate React modules. Both run through one Vite project and use the same environment configuration and Supabase service.

## Requirements and quick start

Use Node.js **22.13 or newer** and npm.

```bash
npm ci
npm run dev
```

Open the HTTPS address printed by Vite (normally `https://localhost:3000/`). The development server uses a self-signed certificate; your browser may ask you to accept it for local development.

- Patient portal: `/`
- Doctor, admin and chemist portal: `/doctor/`
- Open the provider portal directly: `npm run dev:doctor`

Keep your existing working `.env` when applying this update. This ZIP includes `.env.example` rather than your private credentials. For a fresh setup, copy `.env.example` to `.env` and fill in your values. Restart Vite after changing environment variables.

## Signup without OTP

Patient signup includes a required Email Address field with browser email-format validation. It validates the required fields, checks for an existing Aadhaar number, and registers the patient immediately. The entered email is trimmed and saved as `patients.email`; it is contact information only and is not verified. The success screen displays the generated unique health ID and a login button. The previous simulated OTP screen and hardcoded demo code are removed. Registration now calls `supabase.auth.signInAnonymously()` and inserts the patient using the returned Auth user ID. It does not generate fake email addresses, use Aadhaar as a password, or call email signup.

To apply this fix to your working project, replace `src/patient/App.jsx`, `src/patient/components/SignUpScreen.jsx`, and `src/patient/data/translations.js`. Keep your working `.env` and the rest of your local configuration.

In your Supabase project, open **Authentication → Sign In / Providers**, find **Allow anonymous sign-ins** (Anonymous Sign-Ins), enable it, and save. Then restart `npm run dev`. Changing email confirmation settings alone does not apply this fix.

Anonymous Auth does not send emails, so registration does not use the email-send quota. Supabase can still enforce separate rate limits for anonymous sign-ins. A patient record is inserted only after Auth returns a user ID. This retains compatibility with a `patients.id` foreign key to `auth.users.id`; no foreign key needs to be dropped.

This flow requires a `patients.email` column (as used by the original project), and any Auth user creation trigger must permit anonymous users. Email is saved in the patient profile, not linked to Supabase Auth. The update does not alter your database automatically.

Anonymous Auth sessions cannot be recovered by signing in with an email/password on another device. The app's existing Health-ID lookup is retained, but it does not authenticate ownership of that Auth account. This change does not implement secure cross-device account recovery or patient access policies.

## Project organization

| Location | Contents |
| --- | --- |
| `src/patient/main.jsx`, `src/patient/App.jsx` | Patient entry point, navigation and app state |
| `src/patient/components/` | Authentication, appointments, health records, maps, video calls and symptom checker screens |
| `src/patient/data/` | Translations, specialists, symptom tree and speech language codes |
| `src/patient/styles.js`, `src/patient/global.css` | Patient styles |
| `src/portal/main.jsx`, `src/portal/App.jsx` | Provider entry point and session/navigation state |
| `src/portal/components/` | Doctor dashboard, admin dashboard, chemist portal, forms and modals |
| `src/portal/styles.css` | Provider styles |
| `src/shared/components/` | Reusable icons |
| `src/shared/config/env.js` | Browser configuration read from Vite environment variables |
| `src/shared/services/` | Shared Supabase client and browser AI request helper |
| `src/shared/utils/` | Script/CSS loading and distance calculation |
| `server/` | Private Gemini endpoint and production static server |
| `tests/server.test.js` | Endpoint behavior and protection of private files |
| `doctor/index.html` | Provider HTML entry point; JSX is compiled by Vite |

The original screens, translations, styling, database queries and workflows have been retained. Browser-loaded libraries such as Supabase, Leaflet, QR code generation, Jitsi and the provider portal's Tailwind styling still require network access. Your existing Supabase tables, storage buckets, policies and data are required; the original archive did not include a database migration or export.

## Environment variables

| Variable | Used by | Purpose |
| --- | --- | --- |
| `VITE_SUPABASE_URL` | Both browser portals | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Both browser portals | Supabase anonymous/publishable key |
| `VITE_JITSI_DOMAIN` | Both browser portals | Video meeting host |
| `VITE_OVERPASS_API_URL` | Patient portal | Nearby clinic search endpoint |
| `VITE_MAP_TILE_URL` | Patient portal | Map tile URL template |
| `GEMINI_API_KEY` | Node server only | Private Gemini credential |
| `GEMINI_API_URL` | Node server only | Gemini generateContent endpoint, without a key query parameter |
| `PORT` | Vite and production server | Listening port; defaults to 3000 |

`.env` and `.env.local` are ignored by Git. `.env.example` contains placeholders and can be committed. Keep your `.env` private when sharing the project.

**Vite variables prefixed with `VITE_` are embedded in browser JavaScript.** Use only a Supabase anon/publishable key there, never a service-role key. Supabase access still depends on your database authorization and row-level security policies.

The symptom checker now sends `{ "symptom": "..." }` to `/api/recommend-specialist`. The Node endpoint builds the existing specialist prompt and calls the configured Gemini URL with the key in a request header. `GEMINI_API_KEY` never enters the browser bundle. The endpoint works in Vite development, Vite preview and the production server.

The Gemini model URL from the original project has been preserved. If your provider no longer supports that model, change `GEMINI_API_URL` to the generateContent endpoint for a model available to your account. No live paid API or database writes were performed during validation.

Because the original source exposed the Gemini key, rotate it in your provider account and update `.env` before further sharing or deployment. This refactor does not add new authentication to the AI endpoint; add authentication and usage controls before making the app publicly accessible.

## Production and validation

```bash
npm test
npm run build
npm start
```

`npm start` serves both built portals and the private AI endpoint over HTTP on `PORT`. Use an HTTPS reverse proxy when hosting it. Only the `dist/` directory is served; source files and `.env` cannot be downloaded through this server. Keep `server/`, `src/patient/data/doctorList.js`, `package.json`, `node_modules/` and your private `.env` alongside `dist/` on the Node host.

For a local preview of a build:

```bash
npm run build
npm run preview
```

The old `node doctor/server.js` command delegates to the production server and requires a build first. The provider portal is at `/doctor/` on the shared port, rather than a separate server on port 8081.

The ZIP excludes `node_modules/`, generated certificates and build output. Install dependencies using the included lockfile.
