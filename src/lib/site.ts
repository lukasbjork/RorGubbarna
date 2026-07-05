/**
 * Central plats för ALL företagsspecifik information.
 * Allt som är markerat med [ÄNDRA: ...] måste bytas ut innan lansering
 * — se även listan i README.md.
 */

export const SITE = {
  name: 'RörGubbarna',
  /** [ÄNDRA: riktig domän] — ska matcha `site` i astro.config.mjs */
  url: 'https://www.rorgubbarna.se',

  /** [ÄNDRA: telefon] — visningsformat */
  phone: '08-123 456 78',
  /** [ÄNDRA: telefon] — internationellt format för tel:-länkar och schema */
  phoneHref: '+46812345678',
  /** [ÄNDRA: e-post] */
  email: 'info@rorgubbarna.se',

  /** [ÄNDRA: ort] — används i copy, titlar, schema och footer */
  city: 'Stockholm',
  /** [ÄNDRA: orter] — verksamhetsområde; används i copy och schema (areaServed) */
  areaServed: [
    'Stockholm',
    'Solna',
    'Sundbyberg',
    'Nacka',
    'Huddinge',
    'Täby',
    'Lidingö',
  ],

  /** [ÄNDRA: org.nr] */
  orgNr: 'XXXXXX-XXXX',
  /** [ÄNDRA: X års erfarenhet] */
  yearsExperience: 'X',

  /** [ÄNDRA: öppettider] — visningsformat för footer och kontaktsidan */
  openingHours: 'Måndag–fredag 07:00–17:00',
  /** [ÄNDRA: öppettider] — schema.org-format (openingHours) */
  openingHoursSchema: 'Mo-Fr 07:00-17:00',

  /** [ÄNDRA: om jour erbjuds] — sätt till false om ni inte har jour */
  hasJour: true,

  /** [ÄNDRA: formulär-endpoint, t.ex. Formspree — skapa gratis på formspree.io] */
  formEndpoint: 'https://formspree.io/f/DITT-FORMULAR-ID',
} as const;

export const NAV = [
  { href: '/', label: 'Hem' },
  { href: '/tjanster/', label: 'Tjänster' },
  { href: '/om-oss/', label: 'Om oss' },
  { href: '/kontakt/', label: 'Kontakt' },
] as const;

export interface Service {
  slug: string;
  /** Kort namn för kort, menyer och interna länkar */
  name: string;
  /** Kort beskrivning för tjänstekort */
  teaser: string;
  /** Ikon-id som matchar ServiceIcon.astro */
  icon: 'installation' | 'badrum' | 'avlopp' | 'service';
}

export const SERVICES: Service[] = [
  {
    slug: 'vvs-installationer',
    name: 'VVS-installationer & byten',
    teaser:
      'Byta blandare, installera varmvattenberedare, ny WC-stol eller ansluta diskmaskinen — fackmässigt utfört med intyg på jobbet.',
    icon: 'installation',
  },
  {
    slug: 'badrumsrenovering-vvs',
    name: 'VVS vid badrumsrenovering',
    teaser:
      'Allt VVS-arbete när du renoverar badrum eller kök — rördragning, golvbrunn och inkoppling, utfört enligt branschreglerna.',
    icon: 'badrum',
  },
  {
    slug: 'stopp-i-avloppet',
    name: 'Stopp i avloppet',
    teaser:
      'Avloppsrensning som löser stoppet på riktigt — inte bara för stunden. Vi hittar orsaken och ser till att det rinner som det ska.',
    icon: 'avlopp',
  },
  {
    slug: 'rorservice-felsokning',
    name: 'Rörservice & felsökning',
    teaser:
      'Droppande rör, misstänkt vattenläcka eller konstiga ljud i ledningarna? Vi felsöker, lagar och förebygger vattenskador.',
    icon: 'service',
  },
];

/** Absolut sökväg till en tjänstesida, med avslutande snedstreck */
export function serviceUrl(slug: string): string {
  return `/tjanster/${slug}/`;
}
