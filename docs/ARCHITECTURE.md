# Architecture

Use a modular monolith. Laravel receives web requests, authenticates sessions, validates with Form Requests, authorizes with policies, and calls Eloquent-backed services for complex transactions. Inertia transports page props to React. React owns interaction, forms, server-driven table filters and pagination, charts, and accessible feedback. Serialize explicit view data. Keep secrets and authorization decisions in Laravel.

Use Laravel events and listeners for domain side effects. Queue notifications and jobs after commit where they depend on saved data. Include tenant identity and idempotency in jobs, and clear tenant context between jobs. Eager load required relations and project only fields needed by the page.

`app/Http`, `app/Models`, `config`, and `database` retain Laravel conventions. Introduce business-focused directories under `app/Domain` as modules acquire behavior. Keep controllers thin and share domain services with any future versioned mobile API. Ordinary Inertia screens use web routes.

`resources/js/pages` contains Inertia pages, `components/ui` holds shared primitives, `lib` holds reusable utilities, and `types` defines page contracts. Add layouts and feature-specific components as screens require them. Translation catalogs live in `lang/en` and `lang/ne`.

The FleetOps public layout lives in `resources/js/layouts`, with individual marketing sections in `components/landing`. Laravel supplies public pricing-plan configuration and SEO metadata. The dashboard previews use fixed illustrative data and make no business-record requests.
