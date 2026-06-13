# Publishing checklist

This checklist outlines steps to finalize the app for production deployment.

## Essential pre-publish steps
- Build and test:
  - `npm install`
  - `npm run build`
  - `npm run start` (or use your hosting preview)
- Test mobile/desktop responsiveness and interactive flows.
- Run linting and TypeScript checks:
  - `npm run lint`
  - Fix any remaining TypeScript warnings.

## Security & secrets
- Add runtime environment variables via your hosting provider. Do NOT commit secrets.
- Populate `.env.example` as a reference.
- If integrating Supabase later, enforce RLS policies and use server-only service keys for admin tasks.

## Performance & SEO
- Configure `next.config.js` for image domains if using external images (`images.domains`).
- Create and add a real `sitemap.xml` and `robots.txt` to `public/`.
- Enable analytics and privacy settings (GDPR) if collecting user data.

## Storage & uploads
- Set up Supabase Storage, S3 or equivalent for attachments. Use signed upload URLs or server-side presigned flows.

## Monitoring & backups
- Add error monitoring (Sentry, Logflare) and uptime checks.
- Plan backups for any DB and storage buckets.

## Accessibility & compliance
- Run basic accessibility checks (axe, Lighthouse).
- Ensure form labels, alt tags, and focus states are present.

## Domain & HTTPS
- Configure DNS and SSL (most hosts provide automatic SSL).
- Add canonical domain to Next deployment settings.

## Legal & privacy
- Add `privacy policy` and `terms` pages if collecting user data.
- Add cookie consent if using tracking/analytics.

## Optional improvements before publish
- Add server-side RSC endpoints for heavy tasks (PDF export, large file handling).
- Add CI/CD pipeline with `npm run build` as a check.
- Configure caching headers and CDN.

---

When you're ready I can scaffold:
- `sitemap.xml` generator route,
- example SQL migrations for Supabase,
- CI workflow for GitHub Actions to run builds/tests before deploy.
