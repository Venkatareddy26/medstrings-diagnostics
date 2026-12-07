# Medstrings M Lab & Diagnostics

A responsive diagnostics website built with React and Vite. Production HTML is generated from the React components at build time, so visitors and search engines receive the page and initial package cards immediately. React hydrates that HTML for searching, filters, selections and dialogs. Hosting is static: no production Node server is required.

## Run locally

    npm ci
    npm run dev

Open http://127.0.0.1:4173. Keep the terminal running; press Ctrl+C to stop.

## Production build

    npm run build
    npm run preview

The production build is generated in dist/. A temporary server bundle is used only during the build and removed afterwards. Build output and node_modules are ignored by Git.

## Tests

    npm test

Regression tests cover searching, combined filters, catalogue tabs, selection totals, WhatsApp enquiry contents and safe bootstrap data serialization.

## Source files

- src/App.jsx: shared state, selections, centre preferences and dialogs.
- src/entry-server.jsx and scripts/prerender.mjs: build-time HTML rendering.
- src/components/: header, hero, catalogue, cards, booking dialogs and content sections.
- src/hooks/: catalogue loading, browser storage and accessible animation hooks.
- src/lib/catalogue.js: filtering, search, state transitions and enquiry helpers.
- src/styles/: responsive styling and animation styles.
- public/catalogue.json: original package/test names, codes and prices in INR.
- public/assets/: images, favicon and downloadable rate cards.
- public/fonts/: locally hosted fonts and their OFL license notices.
- index.html: Vite HTML entry point and page metadata.
- vite.config.js and vercel.json: development and deployment settings.

## Vercel

The connected GitHub main branch deploys automatically. Vercel runs npm ci followed by npm run build and serves dist/.

Selected test IDs are stored in sessionStorage for the current browser tab, so test interests are not retained indefinitely. Existing saved selections are migrated from localStorage. Only the preferred centre remains in localStorage. No patient details are collected. Booking links start a call or prepare a WhatsApp enquiry; appointments are confirmed by the care team. Animations respect reduced-motion preferences.

## Performance and security

Images use WebP; fonts are self-hosted. The catalogue is embedded safely in the generated HTML to avoid an additional initial data request. Pages remain readable without JavaScript; the downloadable rate cards and phone links provide a fallback for interactive features.

Vercel serves the site over HTTPS. vercel.json sets a same-origin Content Security Policy without unsafe-inline or unsafe-eval, blocks framing, restricts browser permissions and disables MIME sniffing. Preview uses the same security headers for local verification. Fingerprinted CSS/JS use immutable caching; catalogue and PDF prices revalidate. Keep canonical and sitemap URLs in sync if a custom domain is added.

Before publishing changes, run npm test, npm run build and npm audit, then check npm run preview. Dependency audits only report known advisories; continue keeping dependencies and public rate cards current. Never place secrets in public files or VITE_ variables, which are delivered to visitors.
