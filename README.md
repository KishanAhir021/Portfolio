# Kishankumar Gojiya portfolio

Personal portfolio and private admin app built with Next.js 15 App Router, React 19, JavaScript, and Tailwind CSS 3.

## Run locally

1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`. Keep the values blank for local JSON storage, or add service credentials as described below.
4. Run `npm run dev` and open `http://localhost:3000`.
5. Open `/admin` and create the first admin password. Use a password of at least 12 characters.

Without `DATABASE_URL`, site content, messages, the admin password hash, and a generated local session key live in the ignored `.data` folder. Back up that folder if you use the local store.

## Production services

- **Neon:** set `DATABASE_URL`. The app creates its `portfolio_store` key/value table on first use and stores the content and admin hash there.
- **Vercel Blob:** set `BLOB_READ_WRITE_TOKEN` to keep uploaded images on Vercel Blob. Local uploads go to `public/uploads` and are not durable on Vercel.
- **Resend:** set `RESEND_API_KEY` and `RESEND_FROM_EMAIL` to send contact notifications. Verify the sender domain in Resend first.
- **Site URL:** set `SITE_URL` to the final HTTPS origin so canonical links and the sitemap use the deployed domain.
- **Sessions:** set `SESSION_SECRET` to a private random value with at least 32 characters. Keep all values in Vercel project environment settings, never in Git.

Deploy the repository to Vercel after setting production environment variables. Create the custom domain in Vercel and then add the DNS records Vercel provides. `admin.[domain]` is not configured yet; the admin is available at `/admin` on the same origin.

## Portfolio content notes

The portrait, logo, and résumé supplied on this computer are included in `public/`. Project descriptions and listed technologies come from the supplied GitHub profile README. Direct Event Ticket Platform and GlobeNews repository links, live demos, and project screenshots were not available, so those fields are left empty or link to the profile and are marked with TODO comments in `lib/content.js`.

The GitHub README identifies the education as B.E. Information Technology at Government Engineering College, Gandhinagar, expected 2027, with CGPA 7.0/10. It also contains project dates that conflict with a fresher profile; those dates are omitted from this portfolio.
