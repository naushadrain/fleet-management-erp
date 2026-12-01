# Database design

MySQL and MariaDB are the target engines. Laravel uses InnoDB, `utf8mb4`, `utf8mb4_unicode_ci`, and UTC connection time. The current schema contains the starter users, sessions, cache, and jobs tables.

- Model companies, branches, users, and company memberships. Company-owned records carry a non-null company ID. Scope business identifiers by company with unique constraints. For tenant-owned relationships use composite foreign keys such as `(company_id, branch_id)` to referenced unique pairs `(company_id, id)`.
- Resolve tenant context from authenticated membership. Apply tenant-scoped queries and policies throughout reads, writes, jobs, and exports. Test that cross-company references fail at the database boundary.
- Plan separate records for reported earnings, receipts, expenses, fines, advances, policy versions, settlements, and journal entries. Preserve original source identifiers and use tenant-scoped idempotency keys where a receipt or import can be retried.
- Store money as exact `DECIMAL(p,s)` values. Choose precision and scale against approved input ranges and rounding rules. Serialize monetary amounts as decimal strings. Post financial changes in transactions and use database constraints and row locks where concurrent actions could duplicate postings.
- Persist event instants in UTC using UTC connection settings and choose `DATETIME` where the needed range exceeds `TIMESTAMP` limits. Derive business dates in Asia/Kathmandu and store them explicitly when they determine daily or monthly reporting.
- Index tenant-scoped foreign keys and common query paths, such as company, business date, and status. Validate migrations against the MySQL or MariaDB version deployed in production.
