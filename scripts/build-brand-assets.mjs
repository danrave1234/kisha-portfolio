/**
 * Regenerates every derived brand asset from the single source logo.
 *
 *   node scripts/build-brand-assets.mjs
 *
 * Source:  assets/logo-source.png  (transparent, brass mark)
 * Outputs: src/app/icon.png            browser tab icon
 *          src/app/apple-icon.png      iOS home screen (needs a solid bg)
 *          src/app/opengraph-image.png link preview card
 *          public/logo.png             the mark used in the header
 *
 * Re-run this after changing the logo or the name/role text below.
 */
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const SOURCE = "assets/logo-source.png";

// Keep in step with src/content/profile.ts.
const NAME = "Kisha Mae Aluran";
const EYEBROW = "TOURISM MANAGEMENT — CEBU CITY, PHILIPPINES";
const STRAP = "Front desk · Tourism operations · Events · Administration";

const IVORY = "#faf7f2";
const INK = "#1c1c1a";
const SLATE = "#3d3a35";
const MUTED = "#6b6257";
const BRASS = "#97783f";

/** Crop the transparent margin away and return a square, centred mark. */
async function squareMark() {
  const trimmed = await sharp(SOURCE).trim({ threshold: 10 }).toBuffer();
  const { width, height } = await sharp(trimmed).metadata();
  const side = Math.max(width, height);

  return sharp({
    create: {
      width: side,
      height: side,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([
      {
        input: trimmed,
        left: Math.round((side - width) / 2),
        top: Math.round((side - height) / 2),
      },
    ])
    .png()
    .toBuffer();
}

async function main() {
  await mkdir("src/app", { recursive: true });
  await mkdir("public", { recursive: true });

  const mark = await squareMark();

  // Tab icon. A little padding keeps the ring off the edge at 16px.
  await sharp(mark)
    .resize(456, 456, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .extend({
      top: 28,
      bottom: 28,
      left: 28,
      right: 28,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toFile("src/app/icon.png");

  // iOS composites the home screen icon over black, so give it the page colour.
  await sharp(mark)
    .resize(148, 148, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .extend({ top: 16, bottom: 16, left: 16, right: 16, background: IVORY })
    .flatten({ background: IVORY })
    .png()
    .toFile("src/app/apple-icon.png");

  // The mark used beside the name in the header.
  await sharp(mark).resize(256, 256).png().toFile("public/logo.png");

  // Link preview card.
  const card = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="${IVORY}"/>
  <rect x="0" y="0" width="1200" height="6" fill="${BRASS}"/>
  <text x="437" y="212" font-family="Arial, Helvetica, sans-serif" font-size="21" fill="${MUTED}" letter-spacing="3">${EYEBROW}</text>
  <text x="435" y="310" font-family="Georgia, 'Times New Roman', serif" font-size="82" fill="${INK}">${NAME}</text>
  <rect x="437" y="352" width="64" height="2" fill="${BRASS}"/>
  <text x="435" y="416" font-family="Arial, Helvetica, sans-serif" font-size="25" fill="${SLATE}">${STRAP}</text>
</svg>`);

  const logoForCard = await sharp(mark).resize(250, 250).toBuffer();

  await sharp(card)
    .composite([{ input: logoForCard, left: 110, top: 190 }])
    .png()
    .toFile("src/app/opengraph-image.png");

  console.log("wrote src/app/icon.png");
  console.log("wrote src/app/apple-icon.png");
  console.log("wrote src/app/opengraph-image.png");
  console.log("wrote public/logo.png");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
