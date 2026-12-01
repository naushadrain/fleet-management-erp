# Security

Future authenticated screens use Laravel sessions, CSRF protection, session rotation at sign-in, rate limits, HTTPS, and secure cookies in production. Require authorized membership and a policy check for tenant-owned records. Scope Spatie authorization to the selected company and log privileged system actions.

Keep MySQL credentials and TLS settings on the server. Use separate migration and least-privilege runtime identities for production. Restrict access to phpMyAdmin to authorized administrators over a private or authenticated network. Restrict queue workers and report exports to tenant-scoped data.

Store rider documents on private disks. Validate file type and size, avoid user-controlled storage paths, and authorize every retrieval. Audit identity and financial access without recording documents or credentials in logs. Preserve the actor, company, reason, and time for financial approvals and adjustments.

Public routes serve the landing page, bilingual welcome page, account availability pages, and Laravel health endpoint. The dashboard previews use illustrative data. Tenant access controls and private document workflows are future implementation work.
