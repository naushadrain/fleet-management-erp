# Optional PostgreSQL data transfer

Use this procedure only if someone confirms the old PostgreSQL database contains application records that need to move.

1. Identify the source and target, authorized operators, record inventory, maintenance window, and rollback owner. Make encrypted backups of both systems and test restoration independently. Leave the source database intact.
2. Prepare an isolated MySQL or MariaDB staging database with reviewed Laravel migrations. Export application records from a consistent PostgreSQL snapshot using a read-only account. Choose control totals and document what to retain, including audit records and any references to privately stored documents.
3. Map IDs, nullable fields, defaults, timestamps, booleans, text encoding, JSON, and decimal scale explicitly. Review case-insensitive uniqueness collisions under the target collation. Normalize timestamp instants to UTC, retain Nepal business dates, and preserve exact decimal strings. Import parents before dependent records with foreign keys enabled and verify that next generated IDs exceed imported IDs.
4. Verify per-table and per-company counts, key integrity, representative Nepali text, money totals, and authorization with two companies where tenant tables exist. Plan separately for queued work, failed-job history, sessions, and caching. Any new login requirement should be communicated before cutover.
5. For production, pause writes and workers, capture a final consistent delta or snapshot, repeat validation, then update connection settings and restart processes. Keep a rollback window and reconcile writes made after cutover before reverting. Keep the PostgreSQL backups and database according to the agreed retention policy.
