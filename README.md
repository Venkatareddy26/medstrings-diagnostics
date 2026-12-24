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
- public/catalogue.json: package/test names, codes, prices in INR and supplied test details.
- public/assets/: images and favicon.
- public/fonts/: locally hosted fonts and their OFL license notices.
- index.html: Vite HTML entry point and page metadata.
- vite.config.js and vercel.json: development and deployment settings.

## Vercel

The connected GitHub main branch deploys automatically. Vercel runs npm ci followed by npm run build and serves dist/.

Selected test IDs are stored in sessionStorage for the current browser tab, so test interests are not retained indefinitely. Existing saved selections are migrated from localStorage. Only the preferred centre remains in localStorage. No patient details are collected. Booking links start a call or prepare a WhatsApp enquiry; appointments are confirmed by the care team. Animations respect reduced-motion preferences.

Test/package cards, detail dialogs and the selection drawer each offer one "Enquire" link to WhatsApp at +91 94916 50505. On cards, it sits on the right below the price. The prepared booking enquiry includes item names, codes, listed prices, estimated totals and the selected centre. Visitors must press Send in WhatsApp, and the care team confirms appointments. Home sample collection continues to use the separate EHR booking page.

## Performance and security

Images use WebP; fonts are self-hosted. The catalogue is embedded safely in the generated HTML to avoid an additional initial data request. Pages remain readable without JavaScript; listed prices and phone links remain available.

Vercel serves the site over HTTPS. vercel.json sets a same-origin Content Security Policy without unsafe-inline or unsafe-eval, blocks framing, restricts browser permissions and disables MIME sniffing. Preview uses the same security headers for local verification. Fingerprinted CSS/JS use immutable caching; catalogue prices revalidate. Keep canonical and sitemap URLs in sync if a custom domain is added.

Before publishing changes, run npm test, npm run build and npm audit, then check npm run preview. Dependency audits only report known advisories; continue keeping dependencies and catalogue prices current. Never place secrets in public files or VITE_ variables, which are delivered to visitors.

## Pro Health memberships

The LIVE, LIFE, GRADE and ELITE plans are based on the Pro Health Membership section of https://themedstrings.com/_home, checked on 14 December 2026. src/components/Memberships.jsx contains the displayed terms. LIVE, LIFE and GRADE amounts are qualifying bills, while ELITE is a prepaid fee. Membership enquiries include the visitor's selected centre and open WhatsApp without sending a message or taking payment. Catalogue totals remain the listed prices; the care team confirms any benefits.

The original LIVE terms describe the extra-discount cycle as both a quarter and four months. The UI asks visitors to confirm that cycle with the team rather than inventing a duration. Recheck membership terms against the original homepage when updating offers.

## Supplied test details

On 14 December 2026, 23 existing hematology/stool tests received supplied sample requirements, fasting and home collection availability, descriptions and patient summaries. Seven prices were updated to match the supplied text: ESR ₹150, Platelet Count ₹200, AEC ₹200, and PCV/MCV/MCH/MCHC ₹100 each. Full test names are searchable. WhatsApp sender names and timestamps are excluded from public data.

The supplied CT record is incomplete and contains duplicate BT text, so CT remains unchanged. Reticulocyte Count and Stool Analysis await test codes before being added; do not assign the pasted list's sequence numbers as catalogue codes. Existing Rh Group remains separate from Blood Group. Catalogue prices include the supplied updates. PDF downloads were subsequently removed at the user's request.

Urine Appearance details were also supplied on 14 December 2026 and added to the existing ML027 record at ₹100. The separately supplied combined Urine Albumin & Glucose test at ₹150 awaits clarification, since the catalogue currently has separate protein and glucose tests.

Further supplied details were applied to Serum Ferritin (ML080, ₹1,000) and Serum Phosphorus (ML077, updated to ₹350). The older renal-panel Phosphorus entry (ML054) was subsequently removed as the duplicate of Serum Phosphorus (ML077), following the user's request to identify one duplicate and keep 143 tests. Serum Iron–TIBC (₹1,200) and Serum Folate (₹1,500) were added after the user confirmed the supplied details. Their fasting guidance is respectively "Yes (8–12 hours, preferably morning)" and "As advised by the laboratory". They use internal IDs with code: null because no lab codes were supplied. catalogueCode() omits those internal IDs from customer-facing details and WhatsApp messages. Catalogue counts are derived from data.

The supplied electrolyte updates set Complete Electrolytes Profile (ML046) to ₹600 and Sodium/Potassium/Chloride (ML047–ML049) to ₹250 each, with full test details. Serum Magnesium was added at ₹400 with code: null. All five use the supplied Blood (Serum), no-fasting and home-sample availability details. The catalogue now contains 143 tests.

Supplied cardiac/coagulation test details were added for D-Dimer (ML079, ₹1,800), CPK (ML069, ₹450) and CPK-MB (ML070, ₹450). Troponin-I (₹1,800) and NT-proBNP (₹3,500) were added with code: null; their internal IDs are omitted from customer-facing lab codes and enquiry messages. Sample types, fasting instructions and home collection availability follow the supplied text.

Supplied thyroid/reproductive hormone details were added to ML081–ML090, with TSH updated to ₹400 and Prolactin to ₹800. Progesterone (₹800) and Random Cortisol (₹1,000) were added with code: null. Beta-hCG preparation remains "Not required"; all other preparation and descriptions follow the supplied text.

Supplied serology/infection details were added to ML113–ML115 and ML117–ML129. RA Factor and ASO are ₹400 each; Mantoux is ₹200 and retains the supplied 48–72 hour follow-up reading requirement. Retrovirus Test was added separately at ₹300 with code: null, as confirmed by the user; the existing HIV entry (ML116) remains unchanged.

Supplied details were added for CA-125, Anti-CCP, Total IgE and eight existing vitamin/mineral tests. Total IgE is now ₹1,000 and Vitamin B12 + D is ₹2,200. The repeated 25-Hydroxy Vitamin D text updates ML097 once; 1,25-Dihydroxy Vitamin D (ML096) is a separate assay and remains unchanged. Serum ANA (₹1,800), CD3/CD4/CD8 counts (₹2,000), Western Blot (₹3,500), H. pylori (₹2,500), urine ACR (₹750) and urine PCR (₹360) were added with code: null. Existing category assignments remain unchanged; the four new miscellaneous assays use Other Category Tests. ACR and PCR use Biochemistry.

The user requested a total of 143 and delegated choosing the duplicate to remove. ML054 was removed while retaining the fully detailed ML077 Serum Phosphorus at ₹350. MedlinePlus lists Serum phosphorus as an alternate name for the phosphorus blood test: https://medlineplus.gov/ency/article/003478.htm. Original source documents were not modified; PDF assets were later removed from the website. The supplied category-summary counts are not hard-coded; live totals are derived from catalogue data.

## Package update: 15 December 2026

The supplied TESTS_Pakages_MRP_LIST (1).pdf contains 16 packages with discounted prices, MRPs, parameter counts, inclusions, fasting flags and home collection availability. Nine matching packages were updated and seven new packages were added. The user requested keeping packages absent from this PDF, so 19 existing packages remain unchanged: 35 packages total alongside 143 individual tests. Existing IDs are retained only for matching packages; official package codes and levels are not invented when absent from the new PDF. Updated package entries use code: null. Older entries retain their original levels and codes.

The original and new package PDFs were initially retained as separate downloads. Following the user's revised instruction on 15 December 2026, all three PDF assets and all download links were removed from the website. The catalogue and FAQ now direct visitors to package and test details on the page. New package cards show listed parameter counts, discounted prices and crossed-out MRPs; detail dialogs show the included tests and collection/preparation details. Parameter counts refer to the source's reported parameters, not the number of test groups listed.

Hypertension Smartcare has neither fasting option checked, so its preparation is marked unspecified. Advanced Health Check marks fasting No but includes Fasting Glucose; the UI asks visitors to confirm with the care team rather than presenting No as settled guidance (https://medlineplus.gov/lab-tests/blood-glucose-test/). The broken Direct and Indirect Bilirubin text on PDF page 4 is joined into one test. Vitamin Plus on page 3 is retained as named, without inventing its component tests. All other stated fasting flags follow the supplied document. Individual test records and membership terms are unchanged by this update.

The production build verifies that no PDF links or PDF assets are published. Catalogue data remains unchanged at 35 packages and 143 individual tests.

## Home collection banner: 15 December 2026

The supplied Testing made simple / Comfort made personal copy now appears in the top hero, replacing the earlier A little clarity headline. Diagnostic is spelled correctly and doorstep is one word. The three scheduling, doorstep collection and online report steps follow the banner in a responsive row that stacks on mobile. The former lower home collection block was moved here to avoid repeating the same content. The #home-collection navigation anchor now targets the hero, and its enquiry button retains https://ehr.themedstrings.com/med-string-home-samples. Package/test data, memberships and the removal of PDF downloads are unchanged.

## Clinic care and signed-in home: 24 December 2026

/clinic-care/ (src/pages/ClinicCare.jsx) and /home/ (src/pages/MemberHome.jsx) redesign the matching pages of themedstrings.com. Shared content and links are in src/lib/care.js; styles are in src/styles/care.css. Both are prerendered like the lab page.

Before launch:

- Replace the invented demo doctors, fees and timings in src/lib/care.js with real, verified profiles and remove `sample: true`.
- Confirm the four specialities, the ₹199 starting fee, video consultations and the centres that offer clinic visits.
- Remove the noindex tag from both HTML files and add the pages to public/sitemap.xml. The lab page already links to them, so do not merge while the content is still demo.

The three pages reuse the lab page styles. Doctor portraits and hero artwork in public/assets/care/ are original illustrations; the speciality photos on the old site carry stock-library watermarks and were not copied.

/login/ is a demo switch, not authentication: it accepts only the public sample details (demo / demo123), checks them in the browser, sends nothing and turns on invented sample activity for the current tab (src/hooks/useDemoSession.js). Replace it with the real login before launch. /home/ is public and contains no real patient data; account links open the existing themedstrings.com pages. Consultation requests open WhatsApp and are not stored. The lab page accepts a search in its address, such as /?q=HbA1c.
