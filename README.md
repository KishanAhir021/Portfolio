# Kishankumar Gojiya — Portfolio

A personal portfolio for **Kishankumar Gojiya**, a Java Developer and IT Engineering student in Gandhinagar, Gujarat. The site presents his background, skills, services, education, and project work, with a private admin area for maintaining portfolio content.

The project is designed as a full-stack Next.js application. The frontend serves the public site and admin UI; server-side modules handle authentication, content storage, uploads, validation, and optional email notifications.

## Features

- **Portfolio pages:** Home, projects, project case studies, services, about, and contact.

- **Interactive home page:** Blueprint hero, animated project and service sections, process steps, education timeline, grouped skills, and FAQs.

- **Five visual designs:** Blueprint, Liquid, Orbit, Terrain, and Layers. Admins can preview designs and choose the public design.

- **Project browsing:** Category filters, animated cards, and a draggable, keyboard-operable Orbit presentation.

- **Theme controls:** Dark and light themes with configurable accent colours.

- **Private admin area:** Username/password setup and sign-in, content editing, project visibility and ordering, design controls, uploads, and contact message inbox. Production first-time setup requires a one-time environment token.

- **Contact flow:** Validated contact form with spam checks, local message storage, and optional Resend notifications.

- **SEO and accessibility:** Per-page metadata, canonical URLs, sitemap, robots rules, structured data, keyboard focus styles, and reduced-motion support.

- **Local development storage:** When no database URL is configured, the app stores local content in an ignored `.data/` folder.

## Technology stack

### Frontend

The frontend is the public portfolio and private admin interface.

- **Next.js 15 App Router** — page routing, server rendering, and API entry points.
- **React 19** — reusable and interactive interface components.
- **JavaScript** — application language.
- **Tailwind CSS 3 and CSS custom properties** — responsive styling, themes, and colour presets.
- **`@fontsource`** — self-hosted Plus Jakarta Sans, Instrument Serif, and JetBrains Mono fonts.

### Backend

The backend handles requests and server-only operations. It runs in the same Next.js application.

- **Next.js route handlers** — contact and admin API endpoints.
- **bcryptjs** — hashes the admin password before it is stored.
- **JOSE** — signs and verifies HttpOnly admin session cookies.
- **Zod** — validates submitted content and request data.

### Database, files, and email

- **Neon Postgres** — durable production storage for portfolio content, messages, and admin data.
- **Local `.data/` files** — development fallback when `DATABASE_URL` is not set.
- **Vercel Blob** — optional persistent storage for uploaded images in production.
- **Resend** — optional email notifications for contact form submissions.

### Motion and graphics

- **GSAP with ScrollTrigger** — scroll-linked section and element animations.
- **Lenis** — smooth wheel scrolling on supported desktop layouts.
- **CSS 3D and a hand-written WebGL shader** — Orbit, Layers, and Liquid visual treatments. The project does not use Three.js.

### Hosting

- **Vercel** — hosts the Next.js application and connects it to configured production services.

## Repository structure

The repository separates the Next.js frontend from server-side application modules. Next.js API route handlers live with the frontend and call backend modules for authentication, content, and persistence.

```text
portfolio/
├─ frontend/
│  ├─ app/                       # Public pages, admin pages, and API routes
│  ├─ components/                # Shared UI, project cards, and interactive scenes
│  ├─ public/                    # Portrait, résumé, logo, and technology marks
│  ├─ next.config.mjs
│  ├─ postcss.config.mjs
│  ├─ tailwind.config.js
│  └─ jsconfig.json              # Alias for backend modules
├─ backend/
│  └─ src/
│     ├─ auth.js                 # Password session logic
│     ├─ content.js              # Default portfolio content
│     └─ store.js                # Neon and local persistence
├─ .data/                        # Local runtime data; ignored by Git
├─ .env.example
├─ package.json                 # Root scripts target the frontend app
├─ package-lock.json
├─ README.md
└─ PROGRESS.md
```
## Requirements

- Node.js 22 or newer
- npm
- A Neon database for durable production data (recommended before deployment)

## Installation and local setup

Run these commands from the repository root:

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a local environment file:

   **PowerShell**

   ```powershell
   Copy-Item .env.example .env.local
   ```

   **macOS or Linux**

   ```bash
   cp .env.example .env.local
   ```

3. For local development, the environment values can remain blank. The app will use `.data/` for content, messages, and the admin password hash. Keep `.data/` out of Git.

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000). Open `/admin`, enter a username and a strong password, and create the local admin account. Local setup does not require the production setup token.

6. To create an optimized production build locally:

   ```bash
   npm run build
   npm run start
   ```

## Environment variables

`.env.example` contains variable names and no credentials. Set production values in the Vercel project settings, not in Git or this README.

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Neon Postgres connection string. Without it, local development uses `.data/`. |
| `SESSION_SECRET` | Private random signing key with at least 32 characters. |
| `ADMIN_SETUP_TOKEN` | One-time secret required to create the first admin account in production. Remove it from Vercel after setup. |
| `SITE_URL` | Public HTTPS origin used for canonical URLs and sitemap entries. |
| `BLOB_READ_WRITE_TOKEN` | Optional Vercel Blob token for durable production uploads. |
| `RESEND_API_KEY` | Optional Resend API key for contact email notifications. |
| `RESEND_FROM_EMAIL` | Verified sender address used by Resend. |

For production, configure Neon before relying on saved content or admin credentials. Local filesystem storage is not durable on Vercel. Configure Blob if uploaded images need to persist, and verify the sender domain in Resend before enabling email notifications.

## Deployment outline

1. Push the repository to GitHub and import it into Vercel.
2. Set the required environment variables in Vercel. Use Neon for durable content and admin storage. Set a private `ADMIN_SETUP_TOKEN` before the first deploy so a visitor cannot claim the initial admin account.
3. Deploy and set `SITE_URL` to the resulting HTTPS origin, then redeploy.
4. Open `/admin` on the deployed site and enter your username, password, and `ADMIN_SETUP_TOKEN`. After setup succeeds, remove `ADMIN_SETUP_TOKEN` from Vercel and redeploy.
5. Test an edit, an upload if Blob is configured, and a contact message. Add a custom domain later if desired.

The admin area is served from `/admin` on the same host. A separate `admin.[domain]` host is not configured.

## Portfolio content notes

- Education is listed as Bachelor of Engineering in Information Technology, Government Engineering College, Gandhinagar, 2023–2027, CGPA 7.0/10, based on the supplied résumé.
- Project cards use the available project descriptions and technologies. Direct repository links, live demos, and screenshots for Event Ticket Platform and GlobeNews should be added when available; no client results or performance numbers are invented.
- The portrait, logo, résumé, and technology marks are local assets. Replace or update them through the project assets or admin upload flow as needed.

## Progress and known follow-ups

See [`PROGRESS.md`](./PROGRESS.md) for the ongoing checklist. The full screenshot matrix, signed-in admin browser pass, domain configuration, and production provider verification remain deployment follow-ups.


Deployed on Vercel.

