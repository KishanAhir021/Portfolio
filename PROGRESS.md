# Portfolio build checklist

Update this file as work continues: check completed items, add a short note only when a task needs context, and keep open work unchecked.

## Foundation and content

- [x] Create Next.js 15 App Router project with React 19, JavaScript, Tailwind CSS 3, and self-hosted fonts.
- [x] Add local `.data` persistence and Neon key/value storage.
- [x] Add supplied portrait, SVG logo, and résumé PDF to `public/`.
- [x] Seed profile, services, projects, process steps, education, skills, and FAQs.
- [x] Keep unavailable project details blank and add TODO comments for missing direct repo links, live links, and screenshots.

## Public site

- [x] Build home, projects, project case study, services, about, contact, and 404 pages.
- [x] Add responsive layout, dark/light theme switch, project filtering, CSS tilt, pointer spotlight, and reduced-motion handling.
- [x] Add CSS visual treatments and authenticated previews for Blueprint, Liquid, Orbit, Terrain, and Layers.
- [x] Add contact form, local message inbox storage, optional Resend email notification, and spam checks.
- [x] Add robots.txt, sitemap, per-page metadata, canonical links, Open Graph metadata, and structured data.
- [x] Implement pinned project stacking on desktop, with regular cards on phones and for reduced motion.
- [x] Implement horizontal pinned services and the animated process line/steps on desktop; preserve normal flow on phones.
- [x] Keep project case-study cards polished and animated when direct repository, live, or screenshot assets are unavailable; omit empty external links.
- [x] Use local full-colour SVG brand marks in the skills grid, including Claude, ChatGPT, Gemini, and Antigravity.
- [x] Implement the WebGL liquid-metal scene with a CSS fallback, draggable and keyboard-controlled Orbit projects, animated Terrain wireframe, and separated 3D Layers scene. Checked all four private previews in the local browser; phone and reduced-motion pass remain open.

## Admin

- [x] Add first-run setup, username/password sign-in, signed HttpOnly sessions, password change, and logout routes. Production setup requires a one-time `ADMIN_SETUP_TOKEN`.
- [x] Add profile, services, process, experience, education, skills, FAQ, and SEO editing.
- [x] Add project visibility and ordering controls, theme/accent controls, design previews, message inbox, and image upload route.
- [x] Protect admin content and upload APIs with signed-session checks. The `/admin` shell is public and presents the setup or sign-in form; protected data stays behind the session.
- [ ] Complete a signed-in browser pass for setup, login, edits, logout, uploads, and message management.
- [ ] Configure a separate `admin.[domain]` host if desired. Current admin route is `/admin` on the main host.

## Security and deployment

- [x] Add `.env.example` with variable names only and keep `.env*` ignored.
- [x] Add password hashing, signed sessions, server-side validation, upload type/size checks, rate checks, security headers, and a production first-admin setup token.
- [x] Upgrade Next.js to patched 15.5.31; use patched PostCSS and Sharp overrides.
- [x] Run `npm audit --audit-level=moderate`: 0 vulnerabilities.
- [x] Run `npm run build` successfully after final source changes.
- [x] Re-run the production build after adding scroll and design scenes; build completed successfully after confirming no local dev server was listening.
- [x] Document local setup and production service variables in README.
- [ ] Choose the domain and set `SITE_URL` in Vercel.
- [ ] Configure Node.js 22 or newer and set a random `SESSION_SECRET` of at least 32 characters in Vercel.
- [ ] Create a Neon database and set `DATABASE_URL` for durable production content.
- [ ] Set `BLOB_READ_WRITE_TOKEN` for durable Vercel uploads, if needed.
- [ ] Set `RESEND_API_KEY` and `RESEND_FROM_EMAIL` for contact notifications, if needed.
- [ ] Deploy and create the first admin password at `/admin`.
- [ ] Verify the deployed database, uploads, contact notifications, DNS, and TLS.

## Verification

- [x] Smoke-check `/`, `/projects`, a project case study, `/services`, `/about`, `/contact`, `/admin`, `/robots.txt`, `/sitemap.xml`, and the designed 404 in a production browser.
- [x] Verify the project category filter.
- [x] Check for horizontal overflow at 390, 820, 1366×640, 1440×900, and 1840×900.
- [x] Inspect dark and light screenshots on phone and desktop widths.
- [x] Check browser console: no warnings or errors.
- [x] Visually inspect the new Liquid, Orbit, Terrain, and Layers previews in a local browser at the available desktop viewport.
- [ ] Run a full dark/light screenshot matrix at every requested viewport.
- [ ] Re-run the requested viewport matrix against the latest design-scene changes (390, 820, 1366×640, 1440×900, and 1840×900); those widths have not been rechecked after this change.
- [ ] Measure load time and CLS on a mid-range phone against the 2.5 s and 0.1 targets.
- [ ] Verify Neon, Blob, and Resend with production credentials.

## Content to confirm or supply

- [x] Confirm education against the supplied résumé: Bachelor of Engineering in Information Technology, Government Engineering College, Gandhinagar, 2023–2027, CGPA 7.0/10. The GitHub README and résumé agree; the résumé supplies the full degree name and start year.
- [ ] Supply direct Event Ticket Platform and GlobeNews repository URLs, live demos, and screenshots if available.
- [ ] Supply the final domain when chosen.

## Local commits

- [x] `f269995` — Build personal portfolio and admin foundation
- [x] `a0b7a2d` — Add editable content, design previews, and SEO
- [x] `00d8f9f` — Harden dependencies and record deploy checks
- [x] `1533285` — Add scroll-driven home interactions
- [x] `e5c74ba` — Align education and missing project links
- [x] `475fe39` — Add interactive portfolio design scenes and record remaining checks.

## Current verification notes

- `npm run build` passed after the latest design-scene edits.
- The `npm run lint` script currently starts Next.js's interactive ESLint setup because no ESLint configuration exists; it was cancelled without changing project files.
- `/admin` first-run setup renders. A signed-in pass still needs Kishan to choose the first admin password; no password was created during this check.

- Latest admin security build passed. A live route response check was blocked because port 3000 was occupied by the existing local server and unreachable from this shell.

