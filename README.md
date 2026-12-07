# Medstrings M Lab & Diagnostics

A responsive diagnostics page built with HTML, CSS and JavaScript.

## Run locally

    python -m http.server 4173 --bind 127.0.0.1 --directory dist

Open http://127.0.0.1:4173. No installation or build step is required.

## Source files

- dist/index.html: page content and contact links.
- dist/styles.css: styling and responsive layouts.
- dist/polish.css: visual refinements, transitions and reduced-motion styles.
- dist/app.js: search, filters, sorting, package details and booking enquiries.
- dist/motion.js: scroll reveals, counters, navigation and selection-bar interactions.
- dist/catalogue.json: package and test names, codes and prices in INR.
- dist/assets/: images, favicon and downloadable price lists used by the website.

Selection and centre preferences are stored in the visitor's browser. Booking links start a phone call or prepare a WhatsApp enquiry; appointments are confirmed by the care team.

## Check JavaScript syntax

    node --check dist/app.js
