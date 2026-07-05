/**
 * Genererar og-bilden (1200×630) i profilfärgerna.
 * Körs med: npm run og  →  skriver public/og/og-default.png
 */
import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const COLORS = {
  kol: '#16191c',
  djupare: '#1d2226',
  rorGra: '#39454e',
  benvit: '#f7f6f3',
  vattenbla: '#35a7cf',
  koppar: '#b06a3b',
  skifferLjus: '#9fb0ba',
};

const svg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="${COLORS.kol}"/>

  <!-- Mjuk djupcirkel till höger -->
  <circle cx="985" cy="315" r="260" fill="${COLORS.djupare}"/>
  <circle cx="985" cy="315" r="260" fill="none" stroke="#2c343a" stroke-width="3"/>

  <!-- Rörlinjen över hela bilden -->
  <path d="M0 92h520a20 20 0 0 0 20-20 20 20 0 0 1 20-20h640"
        stroke="${COLORS.vattenbla}" stroke-width="5" fill="none" opacity="0.4"/>
  <circle cx="560" cy="72" r="9" fill="${COLORS.kol}" stroke="${COLORS.koppar}" stroke-width="5"/>

  <!-- Rörsystem till höger -->
  <g>
    <path d="M960 130v150a30 30 0 0 0 30 30h150" stroke="${COLORS.rorGra}" stroke-width="22" fill="none"/>
    <path d="M960 130v150a30 30 0 0 0 30 30h150" stroke="${COLORS.vattenbla}" stroke-width="7" fill="none"/>
    <path d="M934 190h52M934 208h52" stroke="${COLORS.koppar}" stroke-width="6" stroke-linecap="round"/>
    <path d="M1080 284v52M1098 284v52" stroke="${COLORS.koppar}" stroke-width="6" stroke-linecap="round"/>
    <!-- Manometer -->
    <path d="M1040 310v-34" stroke="${COLORS.rorGra}" stroke-width="10"/>
    <circle cx="1040" cy="240" r="38" fill="${COLORS.benvit}" stroke="${COLORS.rorGra}" stroke-width="7"/>
    <path d="M1040 240l16-13" stroke="${COLORS.koppar}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="1040" cy="240" r="5" fill="${COLORS.koppar}"/>
    <!-- Ventilratt med stam ner från röret -->
    <path d="M1122 310v50" stroke="${COLORS.rorGra}" stroke-width="12"/>
    <circle cx="1122" cy="388" r="27" fill="${COLORS.kol}" stroke="${COLORS.koppar}" stroke-width="7"/>
    <path d="M1122 361v54M1095 388h54" stroke="${COLORS.koppar}" stroke-width="6" stroke-linecap="round"/>
    <!-- Droppe -->
    <path d="M886 480c0 7-7 15-7 15s-7-8-7-15a7 7 0 0 1 14 0z" fill="${COLORS.vattenbla}"/>
  </g>

  <!-- Logomärke: rörböj med droppe -->
  <g transform="translate(84,150) scale(2.2)">
    <path d="M11 3v10a8 8 0 0 0 8 8h10" stroke="${COLORS.vattenbla}" stroke-width="6" fill="none"/>
    <path d="M6.5 6h9" stroke="${COLORS.koppar}" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M26 16.5v9" stroke="${COLORS.koppar}" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="11" cy="26.5" r="2.6" fill="${COLORS.vattenbla}"/>
  </g>

  <!-- Text -->
  <text x="84" y="330" font-family="'Segoe UI', Arial, sans-serif" font-size="96" font-weight="800" fill="${COLORS.benvit}">Rör<tspan fill="${COLORS.vattenbla}">Gubbarna</tspan></text>
  <text x="84" y="392" font-family="'Segoe UI', Arial, sans-serif" font-size="32" fill="${COLORS.skifferLjus}">Trygga VVS-jobb av erfarna rörmokare</text>

  <!-- Tjänstepiller -->
  <g font-family="'Segoe UI', Arial, sans-serif" font-size="22" font-weight="600">
    <rect x="84" y="440" rx="23" width="186" height="46" fill="none" stroke="${COLORS.vattenbla}" stroke-opacity="0.5"/>
    <text x="110" y="470" fill="${COLORS.benvit}">Installationer</text>
    <rect x="286" y="440" rx="23" width="130" height="46" fill="none" stroke="${COLORS.vattenbla}" stroke-opacity="0.5"/>
    <text x="312" y="470" fill="${COLORS.benvit}">Badrum</text>
    <rect x="432" y="440" rx="23" width="122" height="46" fill="none" stroke="${COLORS.vattenbla}" stroke-opacity="0.5"/>
    <text x="458" y="470" fill="${COLORS.benvit}">Avlopp</text>
    <rect x="570" y="440" rx="23" width="156" height="46" fill="none" stroke="${COLORS.vattenbla}" stroke-opacity="0.5"/>
    <text x="596" y="470" fill="${COLORS.benvit}">Rörservice</text>
  </g>
</svg>
`;

await mkdir('public/og', { recursive: true });
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile('public/og/og-default.png');
console.log('✓ public/og/og-default.png (1200×630) genererad');
