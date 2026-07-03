# PRD — Scale Digital (statische website)

## Original problem statement
Volledig professionele, statische React-website voor webdesignbureau "Scale Digital". Geen backend/database/API/env-variabelen. Moet werken met `npm install` + `npm run build`; build-map direct geschikt voor TransIP webhosting. Premium donkerblauw design (Apple/Stripe/Framer/Vercel-inspiratie), Inter font.

## User choices
- Contact: e-mail info@scaledigital.nl, GEEN telefoonnummer, GEEN WhatsApp-knop
- Portfolio/reviews: placeholders (klant levert later eigen content)
- Afbeeldingen: AI-gegenereerde mockups + stockfoto
- Router: één pagina met scroll-secties (anchor navigatie)

## Architecture
- Frontend-only React (CRA/CRACO), framer-motion animaties, lucide-react iconen, Tailwind.
- `homepage: "./"` → relatieve paden voor TransIP. `.htaccess` (compressie + caching) in build.
- Herbruikbare componenten per sectie in `src/components/`, content in `src/data/content.js`.

## Implemented (2026-06)
- Hero, Diensten (5 cards), Waarom Scale Digital (6 USPs), Websitepakket (€499 + 10 items),
  100% eigendom, Portfolio (4 projecten), Over mij (Jorg Veilbrief), Reviews (3), Werkwijze (4 stappen),
  Contact (email-only), Footer (nav/socials/KvK+BTW placeholders).
- SEO metadata, semantische HTML, Inter font, dark blue palette, glassmorphism, glows, scroll-animaties.
- Tested: 63/63 frontend tests pass, 0 console errors, clean production build.

## Backlog / next
- P1: Echte content (portfolio, reviews), echte social-media URLs, echte KvK/BTW.
- P2: favicon/OG-afbeelding, cookie/AVG-melding, sitemap.xml, Google Analytics.
