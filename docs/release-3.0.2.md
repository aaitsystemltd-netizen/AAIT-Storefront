# Storefront 3.0.2
Use the six TKO101 category URLs supplied by the merchant: CPU, GPU, SSD, RAM, cooler/AIO and power supply. Motherboard and case remain WhatsApp inquiries until their URLs are supplied.

The default PSU destination is now the entire power-supply collection, not CORSAIR alone. Existing nonempty SHOPLINE_*_PATH deployment overrides take precedence. In Vercel, remove outdated category overrides or update them to the paths in .env.example (particularly SHOPLINE_PSU_PATH), then redeploy.

Run npm test and npm run build; verify each navigation link in the preview before merging. No inventory or checkout API changes.
