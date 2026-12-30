# BrandBTSS affiliate launch checklist

## What already exists
Next.js App Router, PostgreSQL/Prisma product/article/comparison CRUD, Sanity content support, admin console, structured data, sitemap, and multiple affiliate redirect paths.

## Release blockers
- Configure `DATABASE_URL`, `ADMIN_USER`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` (32+ random characters), and `CRON_SECRET` as production secrets. Never use defaults.
- Migrate the PostgreSQL schema and verify data; the committed `prisma/dev.db` is SQLite-format and does not match the PostgreSQL schema.
- Populate only verified merchant links from approved affiliate network accounts. Replace placeholder links.
- Set `AMAZON_ASSOCIATE_TAG` to your approved Amazon India Associates tracking tag. Check Amazon Associates current terms for redirects, tagging, disclosures and use of product imagery/prices.
- Verify actual product features, merchant prices, testing claims and review ratings. Do not say “hands-on tested” unless it really happened.
- Configure production hosting, domain/DNS, scheduled jobs, analytics and partner integrations; verify all environment variables are present.
- Run `npm ci`, `npx prisma generate`, `npx tsc --noEmit`, `npm run lint` and `npm run build` with required environment values.
- Validate the admin login, logout, direct server-action protection, affiliate destination validation, sitemap, robots, responsive UI, and live redirect logging.
- Test the Instagram bridge `/ig` and ensure editorial links follow real page slugs.

## Editorial focus
1. Work-from-home and desk setup gear: mechanical keyboards, portable monitors, ergonomic accessories.
2. Smart home and air-quality: HEPA purifiers and cordless vacuums.
3. Grooming: trimmers, electric toothbrushes and hair styling tools.

Publish comparison-led guides with source-checked specifications and clear criteria. Do not present unverified commissions, current prices, discount amounts, or fictional first-hand product tests as facts. Publish only reviewed drafts.

## Notes
- A sitemap does not guarantee Google indexing.
- Cookies, commission tiers, and eligible products vary by affiliate network and may change.
- Product recommendation scores should state their methodology.
- Do not display fake urgency or fabricated reviews.
