# Legacy Supabase setup

This reference applies only to read-only verification or an approved data transfer from a previous database. Active application deployments use [MySQL setup](MYSQL_SETUP.md). See the [transfer procedure](POSTGRESQL_DATA_TRANSFER.md) before changing any existing PostgreSQL environment.

Enable PDO PostgreSQL for the PHP process serving Laravel. On this Windows installation, `php -d extension=pdo_pgsql -m` verifies the extension can load. For normal use enable `extension=pdo_pgsql` in the PHP configuration identified by `php --ini`.

For the shared session pooler, select **Session pooler** in the Supabase project's **Connect** panel. Copy the pooler hostname and its project-qualified username exactly, typically `postgres.<project-ref>`. A bare `postgres` username can cause the pooler to reject the connection with `ENOIDENTIFIER`. Download the project CA certificate and keep it at a server-readable path.

```dotenv
DB_CONNECTION=pgsql
DB_HOST=<hostname from Connect>
DB_PORT=5432
DB_DATABASE=postgres
DB_USERNAME=<username from Connect>
DB_PASSWORD="<database password>"
DB_SSLMODE=verify-full
DB_SSLROOTCERT="/absolute/path/to/supabase-ca.crt"
```

Remove any stale `DB_URL` when using separate settings. Use the port shown by your selected endpoint. The server sets the database session timezone to UTC. Use the Laravel web guard for authentication and supply no Supabase keys to frontend code.

Run `php artisan config:clear` after editing local environment values. Verify with `php artisan db:show --database=pgsql`. On a new target, a migration status check may report a missing migration table before initial setup. Once the target is verified, run `php artisan migrate` for the starter schema. Database-backed sessions need the sessions table before the welcome route can serve requests.

Use `DB_SSLMODE=require` for encrypted transport while setting up the CA certificate. Use `verify-full` with the CA certificate to verify the server identity.

[Supabase database connections](https://supabase.com/docs/guides/database/connecting-to-postgres) · [SSL enforcement](https://supabase.com/docs/guides/platform/ssl-enforcement)
