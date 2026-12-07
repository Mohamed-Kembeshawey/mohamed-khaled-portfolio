/**
 * Profile cutout: semantic background removal (not black chroma-key).
 * Black jackets on black/dark backdrops get holes if keyed by color —
 * this uses person segmentation so clothing stays fully opaque.
 *
 * Local-only dependency (not in package.json — breaks Vercel install):
 *   npm i -D @imgly/background-removal-node
 */
import sharp from "sharp";
import fs from "fs";
import path from "path";

let removeBackground;
try {
  ({ removeBackground } = await import("@imgly/background-removal-node"));
} catch {
  console.error(
    "Missing @imgly/background-removal-node. Run:\n  npm i -D @imgly/background-removal-node",
  );
  process.exit(1);
}

const SRC =
  process.argv[2] ||
  "/Users/mohamedkhaled/.cursor/projects/Users-mohamedkhaled-Projects-mohamed-khaled-portfolio/assets/IMG_1785-06b5dc45-c1cd-49c1-9281-2ec40544fa5f.jpg";

const OUT_PRIMARY = "public/profile-v3.png";
const OUT_FALLBACK = "public/profile.png";
const OUT_ALIAS = "public/profile-mk.png";
const SIZE = 900;

if (!fs.existsSync(SRC)) {
  console.error("Source image not found:", SRC);
  process.exit(1);
}

console.log("Removing background (semantic)…", path.basename(SRC));

const blob = await removeBackground(SRC, {
  // Prefer quality over speed for a one-off portfolio asset
  model: "medium",
  output: { format: "image/png", quality: 1 },
});

const cutoutBuf = Buffer.from(await blob.arrayBuffer());

// Mild despeckle only on near-transparent fringe — never touch solid subject pixels
const { data, info } = await sharp(cutoutBuf)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width, height } = info;
const px = Buffer.from(data);

for (let i = 0; i < width * height; i++) {
  const o = i * 4;
  const a = px[o + 3];
  // Keep jacket/hair fully opaque once alpha is strong enough
  if (a >= 200) {
    px[o + 3] = 255;
  } else if (a < 24) {
    // Clear weak fringe noise outside the subject
    px[o] = px[o + 1] = px[o + 2] = px[o + 3] = 0;
  }
}

const cleaned = await sharp(px, {
  raw: { width, height, channels: 4 },
})
  .png()
  .toBuffer();

const trimmed = await sharp(cleaned).trim({ threshold: 8 }).png().toBuffer();
const meta = await sharp(trimmed).metadata();
const scale = Math.min(
  (SIZE * 0.96) / meta.width,
  (SIZE * 0.96) / meta.height,
);
const nw = Math.round(meta.width * scale);
const nh = Math.round(meta.height * scale);
const resized = await sharp(trimmed).resize(nw, nh).png().toBuffer();
const left = Math.round((SIZE - nw) / 2);

const framed = await sharp({
  create: {
    width: SIZE,
    height: SIZE,
    channels: 4,
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  },
})
  .composite([{ input: resized, left, top: 0 }])
  .png()
  .toBuffer();

fs.writeFileSync(OUT_PRIMARY, framed);
fs.writeFileSync(OUT_FALLBACK, framed);
fs.writeFileSync(OUT_ALIAS, framed);
console.log("wrote", OUT_PRIMARY, OUT_FALLBACK, OUT_ALIAS, { nw, nh });
