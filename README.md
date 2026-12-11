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

The user-designated storefront is https://www.tko101.com.hk. The adapter defaults to this public HTTPS origin; override SHOPLINE_STORE_URL for other environments. Set it to an empty string to disable links. Configure exact category paths only once verified; otherwise category links go to the shop homepage. Restart the dev server or redeploy after changing configuration.

This is a Phase 1 scaffold, not live headless checkout. No product prices, tokens, orders or inventory are embedded. Product API, cart and PC Builder are planned after merchant API verification. Confirm the cross-brand checkout experience before public deployment.

See [SHOPLINE integration plan](docs/shopline-integration.md) for deployment and release gates.
