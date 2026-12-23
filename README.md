# Mushfiqur Rahman Rafin — Academic AI Portfolio

Live: https://mushfiqur-rafin.github.io/

Plain HTML, CSS, and JavaScript, hosted on GitHub Pages. No frontend framework or runtime dependencies.

## Edit and build

- Profile and confirmed academic dates: content/profile.json
- Project descriptions, technologies, results, and verified links: content/projects.json
- Shared head, navigation, footer, cards, and diagrams: scripts/templates.mjs
- Editorial project illustrations: scripts/cover-art.mjs
- Page generation: scripts/build.mjs
- Styling and themes: styles.css
- Themes, mobile navigation, contact controls, and manual research browsing: site.js
- Project filtering and search: projects.js

Run npm run build after content/template changes, then commit generated pages and assets and push main. GitHub Pages publishes the checked-in static output. Run npm run check for dependency-free source and route checks.

The four core sections are Home, Research, Projects, and About. Résumé has its own print-friendly page; Contact has a dedicated message form using FormSubmit. 13 project details are in work/.

See docs/AUDIT.md for the audit and evidence limits, docs/QA.md for tests and remaining manual checks, and docs/CONTACT.md for contact-form delivery and activation. No patient data, private datasets, fabricated publications, invented results, or phone number are included.
