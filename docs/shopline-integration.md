# SHOPLINE integration plan

## Phase 1: verified storefront links
- Confirm the exact live SHOPLINE storefront URL and whether the merchant uses the Hong Kong regional or global developer platform.
- Configure SHOPLINE_STORE_URL and optional real collection paths in deployment environment variables. No guessed product/cart routes.
- Use the provider's hosted storefront and checkout. No payments, inventory or customer information stored in this app.
- Suggested production domains: www.aaitsystem.com.hk (independent storefront) and shop.aaitsystem.com.hk (SHOPLINE). These are proposed, not active changes.
- Preview and test HTTPS, category navigation, mobile, purchase flow and rollback before changing DNS. Preserve existing MX/TXT records.

## Phase 2: API verification
- Confirm plan and API access using the merchant dashboard and official docs: https://apps.shopline.hk/en/apps/openapi and https://developer.shopline.com/
- Keep tokens server-side, use least privilege and read-only product permissions initially.
- Map actual product/variant IDs, prices and stock; never infer variant IDs from display SKUs.
- Build a catalog adapter and verify rate limits, cache expiry and signed webhooks.
- Only implement cart/checkout after validating the applicable API and provider-returned checkout URLs.
- PC Builder must verify platform, memory, PSU, case clearance and other compatibility; prices/stock revalidated by SHOPLINE. No payment handling in the frontend.

## Release gates
- npm install, commit generated lockfile, then npm test, npm run typecheck, npm run build.
- Preview deployment with verified store URL and no DNS changes.
- Check real product links, checkout, accessibility and analytics.
- Get approval before merging or production deployment.
