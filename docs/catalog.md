# TKO101 catalog snapshot (3.1.0)
Source: merchant-provided SHOPLINE BulkUpdateForm export dated 2026-12-11. Only public product name, mapped category and positive price fields are included. 241 published product records, with continuation rows grouped into variant price ranges. Source categorization is retained, including 6 uncategorized products in Other. Original workbook, costs, internal IDs, inventory, warehouse and supplier data are not committed.

Images and product-specific links are absent from the workbook. Cards show labeled generic category art and link to verified category destinations, not invented product URLs. Price is a snapshot and checkout remains on SHOPLINE. No stock claim or live API.

Refresh: locally export a new workbook, filter published records, group variants, allowlist public fields, update data/products.json and verify before committing. Never upload raw exports to this public repository. Confirm displayed prices and duplicate titles with merchant before production. Tests added; run npm test, npm run typecheck and npm run build. Review Vercel preview before merging.
