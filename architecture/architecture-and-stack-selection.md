# Architecture and Stack Selection

## Discover before choosing
Inspect repository, framework, package scripts, routes, dependencies, state, APIs, auth, data stores, hosting, environment variables, tests and deployment. Do not replace a working stack without a concrete reason.

## Choose the smallest suitable system
- Static HTML/CSS/JS for small content-led experiences.
- React/Next.js or another component framework when route/state complexity warrants it.
- Server/API layer only for real server-side needs.
- Database selected for relational integrity, query needs, scale and operational constraints.
- CMS when non-developers need repeatable content editing.
- WebGL/3D only for meaningful spatial requirements.

## Security baseline
Never commit secrets. Validate inputs on the server. Enforce auth and authorization server-side. Use secure password hashing, rate limiting, CSRF protections where applicable, safe session/cookie settings, output escaping, dependency review, least privilege and audit logging for sensitive actions. Verify webhook signatures and idempotency. Avoid fallback secrets and demo credentials in production.

## Reliability and product flows
Model loading, empty, error, success, retry and offline states. Make payment, booking, ticketing and account state transitions explicit and auditable. Use idempotency and transaction/locking strategies for scarce inventory and check-in. Do not assume a front-end confirmation means a backend action succeeded.

## Deployment
Document build command, output directory, environment variables, domain and rollback. Prefer simple browser-based GitHub workflows if requested. Never expose private environment values in documentation or client bundles.


## Site structure is an architectural decision

Before choosing a framework or routing library, establish whether the project is a single-page narrative, multi-page brand site, persistent-shell application, editorial archive, catalogue, service/location network, campaign microsite or hybrid. Route count, nested content, deep-linking, search needs, content management and shared navigation should influence the stack. Do not choose a one-page structure simply because it is easiest to scaffold. See architecture/website-information-architecture-and-navigation.md.
