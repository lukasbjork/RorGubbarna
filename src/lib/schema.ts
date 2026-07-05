/**
 * JSON-LD-byggare för strukturerad data (schema.org).
 * Används via SeoHead-komponentens `schema`-prop.
 */
import { SITE } from './site';

export interface FaqItem {
  q: string;
  a: string;
}

export interface Crumb {
  name: string;
  /** Absolut eller rot-relativ URL med avslutande snedstreck */
  url: string;
}

function absoluteUrl(url: string): string {
  return url.startsWith('http') ? url : new URL(url, SITE.url).href;
}

/** Plumber (LocalBusiness-typ) — används på startsidan */
export function plumberSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Plumber',
    '@id': `${SITE.url}/#organisation`,
    name: SITE.name,
    description:
      'VVS-firma med erfarna rörmokare som hjälper privatpersoner, bostadsrättsföreningar och företag med VVS-installationer, VVS vid badrumsrenovering, stopp i avloppet, avloppsrensning, rörservice och felsökning av vattenläckor.',
    url: `${SITE.url}/`,
    telephone: SITE.phoneHref,
    email: SITE.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE.city,
      addressCountry: 'SE',
    },
    areaServed: SITE.areaServed.map((ort) => ({
      '@type': 'City',
      name: ort,
    })),
    openingHours: SITE.openingHoursSchema,
    priceRange: 'Offert lämnas per uppdrag',
    knowsAbout: [
      'Rörmokare',
      'VVS-installationer',
      'Byta blandare',
      'Installera varmvattenberedare',
      'VVS badrumsrenovering',
      'Stopp i avloppet',
      'Avloppsrensning',
      'Vattenläcka',
      'Rörservice',
    ],
  };
}

/** BreadcrumbList — används på alla undersidor */
export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.url),
    })),
  };
}

/** FAQPage — används där FAQ förekommer */
export function faqSchema(faqs: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };
}
