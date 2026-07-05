# RörGubbarna — webbplats

Komplett, SEO-optimerad och helt statisk webbplats för VVS-firman **RörGubbarna**,
byggd med [Astro](https://astro.build) och Tailwind CSS v4. Designkonceptet heter
**"Rörlinjen"**: antracit/kolgrå bas, benvita ytor, djup vattenblå för knappar och
länkar, klar vattenblå som accent och koppar som hantverksdetalj — med en
stiliserad rörledning som löper genom sidorna som signaturelement.

## Köra lokalt

Kräver Node.js ≥ 22.12.

```bash
npm install       # installera beroenden
npm run dev       # dev-server på http://localhost:4321
npm run build     # produktionsbygge till dist/
npm run preview   # förhandsgranska dist/ lokalt
npm run og        # regenerera og-bilden (public/og/og-default.png)
```

## Var man ändrar saker

| Vad | Var |
|---|---|
| **All företagsinfo** (namn, telefon, e-post, ort, orter, org.nr, öppettider, formulär-endpoint) | `src/lib/site.ts` — allt markerat `[ÄNDRA: ...]` |
| Tjänsternas namn/teasers | `SERVICES` i `src/lib/site.ts` |
| Färger, typsnitt, spacing | `@theme`-blocket i `src/styles/global.css` |
| Sidtexter | respektive fil i `src/pages/` |
| Teamet på Om oss | `team`-arrayen i `src/pages/om-oss.astro` |
| Kundomdömen | `src/components/Testimonials.astro` |
| Förtroendesignaler | `src/components/TrustBadges.astro` |
| Domän | `site` i `astro.config.mjs` + `Sitemap:`-raden i `public/robots.txt` + `url` i `src/lib/site.ts` |
| og-bildens innehåll | `scripts/generate-og.mjs` (kör `npm run og` efteråt) |

### Aktivera offertformuläret

1. Skapa ett gratis formulär på [formspree.io](https://formspree.io)
2. Klistra in adressen (`https://formspree.io/f/XXXX`) i `formEndpoint` i `src/lib/site.ts`
3. Bygg om — formuläret aktiveras automatiskt och varningsrutan försvinner

## Deploy

**Vercel (nuvarande upplägg):** Repot är kopplat till Vercel — varje push till
`main` på GitHub bygger och deployar automatiskt. Inga miljövariabler behövs.

**Netlify:** `netlify deploy --prod` eller koppla repot i Netlify-UI:t
(build command `npm run build`, publish directory `dist`).

**Vanligt webbhotell:** Kör `npm run build` och ladda upp innehållet i `dist/`
via FTP/SFTP. Sajten är helt statisk — ingen server behövs.

## Lanseringschecklista

1. **Byt alla `[ÄNDRA: ...]`-platshållare** (se listan nedan) och verifiera
   Säker Vatten-auktorisationen innan den nämns publikt
2. **Koppla riktig domän** i Vercel och uppdatera `site` i `astro.config.mjs`,
   `url` i `src/lib/site.ts` samt `Sitemap:`-raden i `public/robots.txt`
3. **Google Search Console**: verifiera domänen och skicka in
   `https://dindomän.se/sitemap-index.xml`
4. **Google Företagsprofil** (viktigast för lokal SEO): skapa/claima profilen,
   välj primärkategori "Rörmokare", fyll i öppettider och verksamhetsområde
5. **Bing Places** och **Apple Business Connect**: claima profilerna — Bing
   driver bl.a. ChatGPT:s och Copilots lokala svar
6. **Recensioner**: börja be nöjda kunder om Google-recensioner direkt och
   håll jämn takt (målet är minst en ny recension var 2–3 vecka) — byt sedan
   ut platshållar-omdömena på sajten mot riktiga citat
7. **Aktivera formuläret** (se ovan) och testa att förfrågningar kommer fram
8. **Låt en jurist titta på integritetspolicyn**

## Antaganden som gjorts

- **Ort**: Stockholm används som platshållare i copy, titlar och schema —
  markerad `[ÄNDRA: ort]` i `src/lib/site.ts` och lätt att byta på ett ställe
- **Domän**: `https://www.rorgubbarna.se` som platshållare; sajten fungerar
  på Vercel-URL:en ändå (canonical pekar mot platshållardomänen tills den byts)
- **Jour**: skriven som "vi gör vårt bästa att komma snabbt" med
  `[ÄNDRA: om jour erbjuds]` — skarpare löfte kräver verkligt jouravtal
- **Tjänsteuppdelning**: brief:ets fyra tjänster behölls (installationer,
  badrumsrenovering, avlopp, rörservice) — relining/värme kan läggas till som
  egna sidor senare vid behov
- **Formulär**: inaktiverat tills riktig endpoint finns, så att inga
  förfrågningar försvinner ut i tomma intet
- **Inga kakor/spårning** — därför ingen cookiebanner

## Alla [ÄNDRA]-platshållare

| Platshållare | Var |
|---|---|
| Riktig domän | `astro.config.mjs`, `src/lib/site.ts`, `public/robots.txt` |
| Telefon (visning + `tel:`-format) | `src/lib/site.ts` |
| E-post | `src/lib/site.ts` |
| Ort | `src/lib/site.ts` |
| Verksamhetsorter (areaServed) | `src/lib/site.ts` |
| Org.nr | `src/lib/site.ts` |
| X års erfarenhet | `src/lib/site.ts` |
| Öppettider (visning + schema-format) | `src/lib/site.ts` |
| Om jour erbjuds (+ inställelsetider) | `src/lib/site.ts`, FAQ på startsidan, `stopp-i-avloppet.astro`, `rorservice-felsokning.astro` |
| Formulär-endpoint (Formspree) | `src/lib/site.ts` |
| Verifiera Säker Vatten-auktorisation | hero + FAQ på startsidan, `TrustBadges.astro`, `Footer.astro`, tjänstesidor, `om-oss.astro` |
| Garantivillkor | `TrustBadges.astro` |
| Prismodell (timpris/fast pris) | FAQ på startsidan |
| Riktiga recensioner (citat, namn, orter) | `Testimonials.astro`, omdömes-rubriken på startsidan |
| Teamet (namn, roller, beskrivningar) | `src/pages/om-oss.astro` |
| Firmans historia och startår | `src/pages/om-oss.astro` |
| Om bortforsling ingår | `vvs-installationer.astro` |
| Tidsåtgång beredarbyte | `vvs-installationer.astro` |
| Om totalentreprenad erbjuds | `badrumsrenovering-vvs.astro` |
| Om stamspolning erbjuds | `stopp-i-avloppet.astro` |
| Om serviceavtal erbjuds | `rorservice-felsokning.astro` |
| Datum + formulärleverantör i policyn | `src/pages/integritetspolicy.astro` |

## Teknik

- **Astro 7** — statisk output, `trailingSlash: 'always'`
- **Tailwind CSS 4** via `@tailwindcss/vite`, design-tokens i `@theme`
- **@astrojs/sitemap** — genererar `sitemap-index.xml` automatiskt (404 exkluderad)
- **@fontsource-variable** — självhostade typsnitt (Bricolage Grotesque + Instrument Sans), inga externa CDN:er
- **sharp** (dev) — genererar og-bilden
- JSON-LD: `Plumber` (startsidan), `BreadcrumbList` (undersidor), `FAQPage` (där FAQ finns)
- Minimal JS: mobilmeny, scroll-reveal (respekterar `prefers-reduced-motion`), nativ `<details>`-FAQ
- Lighthouse 100/100/100/100 (verifierat lokalt på start- och tjänstesida)
