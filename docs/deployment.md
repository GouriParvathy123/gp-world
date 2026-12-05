# Future deployment preparation

This document is guidance for a separately approved release. No deployment, public repository, registration, domain purchase, DNS operation or upload was performed.

1. Review all professional content against the then-current résumé. Confirm employment status, public contact details and profile ownership. Keep `inputs/`, `private/`, original documents and `.env` files excluded from source archives. Add only approved public media.
2. Run `npm ci`, `npm run lint`, `npm run typecheck`, `npm run build` and the browser suite against the production preview. Review `docs/qa.md` and both themes on physical mobile devices.
3. For an approved production environment only, configure `NEXT_PUBLIC_SITE_URL=https://gouriparvathy.in`. Omit it from private/local previews. Rebuild after changing it; it controls metadata base, canonical links, structured-data URL, sitemap and indexing behaviour.
4. A Next.js-capable host can build with `npm run build` and run the application with the appropriate platform adapter. On an ordinary Node server, bind to the required private interface behind an HTTPS reverse proxy; the supplied `start` script intentionally binds only to loopback. No platform integration is required for local work.
5. If Vercel is chosen later, the framework preset is Next.js and the project root is this directory. Confirm pricing, account access, preview audience and production approval before connecting or uploading anything.
6. Add the owned domain through the chosen host only after approval. Use the exact DNS records returned by that host; do not copy hardcoded IPs from old guides. Confirm ownership, HTTPS issuance and redirects for apex/www. Do not change unrelated DNS records.
7. Verify public canonicals, sitemap, indexing policy and PNG Open Graph image after the approved release. Keep private previews blocked from indexing. Adding social cards is prepared; appearance in individual external platforms has not been tested.

No contact backend is configured because email and profile links work without one. Future assistants, RAG, journal articles or real MQTT integrations should be separate features with explicit privacy and cost decisions.
