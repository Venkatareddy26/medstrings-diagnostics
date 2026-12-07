# Medstrings M Lab & Diagnostics

A responsive diagnostics website built with React and Vite. The design, animations, package catalogue and booking enquiries are implemented as reusable React components.

## Run locally

    npm install
    npm run dev

Open http://127.0.0.1:4173. Keep the terminal running; press Ctrl+C to stop.

## Production build

    npm run build
    npm run preview

The production build is generated in dist/. Build output and node_modules are ignored by Git.

## Tests

    npm test

Regression tests cover searching, combined filters, catalogue tabs, selection totals and WhatsApp enquiry contents.

## Source files

- src/App.jsx: shared state, selections, centre preferences and dialogs.
- src/components/: header, hero, catalogue, cards, booking dialogs and content sections.
- src/hooks/: catalogue loading, browser storage and accessible animation hooks.
- src/lib/catalogue.js: filtering, search, state transitions and enquiry helpers.
- src/styles/: responsive styling and animation styles.
- public/catalogue.json: original package/test names, codes and prices in INR.
- public/assets/: images, favicon and downloadable rate cards.
- index.html: Vite HTML entry point and page metadata.
- vite.config.js and vercel.json: development and deployment settings.

## Vercel

The connected GitHub main branch deploys automatically. Vercel runs npm ci followed by npm run build and serves dist/.

Selections and centre preferences are stored in the visitor's browser, including compatibility with preferences saved by the previous website. Booking links start a call or prepare a WhatsApp enquiry; appointments are confirmed by the care team. Animations respect reduced-motion preferences.
