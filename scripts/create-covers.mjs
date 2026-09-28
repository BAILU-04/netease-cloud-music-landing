#!/usr/bin/env node
// Original geometric cover studies, generated locally without external images.
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const output = resolve(root, 'assets/covers');
const repeat = (count, fn) => Array.from({ length: count }, (_, i) => fn(i)).join('');
const circle = (x, y, r, fill, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
const line = (x1, y1, x2, y2, stroke, width = 1, extra = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${width}" ${extra}/>`;
const covers = [
  {
    id: 'cipher', title: ['CIPHER'], series: 'AFTER HOURS', bg: '#1c1e2f', ink: '#ede8da', accent: '#ccadff',
    art: `${repeat(11, i => line(114 + i * 57, 30, 114 + i * 57, 398, '#555367', 1))}${repeat(7, i => line(114, 40 + i * 58, 686, 40 + i * 58, '#555367', 1))}${circle(400, 217, 158, '#ccadff')}${circle(400, 217, 94, '#1c1e2f')}${circle(537, 97, 62, '#fc8a52')}<path d="M149 346 608 67" stroke="#e8f36d" stroke-width="15"/><path d="m550 67 58 0 0 58" fill="none" stroke="#e8f36d" stroke-width="15"/>`,
  },
  {
    id: 'wallpaper', title: ['WALLPAPER'], series: 'SOFT PATTERNS', bg: '#e8b29a', ink: '#4c302f', accent: '#f6e5c8',
    art: repeat(5, i => `<path d="M${85 + i * 143} 403 V${100 + (i % 2) * 55} a61 61 0 0 1 122 0 V403" fill="${['#8f554c','#f6e5c8','#4c302f','#c66e54','#f6e5c8'][i]}"/><path d="M${111 + i * 143} 403 V${103 + (i % 2) * 55} a35 35 0 0 1 70 0 V403" fill="none" stroke="#e8b29a" stroke-width="3"/>`),
  },
  {
    id: 'dreams-become-real', title: ['DREAMS BECOME', 'REAL'], series: 'SLOW HORIZONS', bg: '#d8e2e9', ink: '#223c54', accent: '#7c96b9',
    art: `${circle(408, 210, 190, '#7c96b9')}${repeat(10, i => circle(408, 210, 170 - i * 14, 'none', `stroke="#d8e2e9" stroke-width="${i % 3 === 0 ? 2 : 1}" opacity=".8"`))}<path d="M55 227 C225 187 328 268 475 221 S668 173 745 208 V429 H55Z" fill="#d8e2e9"/>${repeat(10, i => `<path d="M55 ${257 + i * 16} C225 ${217 + i * 16} 328 ${298 + i * 16} 475 ${251 + i * 16} S668 ${203 + i * 16} 745 ${238 + i * 16}" fill="none" stroke="#44637e" stroke-width="1.3" opacity="${.9 - i * .055}"/>`)}`,
  },
  {
    id: 'carefree', title: ['CAREFREE'], series: 'DAYLIGHT NOTES', bg: '#f4d967', ink: '#3e482e', accent: '#e96840',
    art: `${repeat(12, i => `<ellipse cx="400" cy="93" rx="33" ry="87" fill="#f8f2d8" transform="rotate(${i * 30} 400 224)"/>`)}${circle(400, 224, 75, '#e96840')}${circle(400, 224, 36, '#f4d967')}<path d="M595 324q112-109 138-90-5 113-138 90Z" fill="#657c43"/><path d="M177 332q-110-118-124-76 16 103 124 76Z" fill="#657c43"/>`,
  },
  {
    id: 'bossa-antigua', title: ['BOSSA', 'ANTIGUA'], series: 'SUNROOM SESSION', bg: '#eee7d4', ink: '#234d3b', accent: '#c49a44',
    art: `<path d="M81 398V165a150 150 0 0 1 300 0v233Z" fill="#234d3b"/>${repeat(7, i => `<path d="M${111 + i * 15} 398V170a${120 - i * 15} ${120 - i * 15} 0 0 1 ${240 - i * 30} 0v228" fill="none" stroke="#eee7d4" stroke-width="1.5"/>`)}<path d="M431 398V244a145 145 0 0 1 290 0v154Z" fill="#c49a44"/>${circle(577, 178, 67, '#eee7d4')}${line(577, 249, 577, 398, '#eee7d4', 3)}`,
  },
  {
    id: 'local-forecast', title: ['LOCAL', 'FORECAST'], series: 'A BRIGHTER DAY', bg: '#6fbed7', ink: '#143b62', accent: '#f5d166',
    art: `${circle(506, 146, 131, '#f5d166')}${repeat(7, i => line(65, 72 + i * 48, 216 + i * 16, 72 + i * 48, '#143b62', 2))}<path d="M196 246q0-92 94-92 76 0 93 65 53-35 107 0 73-13 91 54 77 0 77 68H196Z" fill="#e8eeea"/>${repeat(5, i => line(250 + i * 72, 369, 226 + i * 72, 410, '#143b62', 9, 'stroke-linecap="round"'))}`,
  },
  {
    id: 'cool-vibes', title: ['COOL VIBES'], series: 'BLUE HOUR TRIO', bg: '#6b618e', ink: '#f4e5d1', accent: '#b7a4d5',
    art: `${repeat(6, i => `<rect x="${88 + i * 109}" y="${45 + Math.abs(i - 2.5) * 24}" width="61" height="${331 - Math.abs(i - 2.5) * 47}" rx="30.5" fill="${i % 2 ? '#b7a4d5' : '#e0cde4'}"/>`)}${line(52, 361, 748, 172, '#2b2749', 12)}${circle(572, 221, 92, '#2b2749')}${circle(572, 221, 31, '#d9ab72')}`,
  },
  {
    id: 'acid-trumpet', title: ['ACID', 'TRUMPET'], series: 'ELECTRIC BRASS', bg: '#cdd947', ink: '#222b22', accent: '#ee7544',
    art: `${repeat(6, i => `<path d="M${67 + i * 33} 377V${108 - i * 4}q0-59 61-59h${247 + i * 10}q99 0 99 99v${58 + i * 19}q0 83-87 83H${271 + i * 15}" fill="none" stroke="#222b22" stroke-width="12"/>`)}${circle(646, 344, 68, '#ee7544')}${circle(646, 344, 24, '#cdd947')}`,
  },
  {
    id: 'night-on-the-docks', title: ['NIGHT ON', 'THE DOCKS — SAX'], series: 'CITY AFTER DARK', bg: '#172d3a', ink: '#ece0c5', accent: '#d7ab6f', size: 51,
    art: `${circle(517, 115, 103, '#d7ab6f')}${circle(554, 88, 95, '#172d3a')}${line(68, 246, 732, 246, '#ece0c5', 1)}${repeat(10, i => `<rect x="${430 - i * 10}" y="${264 + i * 15}" width="${151 + i * 16}" height="${6 - i * .35}" fill="#d7ab6f" opacity="${.85 - i * .07}"/>`)}${repeat(7, i => `<path d="M${92 + i * 35} 390V${192 + (i % 3) * 17}h15v${198 - (i % 3) * 17}" fill="#0b202b"/>`)}<path d="M66 320 336 294 337 318 66 346Z" fill="#ece0c5"/>`,
  },
  {
    id: 'shades-of-spring', title: ['SHADES', 'OF SPRING'], series: 'NEW LEAVES', bg: '#c2d9bc', ink: '#3e5946', accent: '#ed8a8f',
    art: `${repeat(3, i => `<g transform="translate(${155 + i * 244} ${i === 1 ? 143 : 247})">${repeat(5, j => `<ellipse cx="0" cy="-66" rx="44" ry="67" fill="${i === 1 ? '#f4edcc' : '#ed8a8f'}" transform="rotate(${j * 72})"/>`)}${circle(0, 0, 31, '#3e5946')}</g>`)}${line(399, 207, 399, 426, '#3e5946', 3)}<path d="M400 324q84-96 127-61-24 86-127 61Z" fill="#739e6a"/>`,
  },
  {
    id: 'funkorama', title: ['FUNKORAMA'], series: 'FEEL THE POCKET', bg: '#cc6542', ink: '#f6e5c4', accent: '#754976',
    art: `<path d="M96 352V176q0-112 114-112h29q100 0 100 92t-100 92h-30q-52 0-52 51v86" fill="none" stroke="#f6e5c4" stroke-width="70"/><path d="M442 345V156q0-93 93-93h71q94 0 94 96t-94 96h-89" fill="none" stroke="#754976" stroke-width="70"/>${circle(603, 350, 72, '#b9cebb')}${circle(603, 350, 24, '#cc6542')}`,
  },
  {
    id: 'aurea-carmina', title: ['AUREA', 'CARMINA'], series: 'GOLDEN ROTATION', bg: '#eedba5', ink: '#774f36', accent: '#c87642',
    art: `<g transform="translate(400 222)">${repeat(28, i => `<path d="M-7-190 7-190 13-94-13-94Z" fill="${i % 3 === 0 ? '#774f36' : '#c87642'}" transform="rotate(${i * 360 / 28})"/>`)}${circle(0, 0, 71, '#774f36')}${circle(0, 0, 49, '#eedba5')}<path d="M0-37 10-10 37 0 10 10 0 37-10 10-37 0-10-10Z" fill="#c87642"/></g>`,
  },
  {
    id: 'sunday-dub', title: ['SUNDAY DUB'], series: 'LOW END WEEKEND', bg: '#9479b3', ink: '#292c38', accent: '#eace82',
    art: `<rect x="94" y="25" width="233" height="388" rx="4" fill="#292c38" transform="rotate(-5 210 218)"/><rect x="398" y="34" width="304" height="378" rx="4" fill="#eace82" transform="rotate(6 550 218)"/>${circle(202, 123, 58, '#9479b3')}${circle(216, 293, 87, '#eace82')}${circle(216, 293, 26, '#292c38')}${repeat(7, i => circle(551, 230, 131 - i * 16, 'none', 'stroke="#292c38" stroke-width="4"'))}`,
  },
  {
    id: 'slow-burn', title: ['SLOW BURN'], series: 'EMBER & AMPLIFIER', bg: '#302d2c', ink: '#f1d7b0', accent: '#db7340',
    art: `${repeat(11, i => `<path d="M${72 + i * 19} 391C${129 + i * 18} 321 ${277 + i * 5} 326 ${279 + i * 14} 228S${391 + i * 20} 146 ${448 + i * 16} ${31 + i * 14}" fill="none" stroke="${i % 3 === 0 ? '#f1d7b0' : '#db7340'}" stroke-width="9"/>`)}${circle(622, 287, 68, '#925c46')}${circle(622, 287, 43, '#302d2c')}`,
  },
  {
    id: 'beachfront-celebration', title: ['BEACHFRONT', 'CELEBRATION'], series: 'COAST TO COAST', bg: '#ee9073', ink: '#194d65', accent: '#f8d886', size: 56,
    art: `${circle(228, 138, 112, '#f8d886')}<path d="M67 261q109-78 218 0t218 0 230 0v171H67Z" fill="#194d65"/>${repeat(5, i => `<path d="M67 ${290 + i * 25}q109-78 218 0t218 0 230 0" fill="none" stroke="#9dc7c7" stroke-width="3"/>`)}<path d="M556 237 548 30q100 38 143 137-98 19-135 70Z" fill="#326b58"/><path d="M550 175 400 103q66-48 148-73Z" fill="#326b58"/>`,
  },
  {
    id: 'future-gladiator', title: ['FUTURE', 'GLADIATOR'], series: 'FORWARD MOTION', bg: '#d4e5e3', ink: '#22333a', accent: '#5592aa',
    art: `<path d="M81 398 400 24 720 398H567L400 201 235 398Z" fill="#22333a"/><path d="m267 398 133-157 132 157Z" fill="#5592aa"/><path d="m400 65 40 49-288 284h-31Z" fill="#d4e5e3"/>${repeat(9, i => line(481 + i * 11, 48 + i * 19, 726, 48 + i * 19, '#5592aa', i % 2 === 0 ? 3 : 1))}${circle(675, 359, 24, '#d3b456')}`,
  },
];

await mkdir(output, { recursive: true });
for (const [index, cover] of covers.entries()) {
  const number = String(index + 1).padStart(2, '0');
  const fontSize = cover.size || 64;
  const titleText = cover.title.join(' ');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800" role="img" aria-labelledby="title desc">
  <title id="title">${titleText} — Kevin MacLeod</title>
  <desc id="desc">Original abstract geometric cover in ${cover.bg} and ${cover.accent}.</desc>
  <defs><clipPath id="art"><rect x="52" y="266" width="696" height="408"/></clipPath></defs>
  <rect width="800" height="800" fill="${cover.bg}"/>
  <g fill="${cover.ink}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif">
    <text x="54" y="55" font-size="13" font-weight="500" letter-spacing="3">${cover.series.replaceAll('&', '&amp;')}</text>
    <text x="746" y="55" text-anchor="end" font-size="14" letter-spacing="2">${number} / 16</text>
    ${cover.title.map((text, i) => `<text x="49" y="${143 + i * 67}" font-size="${fontSize}" font-weight="600" letter-spacing="-3">${text}</text>`).join('')}
  </g>
  <g clip-path="url(#art)"><g transform="translate(0 257)">${cover.art}</g></g>
  <path d="M54 706H746" stroke="${cover.ink}" stroke-opacity=".4"/>
  <g fill="${cover.ink}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif">
    <text x="54" y="748" font-size="22" font-weight="500" letter-spacing=".3">Kevin MacLeod</text>
    <text x="746" y="748" text-anchor="end" font-size="11" letter-spacing="2">LISTEN CLOSELY</text>
  </g>
</svg>\n`;
  await writeFile(resolve(output, `${cover.id}.svg`), svg);
}
console.log(`Generated ${covers.length} original covers in ${output}`);
