# Deployment

For a first deployment, provision Supabase, apply the SQL migration, deploy `apps/api` as a Node service behind HTTPS, and deploy `apps/portal` to a Next.js-compatible host. Configure secrets from `.env.example`; never commit `.env`.

The current development API uses in-memory state so it is runnable without credentials. Before production, implement the repository functions against Supabase/PostgreSQL, replace bootstrap-token enrollment with authenticated admin enrollment, hash tokens at rest, and add persistent rate limiting. These are intentionally called out rather than represented as completed deployment work.

Build the extension with `npm run build:extension`, then load `dist/extension` unpacked for development. For managed Chrome, publish the extension and enforce installation/update policies through your organization’s browser management console.
