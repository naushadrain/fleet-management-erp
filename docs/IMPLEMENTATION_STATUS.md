# Phase 1 implementation status

The checkout started as the Laravel 13.45.0 skeleton with PHP 8.3.35, Node.js 26.10.0, npm 11.19.1, PHPUnit 12.5.45, and no installed npm dependencies. The original root route returned the starter Blade view. The checkout had no Git metadata available.

Phase 1 adds the Inertia web middleware, Blade shell, lazy React page resolution, Vite React integration, strict TypeScript, shadcn-compatible primitives, shared locale and business settings, English and Nepali welcome catalogs, ESLint, and Prettier. Spatie Permission and Recharts are installed for later phases. PostgreSQL SSL settings are available through Laravel configuration.

The three existing starter migrations ran successfully against local SQLite with PDO SQLite enabled for the command. Supabase connectivity requires project connection details. The existing .env was preserved.

Verification passed on 1 December 2026. PHPUnit passed 3 tests with 47 assertions. Pint, Composer validation, ESLint, TypeScript, Prettier, and the Vite production build passed. English and Nepali routes and the production JavaScript returned HTTP 200. Headless Microsoft Edge rendered the React heading in both locales from production assets.

## MySQL preparation and public landing

MySQL is now the project default. Laravel connectivity was verified against local MariaDB 10.4.32 using `utf8mb4`, `utf8mb4_unicode_ci`, and UTC. A Nepali text round trip and exact decimal query passed. The three starter migrations were already applied and the database session, cache, and queue tables were present. The existing schema uses portable Laravel migration operations. There are no application financial or tenant tables to convert, and this update did not run migrations or access the PostgreSQL source.

The public landing page serves at `/`, with the original bilingual welcome page available at `/welcome` and through the previous language query URLs. `/login` and `/register` show availability pages until onboarding and authentication are implemented. Contact details and plan information are configurable, and the dashboard previews use illustrative values. Legal and support destinations are labeled as forthcoming.

PHPUnit passed 5 tests with 90 assertions. Pint, ESLint, TypeScript, Prettier, Composer validation, and the Vite production build passed. Headless Edge rendered the landing page at three configured window sizes. The account and Nepali welcome routes returned HTTP 200.

Use the [README](../README.md) and [MySQL setup](MYSQL_SETUP.md) for development. The [PostgreSQL transfer procedure](POSTGRESQL_DATA_TRANSFER.md) applies if source records need to move. The [roadmap](DEVELOPMENT_ROADMAP.md) tracks authentication, tenant enforcement, business modules, and accounting policies.
