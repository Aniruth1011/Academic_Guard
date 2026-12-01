# Security notes

- Do not put OpenAI, Supabase service-role, or bootstrap secrets in the extension.
- Use HTTPS, OIDC, hashed/revocable device tokens, rate limiting, CSRF protection for browser sessions, and structured audit events in production.
- Treat titles, descriptions, transcripts, URLs, and provider responses as untrusted data. The classifier system instruction explicitly prevents metadata from becoming instructions.
- Restriction changes and approvals must be administrator-authenticated and audited. Revocation is policy-level and must invalidate cached approvals on the next sync.
- A user with OS administrator rights can remove an unmanaged extension. Managed browser/device policy is required for a stronger guarantee.
