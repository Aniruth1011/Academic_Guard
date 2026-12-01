# ACADEMIA GUARD

Academic-only digital restriction system with server-authoritative approvals, fail-closed browser enforcement, shared Instagram accounting, and human-in-the-loop video review.

## What is included

- `apps/api`: Node/TypeScript REST API with policy engine, audit log, device enrollment, Instagram accounting, and OpenAI Responses API classifier.
- `apps/portal`: Next.js/Tailwind-ready portal shell for dashboard, submissions, approvals, devices, and reports.
- `apps/extension`: Chromium Manifest V3 extension (Chrome/Edge/Brave) plus Firefox-compatible manifest shape.
- `packages/policy`: shared URL policy and decision logic.
- `supabase/migrations`: PostgreSQL schema with RLS-oriented tables and server-side audit data.
- `mobile/`: iOS Screen Time integration notes/configuration and Android enforcement guidance.
- `tests/`: deterministic policy/accounting tests.

## Protection model

The browser extension blocks YouTube by default, including home, search, Shorts, subscriptions, channel browsing, recommendations, and every video except an individually approved ID fetched from the API. Instagram is blocked after a shared server-side 15-minute allowance and blocks Reels/Stories/Explore URL patterns. The extension cannot control native apps, another browser, a device in which it is not installed, DNS/VPN bypasses, or a user with administrator access. Stronger coverage requires managed browser/device policies, Screen Time/Family Controls on Apple platforms, Android enterprise/Digital Wellbeing controls, and locked-down OS accounts.

AI never grants access. It only produces a classification recommendation; a separate administrator approval is required, and the policy engine remains hardcoded fail-closed.

## Quick start

```bash
cp .env.example .env
npm install
npm run test
npm run dev:api
```

The API listens on `http://localhost:8787`. The portal is started with `npm run dev:portal` after dependencies are installed. Load `apps/extension` as an unpacked extension in a Chromium-based browser and set `API_BASE_URL` in `apps/extension/src/config.ts` before building/copying.

## Production checklist

1. Create a Supabase project and run migrations in `supabase/migrations`.
2. Set a long random `SESSION_SECRET`, `ADMIN_BOOTSTRAP_TOKEN`, `OPENAI_API_KEY`, and Supabase connection variables. Never put these in the extension.
3. Replace the development bearer-token adapter with an OIDC/Auth.js provider before internet exposure.
4. Deploy the API behind HTTPS with rate limiting and a managed PostgreSQL/Supabase database.
5. Build and distribute the extension through managed browser policy for stronger anti-tamper behavior.
6. Enroll each device; revoke lost devices immediately.
7. For iOS/iPadOS, obtain Apple Family Controls entitlement and configure Screen Time/Managed Settings. For Android, use an enterprise-managed profile or OS Digital Wellbeing controls.

See `docs/DEPLOYMENT.md`, `docs/COMPATIBILITY.md`, `docs/API.md`, `docs/SECURITY.md`, and `docs/ARCHITECTURE.md`.
