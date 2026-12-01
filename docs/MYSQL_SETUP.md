# MySQL and MariaDB setup

Enable PHP's `pdo_mysql` extension and start MySQL or MariaDB. In local XAMPP, open [phpMyAdmin](http://localhost/phpmyadmin/) and create `fleet_management_erp` with the `utf8mb4_unicode_ci` collation if it does not already exist. phpMyAdmin is an administration interface. Laravel connects directly to the database server.

Copy the MySQL settings from `.env.example` into your server-side `.env` and fill in the database account details. Set `DB_CONNECTION=mysql` for the standard MySQL driver, which was verified against local MariaDB, or `mariadb` for Laravel's MariaDB driver. Avoid a stale `DB_URL` overriding these settings. Use a dedicated account and TLS settings for hosted deployments.

```powershell
php artisan config:clear
php artisan migrate:status
```

For a new database, run `php artisan migrate` after confirming the target. The starter schema supplies the tables used by the database session, cache, and queue drivers. Start queue workers after setup if queued work is required. Keep `APP_URL` aligned with the deployed public site.

The three existing migrations use Laravel Schema Builder and portable columns and indexes. No PostgreSQL-specific application SQL was found. For existing PostgreSQL records see the [transfer procedure](POSTGRESQL_DATA_TRANSFER.md).
