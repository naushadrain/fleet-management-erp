# Fleet Management ERP contributor instructions

Work in this Laravel application. Read the project overview, architecture, business rules, and implementation status before changing a workflow.

- Use Inertia web routes and strict React TypeScript. Keep authorization, money calculations, validation, and tenant selection in Laravel.
- Resolve company membership server-side and enforce policies on every protected operation. Scope records and relationships by company.
- Keep currency values exact and store timestamps in UTC. Use Asia/Kathmandu for business dates and NPR for presentation.
- Require management-approved, versioned financial policies. Preserve approved records through auditable adjustments.
- Keep credentials out of source and browser assets. Use private storage for rider documents.
- Run `php artisan test`, `vendor/bin/pint --test`, and npm scripts `lint`, `typecheck`, `format:check`, and `build`. Cover changed tenant and financial invariants with tests.
- Preserve existing behavior and data. Obtain explicit permission for destructive database commands. Record scope and verification in the implementation status.
