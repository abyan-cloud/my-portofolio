# Vercel Deployment Guide

This guide prepares the existing portfolio for Vercel. It does not create a Vercel project, connect a repository or domain, or deploy the site.

## Readiness

- Next.js 16 App Router, React, TypeScript, Tailwind CSS, and Motion are already configured.
- The project requires Node.js `>=20.9.0` and uses the committed npm lockfile.
- No runtime environment variable is required. `SITE_URL` is optional locally and should be configured for the production deployment after the final public origin is known.
- Profile and contact details are configured in `src/data/`; verify their accuracy and destinations before publishing. RW KITA and StagePass case-study galleries include the six supplied project screenshots. Some project claims and dates remain explicitly pending where they are not verified.
- The workspace currently has no Git repository metadata, so repository connection must happen in the user's chosen Git host/account.

## Before connecting a repository

1. Review the content in `src/data/profile.ts`, `src/data/projects.ts`, and `src/data/experience.ts`, confirming that public details and claims are accurate.
2. Review the supplied project screenshots in `public/images/projects/` and confirm the configured contact/social destinations. The abstract artwork on project cards remains illustrative; the case-study galleries contain the supplied product screenshots.
3. Keep secrets out of source control. There are no required secrets or runtime credentials in the current app.
4. Commit and push the existing project using the user's own repository and account. Do not copy it into a new project.

## Vercel project settings

1. Import the existing repository into Vercel and set the project root to the repository root.
2. Let Vercel detect Next.js and use the package-manager/build defaults. Do not override the output directory; Next.js manages it.
3. Select a Node.js version compatible with the project's `>=20.9.0` engine.
4. Enable Vercel system environment variables so `VERCEL_ENV` is available. The app allows indexing only when it equals `production`; local and preview environments are intentionally marked noindex and disallowed in `robots.txt`.
5. Add `SITE_URL` to the **Production** environment only, after the final domain is known. Use the confirmed HTTPS origin with no path, query, or fragment. The value is not a secret and should not be prefixed with `NEXT_PUBLIC_`.
6. Connect a custom domain only after confirming ownership and DNS settings in the user's Vercel account. No domain is assumed here.

With `SITE_URL` configured for Production, metadata uses the confirmed canonical origin and `sitemap.xml` lists the homepage. If it is absent, Vercel's system production URL is used for social-image metadata, but no canonical URL is emitted and the sitemap remains empty.

## Local release checks

Run from the project root:

```bash
npm ci
npm audit
npm run lint
npm run typecheck
npm run build
npm run start
```

Inspect the production output at `http://localhost:3000`, including the homepage, an unknown route, `/robots.txt`, `/sitemap.xml`, and `/opengraph-image`. Local builds are noindex unless `VERCEL_ENV=production` is intentionally set for a metadata smoke test.

## After a Vercel deployment

- Confirm the deployment is marked Production and has the intended custom domain.
- Verify the rendered title, description, canonical URL, Open Graph image, Twitter card, `robots.txt`, and sitemap against that domain.
- Open the root page and an invalid path on desktop and mobile; check navigation, contact actions, modals, Journey, Playground, keyboard focus, and reduced motion.
- Inspect browser and Vercel build/runtime logs for hydration, image-generation, or route errors.
- Do not enable analytics or add external integrations without a separate privacy and consent decision.
