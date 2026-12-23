# Testing checklist and handoff

## Automated checks completed

- [x] Dependency-free source validation across 19 HTML pages: local files, anchors, unique IDs, one H1, unique titles/descriptions, social metadata, and structured profile data.
- [x] All thirteen detailed projects contain the nine requested technical sections.
- [x] Main navigation has Home, Research, Projects, About, Résumé, and Contact, with appropriate active indicators and valid relative links on detail pages.
- [x] Confirmed August 2025 Ph.D. start date appears consistently in About and the résumé.
- [x] No phone number, patient-level data, invented publication records, or invented performance measurements are included.
- [x] Seventeen DOM interaction tests pass: themes and storage fallback, mobile-menu focus and Escape, contact navigation and form validation/payload/prefill/confirmation, floating controls, manual research browsing, filters, search, URL state, detail views, print invocation, and nonanimated fallbacks.
- [x] Contact and Email controls lead to the dedicated message page, including links from nested project pages. Form tests do not send real submissions.
- [ ] Activate FormSubmit in the owner inbox and verify a real message and reply. See [CONTACT.md](CONTACT.md).
- [x] CSS parses; key body, muted, secondary, accent, and button color pairs pass a 4.5:1 contrast threshold in both themes. This is not a claim of a complete WCAG conformance audit.
- [x] All image elements specify dimensions and alt attributes. Noncritical images lazy-load, and the portrait uses responsive WebP files with high fetch priority.
- [x] Portrait files are 43,038 bytes at 720px and 12,574 bytes at 360px. The supplied original remains unchanged.
- [x] Sitemap and robots.txt include the generated public routes.
- [x] A representative conceptual SVG workflow was rendered and visually inspected for readable labels and clipping.

## Commands

Use Node.js 24 or newer for the development tools.

```text
npm install
npm run build
npm run check
npm test
npm run serve
```

Build and source checks use only Node built-ins. The optional test dependency is jsdom; the published website has no runtime dependencies.

After GitHub Pages finishes publishing:

```text
npm run verify:live
```

The live verifier fetches the public pages and key assets over HTTPS and compares them against the checked-in source. It requires no account credentials.

## Manual checks still required

The connected browser preview service was unavailable during this update. The following checks are deliberately not marked as passed:

- [ ] Visual layout at desktop, tablet, and narrow-phone widths, including 200% text zoom.
- [ ] Real-browser keyboard traversal, mobile touch behavior, and screen-reader announcements.
- [ ] Print preview and exported PDF pagination in the target browser.
- [ ] Lighthouse performance/accessibility/SEO runs. No Lighthouse score is claimed.
- [ ] Cross-browser checks in Chrome/Edge, Firefox, and Safari.

Reduced-motion preferences disable optional reveal effects, and research browsing never advances automatically. Without JavaScript, the page content and native contact disclosure remain available; project cards are all shown.

## Missing academic/project inputs

- Publications are intentionally omitted because the owner currently has none. No publication information is needed for this version.
- Public repositories and live demo URLs for projects that currently have no supplied link.
- Approved datasets/experimental setups, quantitative evaluations, genuine screenshots cleared for sharing, and documented lessons for the remaining research projects.
- Clinical results or study details only if approved for public release. The portfolio currently provides high-level research overviews and conceptual workflows.

## Evidence

The summarization evaluation table is attributed to the public comparison CSV on the repository’s `master` branch. It is labeled as repository-reported, with the synthetic dataset and unequal training schedules explained. The current smartphone project is documented from its application, damage module, and requirements; the older ResNet setup is distinguished from that current implementation. Dataset Lab, Smart Image Scraper Agent, and the mushroom classifier are based on their public READMEs and source. The classifier scores are labeled as single-split notebook observations, with preprocessing limitations explained. Other results remain unreported where no supporting records were supplied.

## Latest GitHub review

Reviewed the six public project repositories listed under rafin3007. The gallery includes thirteen project overviews. A genuine summarization evaluation plot is used with attribution. Publications, its navigation entry, and placeholder publication text are removed. Project resources are labeled Code & Resources.
