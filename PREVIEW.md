# Sakib Ziad portfolio refresh

This branch starts from 9d39163. The main site uses Next.js 14 with the existing dependency lock. Run npm ci, npm run dev and open the address printed by Next.js. Build with npm run build. After building run node scripts/test-contact.cjs and node scripts/test-pages.cjs. Both test scripts stub external email or AI calls.

## Preview and production

The standalone preview is a separate local copy of the public pages, compiled with the same React components. It bundles fonts, compressed copies of campaign photographs, and the résumé. Its routes use hash navigation. It has no analytics, email API or AI requests. The production website uses Next.js page routes, optimized images and a server-side contact handler.

The editable text is in lib/portfolio-content.ts, lib/notes.ts, lib/questions.ts and the page components. Keep the self-initiated campaigns, product concept and design exploration clearly labelled. Update public/resume.pdf directly. The old scripts/generate-resume.js is a legacy creative résumé generator and would overwrite the new document.

Use NEXT_PUBLIC_SITE_URL for the canonical URL, defaulting to https://sakibziad.my. Preserve the existing production configuration. Without RESEND_API_KEY visitors get an email draft. With it, set RESEND_FROM_EMAIL to a verified sender and NOTIFICATION_EMAIL to the owner address. No general inquiry receives an automatic application email. The API only reports success if Resend accepts the notification.

Ask Sakib runs local matching by default. To opt in to provider matching, configure PORTFOLIO_AI=enabled and OPENAI_API_KEY at deployment and rebuild. Questions submitted in AI mode are sent to OpenAI for classification and may incur API costs. The answer text and source URLs always come from the local portfolio. The optional AI endpoint falls back to local search on provider failure. In-memory rate limits reset per process. Use hosting-level rate controls before enabling provider access at scale.

Check the phone menu, articles, responsive layouts and live contact delivery on a private preview before production. Legacy portfolio routes use temporary redirects. No credentials, account settings or hosted services need to be copied into the repository.
