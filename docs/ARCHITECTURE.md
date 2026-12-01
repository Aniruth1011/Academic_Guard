# Architecture

```text
Browser extension / managed browser ──HTTPS──> API ──> PostgreSQL/Supabase
       │                                      ├──> OpenAI Responses API (recommendation only)
       └── fail-closed cache/policy                └──> audit + device + usage state
                                              ↑
                                         Next.js portal
```

The API is authoritative. Extension storage is a cache and is never an approval source. On API failure, unapproved URLs are blocked. Production deployments should use an OIDC provider, hashed device tokens, a job queue for usage heartbeats, and a real persistent repository adapter in place of the development in-memory state.
