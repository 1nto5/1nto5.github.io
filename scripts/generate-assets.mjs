// One-shot asset generator. Run once with `bun scripts/generate-assets.mjs`.
// Outputs public/favicon.svg, public/favicon.ico, public/apple-touch-icon.png, public/og.png, public/og-en.png.
import sharp from "sharp";
import { writeFile, mkdir } from "node:fs/promises";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(here, "..", "public");

// Catppuccin Mocha, the site's dark palette, plus the Ghostty config's
// split-divider orange as the accent.
const FG = "#cdd6f4";
const BG = "#1e1e2e";
const MUTE = "#9399b2";
const ACCENT = "#ff8c42";

// Catppuccin Latte, for the icon only.
const ICON_BG = "#eff1f5";
const ICON_FG = "#4c4f69";
const ICON_ACCENT = "#b34d00";

// Geometric A.A monogram - two angular A's flanking a square period. The
// period carries the accent, the same orange the page uses for its cursor
// and for the dot in the wordmark.
const MARK_LETTERS = `
  <path d="M14 4 L1 60 L27 60 Z M14 18 L7 38 L21 38 Z" fill-rule="evenodd"/>
  <path d="M50 4 L37 60 L63 60 Z M50 18 L43 38 L57 38 Z" fill-rule="evenodd"/>
`;
const MARK_DOT = `<rect x="30" y="52" width="4" height="8"/>`;
const mark = (fg, accent) =>
  `<g fill="${fg}">${MARK_LETTERS}</g><g fill="${accent}">${MARK_DOT}</g>`;

const faviconSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" fill="${ICON_BG}"/>
  ${mark(ICON_FG, ICON_ACCENT)}
</svg>`;

// 1200x630 share card - the page itself, left-aligned on the Mocha ground
// (it reads better in chat apps than paper): the wordmark with the A.A cue
// frozen on (both A's and the dot in the accent), the services line with
// its accent underlines and "AI" sitting on the accent block, the status
// line typing the AI phrases with the accent beam at its end, wrapped
// between phrases with a hanging indent as on a phone, and the domain small
// and muted. Sized to stay legible as a ~400px-wide thumbnail. JetBrains
// Mono's advance is exactly 0.6em, so x positions are counted in cells.
// One variant per locale, so the EN page never shares a Polish preview.
const INK_2 = "#a6adc8";
const MONO = "font-family=\"'JetBrains Mono', ui-monospace, monospace\"";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const ogSvg = ({ words, active, phrases }) => {
  const X = 96;
  // Wordmark.
  const NAME = 100;
  const nameY = 182;
  // Services line.
  const ZONE = 46;
  const zoneY = 282;
  const cz = ZONE * 0.6;
  let col = 0;
  let zone = "";
  let marks = "";
  words.forEach((w, i) => {
    if (i) {
      zone += `<tspan fill="${MUTE}"> / </tspan>`;
      col += 3;
    }
    const x0 = X + col * cz;
    const wpx = w.length * cz;
    if (w === active) {
      marks += `<rect x="${x0 - 6}" y="${zoneY - ZONE * 0.86}" width="${wpx + 12}" height="${ZONE * 1.14}" fill="${ACCENT}"/>`;
      zone += `<tspan fill="${BG}">${esc(w)}</tspan>`;
    } else {
      marks += `<rect x="${x0}" y="${zoneY + 9}" width="${wpx}" height="3" fill="${ACCENT}" fill-opacity="0.6"/>`;
      zone += `<tspan fill="${FG}">${esc(w)}</tspan>`;
    }
    col += w.length;
  });
  // Status line: "> " and the phrases, two rows split between phrases.
  const ST = 34;
  const cs = ST * 0.6;
  const stY = 382;
  const LH = 52;
  const runs = phrases.map((p, i) => p + (i < phrases.length - 1 ? " ·" : ""));
  const split = Math.ceil(runs.length / 2);
  const rows = [runs.slice(0, split).join(" "), runs.slice(split).join(" ")];
  const last = rows[rows.length - 1];
  const beamX = X + (2 + last.length) * cs + ST * 0.375;
  const beamY = stY + (rows.length - 1) * LH - ST * 0.94;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${BG}"/>
  <text x="${X}" y="${nameY}" ${MONO} font-size="${NAME}" font-weight="700" fill="${FG}"><tspan fill="${ACCENT}">A</tspan>drian<tspan fill="${ACCENT}">.A</tspan>ntosiak</text>
  ${marks}
  <text x="${X}" y="${zoneY}" ${MONO} font-size="${ZONE}" xml:space="preserve">${zone}</text>
  <text x="${X}" y="${stY}" ${MONO} font-size="${ST}" fill="${MUTE}" xml:space="preserve">&gt; <tspan fill="${INK_2}">${esc(rows[0])}</tspan></text>
  <text x="${X + 2 * cs}" y="${stY + LH}" ${MONO} font-size="${ST}" fill="${INK_2}" xml:space="preserve">${esc(rows[1])}</text>
  <rect x="${beamX}" y="${beamY}" width="${ST * 0.13}" height="${ST * 1.15}" fill="${ACCENT}"/>
  <text x="${X}" y="532" ${MONO} font-size="24" letter-spacing="1" fill="${MUTE}" opacity="0.8">adrianantosiak.pl</text>
</svg>`;
};

const ogCard = (locale) => {
  const t = JSON.parse(readFileSync(resolve(here, "..", "src", "i18n", `${locale}.json`), "utf8"));
  const ai = t.scope.find((s) => s.key === "ai");
  return ogSvg({ words: t.scope.map((s) => s.word), active: ai.word, phrases: ai.phrases });
};

await mkdir(OUT, { recursive: true });

// favicon.svg - raw vector, no rasterization
await writeFile(resolve(OUT, "favicon.svg"), faviconSvg);
console.log("wrote favicon.svg");

// favicon.ico - 32x32 PNG wrapped in ICO container
const png32 = await sharp(Buffer.from(faviconSvg)).resize(32, 32).png().toBuffer();
// ICO = ICONDIR(6) + ICONDIRENTRY(16) + png bytes
const ico = Buffer.alloc(6 + 16 + png32.length);
ico.writeUInt16LE(0, 0);            // reserved
ico.writeUInt16LE(1, 2);            // type = icon
ico.writeUInt16LE(1, 4);            // count
ico.writeUInt8(32, 6);              // width
ico.writeUInt8(32, 7);              // height
ico.writeUInt8(0, 8);               // colors in palette
ico.writeUInt8(0, 9);               // reserved
ico.writeUInt16LE(1, 10);           // planes
ico.writeUInt16LE(32, 12);          // bits per pixel
ico.writeUInt32LE(png32.length, 14);// size of image data
ico.writeUInt32LE(22, 18);          // offset to image data
png32.copy(ico, 22);
await writeFile(resolve(OUT, "favicon.ico"), ico);
console.log("wrote favicon.ico");

// apple-touch-icon.png 180x180
await sharp(Buffer.from(faviconSvg))
  .resize(180, 180)
  .png()
  .toFile(resolve(OUT, "apple-touch-icon.png"));
console.log("wrote apple-touch-icon.png");

// og.png / og-en.png 1200x630
await sharp(Buffer.from(ogCard("pl")))
  .resize(1200, 630)
  .png()
  .toFile(resolve(OUT, "og.png"));
console.log("wrote og.png");

await sharp(Buffer.from(ogCard("en")))
  .resize(1200, 630)
  .png()
  .toFile(resolve(OUT, "og-en.png"));
console.log("wrote og-en.png");

console.log("done");
