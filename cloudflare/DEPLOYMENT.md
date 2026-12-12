# MUVESA STUDIOS on Cloudflare Workers Static Assets

## Release and rollback

- Render fallback: https://muvesa-studios.onrender.com/
- Complete pre-migration Git snapshot: branch `backup/render-20261212`, commit `88b6d015f304a9225116fe26752236dbdfa577f4`.
- Migration source: branch `cloudflare-migration`.
- Connect the authorized repository in Workers Builds after confirming the account uses Workers Free. Select the migration branch. The build command is `node cloudflare/build.mjs`. The deploy command is `npx --yes wrangler@4.59.0 deploy`. Use the assigned workers.dev hostname. Keep the preview blocked from indexing until public verification is complete.
- For the approved production build, use the assigned HTTPS origin as the build variable `SITE_ORIGIN` and set `SITE_INDEXABLE=1`. This rewrites canonical and social URLs and generates the matching sitemap. Use the dashboard's GitHub build integration for automatic deployments from the approved branch.
- Rollback: redeploy the previous known-good Worker version in the Deployments dashboard. While Cloudflare is being evaluated, share the existing Render URL as the fallback. Keep the pre-migration branch as a source recovery point.

## Scope and verification

| Area | Result |
| --- | --- |
| Backup | Git branch preserves the complete tree, approved assets and source commit. Render remains live. |
| Static asset policy | Build packages 37 files. The largest is 14,720,459 bytes. Build rejects files above 25 MiB or output above 20,000 files. Archived and historical preview HTML are excluded. No paid product, inference service, storage binding or API credential added. |
| Routing | Local Workers runtime served root and clean campaign URLs with 200, redirected the campaign .html URL with 307, and returned the custom 404 for an unknown path and the excluded backup path. |
| Visual experience | Live Render check confirmed the 360° cinema opens, all three original campaign covers load, and turning right from VORELYXA opens the AELORYA orientation with the correct campaign link. Existing cinematic intro, portfolio and click-to-play controls remain in the migration source. |
| Mobile and desktop | Chromium smoke tests at 1366 px, 390 px and 412 px checked cinema open, next scene, arrow navigation, Escape, single play triangles, Tamil VORELYXA edition and Fragrance brief handoff. All three viewport tests passed without horizontal overflow or page script errors. Simulated mobile viewport only. |
| Portfolio and enquiries | Existing categories, film pages, localized edition links, brief builder, requirements, estimates and client-side email/WhatsApp handoff are retained. Tamil campaign ID and industry prefilling were tested. Receiving a submitted enquiry and playing every external edition remain unverified. No new films or private masters were added. |
| SEO | Generated sitemap and canonical origin, existing metadata and structured data retained. Preview serves noindex and a Disallow robots file. Production indexing is opt-in with the verified origin. 62 distinct local asset or link references passed the staging link audit. Search Console is pending. |
| Security | Static build includes CSP, MIME-sniff protection, same-origin framing, referrer and permissions policies. CSP currently allows inline scripts and styles because the existing site needs them. No client-side secret was added. Review production headers and live third-party embeds after deployment. |
| Performance | Homepage HTML reduced from 710,918 to about 400,500 bytes by extracting embedded artwork into deduplicated cacheable WebP files. Three campaign covers are now bundled as optimized, same-origin WebP assets. Real CDN and field performance require a live URL. |
| XR | Existing AR bottle placement, VR opening-shot screening, and MR gallery launch paths are preserved. The 360° browser cinema uses CSS 3D. Test AR, VR, and MR on physical supported hardware. Full-length headset playback still needs a directly playable approved master. |
| Cloudflare account | Account plan, GitHub connection, public Workers URL, TLS, compression and deployment monitoring are pending authenticated dashboard access. |
| Remaining checks | Production Lighthouse, Safari/Firefox/Edge coverage, physical iOS/Android and headset checks, live video playback and actual enquiry delivery. |

## Local Lighthouse result

Lighthouse 12.6 simulated mobile audit on the local static build at the Film Worlds deep link. Performance **77**, Accessibility **100**, Best Practices **96**, SEO **69**. LCP **5.0 s**, CLS **0.004**, TBT **80 ms**. The build intentionally blocks indexing and the local server does not represent Cloudflare compression or edge latency. INP requires interaction and was not measured here.

Deferring the opening video preload reduced transferred bytes for this deep link from **2,755 KiB** to **776 KiB**. The 95+ performance and 2.5-second LCP targets were not met in this run.
