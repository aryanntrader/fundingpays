# Fundingpays Enterprise — Starter Project

A full-stack foundation for the Fundingpays trading challenge website. It includes a Next.js website, customer registration/login, customer workspace, admin overview, PostgreSQL/Prisma schema, Razorpay order creation/signature verification, coupons/plans data models, and a signed MT5 provider webhook boundary.

**This is a launch-ready code foundation, not a live prop firm.** Real payments, challenge sales, automated MT5 account provisioning, trading metrics, payouts and legal operation remain disabled until the operator configures and tests the required third-party services and policies.

## Landing page refresh

The homepage now uses the Fundingpays brand, the requested “YOUR SKILL. OUR CAPITAL.” hero copy, animated premium styling, account cards, How It Works, FAQ and a clear risk/refund notice. When no approved active plans exist in the database, it shows account-size preview cards with pricing marked as not yet announced; these are not purchasable offers.

## 1. Requirements

- Node.js 20.9+
- PostgreSQL 14+
- npm
- Razorpay merchant account and API keys (for Indian payments)
- A licensed MT5 broker/prop infrastructure provider with an approved account-management API or manager bridge for automated MT5 provisioning and metrics

## 2. Install locally

```bash
npm install
cp .env.example .env
```

Edit `.env` and set:
- `DATABASE_URL`
- `JWT_SECRET` (long random value)
- `NEXT_PUBLIC_APP_URL`
- Razorpay keys only when ready to test payments

Then:

```bash
npx prisma generate
npx prisma db push
npm run db:seed
npm run dev
```

Open http://localhost:3000.

## 3. Configure admin

Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in your shell before running `npm run db:seed`. Use a unique password of at least 16 characters. Remove these variables after seeding. Example:

```bash
ADMIN_EMAIL=owner@fundingpays.com ADMIN_PASSWORD='replace-with-a-long-unique-password' npm run db:seed
```

Admin login: `/login`; after login, admins are directed to `/admin`.

## 4. Challenge plans

The seed inserts sample plans as **inactive** intentionally. Do not sell them as real offers without approving the actual account sizes, prices, objectives and rules. Use the protected admin plan endpoint (`POST /api/admin/plans`) to create approved plans; then enable them in the database/admin UI.

Example request body:
```json
{
  "name": "One-Step $10K",
  "accountSizeUsd": 10000,
  "priceInr": 8999,
  "model": "One-Step",
  "profitTargetPct": 8,
  "maxDailyLossPct": 5,
  "maxOverallLossPct": 10,
  "minTradingDays": 5
}
```

## 5. Razorpay checkout

The API endpoints create Razorpay orders and verify the payment signature server-side:
- `POST /api/checkout/create-order`
- `POST /api/checkout/verify`

The public UI intentionally does not pretend a payment was taken. Before launch, build the checkout page using Razorpay Checkout.js, verify every payment server-side, configure webhooks, reconcile webhook events idempotently, and test success/failure/refund flows in Razorpay test mode. Never trust a client-submitted amount.

## 6. MT5 integration — critical

MT5 integration is **not a generic plug-and-play endpoint**. Choose a broker/technology provider that has explicitly authorized your business model and supplies:
- Account creation and group assignment API
- Read-only account/trade/equity/balance metrics
- Historical deal/order data
- Webhook or polling mechanism
- Demo/live environment separation
- Risk controls and breach event definitions
- SLA, security, data-processing and commercial agreement

Implement provider-specific calls in `src/lib/mt5.ts`. The webhook receiver at `POST /api/mt5/sync` expects a signed JSON payload; adapt it to the provider's documented signature and event format. Do not ask customers for their MT5 master password. Never expose provider API tokens in client code.

## 7. Production deployment

A typical deployment is:
1. Push this project to a private Git repository.
2. Create a managed PostgreSQL database.
3. Deploy the Next.js app to a Node-compatible host (Vercel or another supported platform).
4. Add all environment variables in the host dashboard.
5. Run Prisma migrations in the production release process (`npx prisma migrate deploy` after creating migrations).
6. Connect `fundingpays.com` DNS to the hosting provider and enable HTTPS.
7. Configure Razorpay live keys and webhook URL only after test-mode verification.
8. Configure email delivery, monitoring, backups, rate limiting, bot protection and incident alerts.
9. Complete legal, tax, financial-services, consumer-protection, privacy and advertising review for every target jurisdiction.

Do not use `prisma db push` as a production migration strategy. Create and review migrations in development, commit the migration directory, then run `npx prisma migrate deploy`.

## 8. Production checklist

- [ ] Confirm legal entity, registered address, business model and permitted jurisdictions
- [ ] Obtain legal review for prop trading, simulated trading, financial promotions, consumer terms and tax
- [ ] Finalize challenge rules, pricing, prohibited strategies and drawdown calculation methodology
- [ ] Finalize refund, cancellation and payout policies
- [ ] Complete KYC/AML and sanctions screening design where legally required
- [ ] Obtain written MT5 broker/provider authorization and integration credentials
- [ ] Complete Razorpay merchant onboarding and live payment testing
- [ ] Add email verification, password reset, MFA for admins, rate limiting and CSRF/origin protections
- [ ] Add admin UI for plans, coupons, customers, payouts, challenge states and audit logs
- [ ] Add signed payment webhooks, retries, idempotency and reconciliation
- [ ] Add MT5 data validation, reconciliation, drawdown engine and immutable event audit trail
- [ ] Add backups, observability, uptime checks and security testing
- [ ] Verify domain ownership, DNS, HTTPS, SPF, DKIM and DMARC

## 9. Important

No claim of guaranteed funding, profits or payouts should be made. Challenge account balance may be simulated. Do not accept real customer funds until the platform, provider agreements, policies, payment flow and applicable regulatory requirements have been independently reviewed and approved.


## 10. Zero-budget preview path (Netlify)

For a no-cost prototype, use:
- Netlify Free plan for the Next.js preview (subject to current usage limits).
- Neon Free PostgreSQL or Supabase Free PostgreSQL for the database (subject to provider limits and inactivity/compute policies).
- Razorpay test mode only; live payments require merchant onboarding and live credentials.
- MT5 manual/demo-only workflow until a broker/provider authorizes API access.

### Netlify steps
1. Push this folder to a GitHub repository.
2. Create a Netlify site by importing that repository.
3. Set build command `npm run build`; Netlify should detect Next.js. Keep the generated Next.js publish handling/runtime managed by Netlify.
4. Add `DATABASE_URL`, `JWT_SECRET`, `NEXT_PUBLIC_APP_URL` and any other environment variables in Site configuration.
5. Run Prisma schema deployment/migrations against your hosted Postgres database. For first prototype only, `npx prisma db push` can create the schema; use reviewed Prisma migrations for production.
6. Redeploy after adding environment variables.

### Important zero-budget limitations
- Do not advertise paid challenge accounts or accept customer money until legal/business review, payment onboarding, published rules, refunds and support are ready.
- Do not claim that MT5 accounts are automatically created or that live trading data is synchronized. The included MT5 adapter deliberately fails closed until a provider API is supplied.
- A free personal MT5 terminal connection is not equivalent to a production server-side prop-firm integration. Do not expose broker credentials or customer trading passwords.
