# Sennexa Technologies

Sennexa's public site is a React 19, Vite 8 and TypeScript application. React Router handles navigation; the production build pre-renders every public page so its content and metadata are available without JavaScript. The enquiry and referral tools do not need a backend.

## Pages

| Route                              | Purpose                                                                                                            |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `/`                                | Homepage, Revenue Engine, services, industries, method, selected work, calculator and Growth Partners introduction |
| `/services`                        | Eight service categories, typical deliverables and service-specific enquiry links                                  |
| `/solutions`                       | Industry-specific examples and links to relevant services                                                          |
| `/work`                            | Filterable portfolio and editorial presentations of client work                                                    |
| `/work/ga-okumu`                   | G.A. Okumu & Co. Advocates website and branded receipt                                                             |
| `/work/baduz-industrial-solutions` | Baduz Ltd. website redesign and corporate profile case study                                                       |
| `/about`                           | Sennexa's mission, approach and company credentials                                                                |
| `/growth-partners`                 | Referral programme, eligibility, fixed commission, referral brief and FAQs                                         |
| `/contact`                         | Project brief, calculator hand-off and direct contact links                                                        |
| `/privacy`                         | How the project and referral forms handle information                                                              |

The build also generates a branded `404.html`. Vercel redirects preserve the old site's four `/services/:slug` addresses.

## Configuration

Edit [`src/business.ts`](src/business.ts) for the public company details, email, canonical origin, client site and referral rate. The Growth Partners copy derives the displayed commission from `referralRate`, currently `0.1` (10%). Leave the rate unchanged unless Sennexa's official terms change.

**WhatsApp:** `business.whatsapp` uses the number published in the existing Sennexa website, `+254795451238`. Use the full international number (such as `+254…`) with no spaces. Set it to `""` to remove the floating contact button and WhatsApp enquiry actions; email remains available. Rebuild and deploy when configuration changes. There are no contact API keys or environment secrets.

Both forms validate and prepare a plain-text brief in the browser. After reviewing it, the visitor can open a pre-addressed email or a WhatsApp draft. This site does not store form details, send messages on a visitor's behalf, track referrals or record payments. Official programme eligibility and payment terms should be obtained from Sennexa. The calculator is illustrative; its hand-off carries numerical assumptions in the contact URL, not personal details. It recalculates the results on the enquiry page.

## Assets and structure

- `public/assets/sennexa-*` — favicon, social image and web-optimised crops of the supplied official logo. The symbol and typography have not been redrawn.
- `public/assets/golaw-live.webp` — genuine desktop screenshot of `https://golaw.co.ke/`. Re-capture from the live site when it changes rather than recreating the image.
- `public/assets/golaw-receipt.webp` — web image of the supplied print-ready receipt; the original PDF is not published by the site.
- `public/assets/golaw-mobile.webp` and `public/assets/baduz-*.webp` — captures of the live client websites, with smaller variants where appropriate.
- `public/assets/revenue-engine*.webp` — generated product artwork for the Revenue Engine. `src/Engine.tsx` preserves the static artwork when motion is reduced or WebGL is unavailable; `src/engine-scene.ts` adds the lazy Three.js wireframe and orbital layer.
- `public/fonts` — self-hosted Latin variable Inter and Manrope, with accompanying SIL Open Font Licenses.
- `src/content.ts` and `src/Pages.tsx` — services, industries, methodology and the homepage work teaser.
- `src/projects.ts` — portfolio catalogue. Add a record with a unique slug, classification, categories and approved assets. Only records marked `published` appear in the index, case-study routes and sitemap. Use the `before` image view for original website screenshots and add real PDFs or captioned videos to the appropriate deliverable. No original Baduz screenshots, corporate profile artwork or transformation footage are currently supplied.
- `src/revenue.ts` — calculator rules and model hand-off. `src/Interactive.tsx` and `src/Forms.tsx` keep the interactive UI separate from the calculations and contact-link configuration.
- `src/routes.tsx` — shared route tree used by the browser and the build-time pre-renderer.

## Checks and deployment

Use Node 22 and pnpm 10.34.3 (see `.mise.toml`).

```sh
pnpm install --frozen-lockfile
pnpm typecheck
pnpm test
pnpm build
```

`pnpm build` emits the client assets, pre-rendered routes, unique metadata, canonical tags, Organization structured data, `sitemap.xml` and `robots.txt` to `dist/`. The repository has no dedicated lint command; `pnpm format --check <paths>` uses its existing formatter. The development server in Figma Make is managed by the host.

On Vercel, import or connect the repository, keep the **Vite** preset, and use the checked-in `vercel.json` (`pnpm build`, output `dist`). For another static host, enable clean URLs so `/services` resolves to `services.html`, serve `404.html` with HTTP 404 for unknown routes, and replicate the legacy redirects if moving the existing domain. Update the canonical origin in `src/business.ts` and the preview social image URL in `.figma/make/site.json` if the public hostname changes.

Before going live, open the email and WhatsApp drafts on the devices your customers use and confirm the destinations with Sennexa. Use a consenting test recipient if checking delivery separately. This repository does not include a partner portal, automated CRM submissions, payment tracking or a field performance report.
