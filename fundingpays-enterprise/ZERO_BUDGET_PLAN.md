# Fundingpays zero-budget launch plan

## What can be live for ₹0
- Public marketing website on Netlify Free, subject to current limits.
- Registration/login and basic customer workspace.
- PostgreSQL on a free database tier, subject to current limits.
- Admin can be seeded by environment variables.
- Challenge catalogue remains inactive until real rules/prices are approved.

## What cannot responsibly be promised for ₹0
- Production-grade MT5 account creation and trade/equity streaming without an authorized broker/provider API or an always-on terminal/bridge host.
- Live payment collection without merchant onboarding, KYC and live credentials.
- Legal/regulatory setup, KYC/AML vendors, email/SMS delivery, support and uptime guarantees.

## Suggested staged approach
1. Deploy the public site and authentication as a private/internal preview.
2. Use a free managed PostgreSQL tier for development only.
3. Keep all challenge plans inactive and payment credentials unset.
4. Use a manual demo-account process only for internal testing; label it clearly as manual/demo.
5. Obtain provider approval and API docs before implementing MT5 provisioning or metrics.
6. Complete legal review, payment onboarding, security hardening and operational support before taking real customers.
