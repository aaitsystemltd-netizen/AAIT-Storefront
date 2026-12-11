# AAI.T. Storefront 3.0

Independent brand frontend for AA I.T. System Limited. Next.js App Router, TypeScript and Hong Kong neon-inspired CSS. SHOPLINE remains the commerce system.

## Run locally

Use Node.js 22 or newer.
```sh
npm install
cp .env.example .env.local
npm run dev
npm test
npm run typecheck
npm run build
```

Set SHOPLINE_STORE_URL to the actual verified HTTPS storefront origin. Optionally configure real category paths. Without configuration the homepage renders without purchase links. Restart the dev server or redeploy after changing configuration.

This is a Phase 1 scaffold, not live headless checkout. No product prices, tokens, orders or inventory are embedded. Product API, cart and PC Builder are planned after merchant API verification.

See [SHOPLINE integration plan](docs/shopline-integration.md) for deployment and release gates.
