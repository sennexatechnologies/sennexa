# Baduz portfolio integration

## What changed

- Added the supplied original Baduz homepage screenshot to `public/assets/baduz/website/before/old-homepage.png`.
- Connected it to the existing Baduz website transformation deliverable as the `before` screenshot.
- Added the original 2017 company profile cover and source PDF under `public/assets/baduz/company-profile/before/`.
- Added the 2026 company profile cover and selected interior-page previews under `public/assets/baduz/company-profile/after/`.
- Updated `src/projects.ts` to connect the website and company-profile transformation assets to the existing Baduz project.
- Updated `src/PortfolioMedia.tsx` and `src/portfolio.css` to group document previews into BEFORE and AFTER editions.

## Important publication check

The supplied 2026 PDF (`BADUZ Ltd - Company Profile 2026.pdf`) contains visible editorial placeholders in its extracted text, including `[X] Year to be confirmed` on page 3, `Proposed wording for BADUZ approval` on page 4, another approval note on page 11, and an `[X]` response-time placeholder on page 16. Page 17 also contains approval markers in the supplied text. The full 2026 PDF is therefore deliberately not linked publicly in this build. Its cover and selected interior pages are included as previews. The supplied PDF is retained privately in `reference-materials/baduz/` inside this source archive for review. Replace it with the final approved PDF before adding a public full-document link.

## Asset paths

- `public/assets/baduz/website/before/old-homepage.png`
- `public/assets/baduz/company-profile/before/old-cover-01.jpg`
- `public/assets/baduz/company-profile/before/old-profile.pdf`
- `public/assets/baduz/company-profile/after/new-cover-01.jpg`
- `public/assets/baduz/company-profile/after/new-page-06.jpg`
- `public/assets/baduz/company-profile/after/new-page-07.jpg`

Existing redesigned website assets remain in `public/assets/` and were not duplicated or renamed.
