# NanStack — Plot / File Sales & Investor Management System

Internal system for managing plot, file, and shop inventory, bookings, installment
payments, ownership transfers, and investor profit-sharing. Customers never log in —
all customer-facing communication happens over WhatsApp.

**Phase 1** (this codebase): project foundation + public landing page. No database
tables, authentication, or messaging logic are implemented yet.

## Tech Stack

- Next.js 14 (App Router, single codebase for UI + API routes)
- TypeScript
- Tailwind CSS
- Supabase (`@supabase/supabase-js`, `@supabase/ssr`) — connection setup only, no schema yet
- `pdf-lib`, `@react-pdf/renderer` — installed now, used for receipt/document generation in later phases

## Getting Started

```bash
npm install
cp .env.local.example .env.local   # fill in real values
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run lint    # ESLint
```

## Environment Variables

Copy `.env.local.example` to `.env.local` and fill in:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon/public key (browser-safe) |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only key for privileged operations — never expose to the client |
| `ADMIN_EMAIL` | Admin login email (Phase 3) |
| `ADMIN_PASSWORD_HASH` | Bcrypt hash of the admin password (Phase 3) |

No Supabase tables exist yet — `src/lib/supabase/client.ts` and `server.ts` set up the
connection only, ready for schema work in Phase 2.

## Project Structure

```
src/app/(public)/     Landing page routes
src/app/(admin)/admin Admin dashboard (placeholder — Phase 3+)
src/app/(auth)/login  Admin login (placeholder — Phase 3)
src/app/api/          Route handlers (empty — later phases)
src/components/landing/  Landing page sections
src/components/ui/       Shared UI primitives (Button, Card, Input, Badge)
src/lib/supabase/        Supabase browser/server clients
src/lib/utils.ts         cn(), formatPKR(), etc.
src/types/index.ts       Domain types for the full system
```

## Phase Roadmap

1. **Project foundation + public landing page** *(current)*
2. Supabase schema design & database setup (Projects, PlotFile, Buyers, Investors, etc.)
3. Admin authentication (login, session handling, protected routes)
4. Admin dashboard shell & navigation
5. Inventory management — Projects, Plots/Files/Shops CRUD
6. Buyer & booking management
7. Payment plans & installment scheduling
8. Payment recording (cash/cheque/pay order) & receipt generation (`pdf-lib` / `@react-pdf/renderer`)
9. WhatsApp/SMS receipt & notification integration
10. Ownership transfer workflow
11. Investor management & profit-share reporting
12. Audit logs, reporting/analytics dashboard, final QA & launch hardening

## Pending Client Confirmations

These decisions block downstream phases and need sign-off before implementation:

1. **Investor profit-share logic** — how `profitSharePercentage` is calculated and
   distributed (per project vs. per unit sale, timing of payout, treatment of
   cancellations/refunds). Blocks Phase 11.
2. **WhatsApp/SMS provider & credentials** — which provider (e.g. Meta Cloud API,
   Twilio) will send receipts and notifications, plus API credentials. Blocks Phase 9.

## Brand Colors

Brand colors are defined as CSS variables in `src/app/globals.css`
(`--color-primary`, `--color-secondary`, `--color-dark`) and consumed via Tailwind's
`primary` / `secondary` / `surface` color tokens. Swap the variable values when the
client provides final brand colors — no component code needs to change.
