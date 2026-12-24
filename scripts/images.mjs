// Writes the generated images: smaller copies for srcset (static/img/<width>/) and social preview cards (static/og/).
// Run after adding or replacing an image, or renaming a project. Playwright is not a dependency of the site:
//   npm install --no-save playwright && npx playwright install chromium && node scripts/images.mjs
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname } from "node:path";
import { imageSizes, variantWidths } from "../lib/imageSizes.ts";
import { projects, sideProjects } from "../lib/site.ts";

const { chromium } = createRequire(import.meta.url)("playwright");
const root = new URL("../static", import.meta.url).pathname;
const MIME = { webp: "image/webp", woff2: "font/woff2" };
// Fine texture (grass, water) makes a file large without looking better; such photos get a lower quality.
const QUALITY = { "/me_coast.webp": 0.62 };
const dataUrl = async (path) => `data:${MIME[path.split(".").pop()]};base64,${(await readFile(root + path)).toString("base64")}`;
async function save(path, bytes) {
  await mkdir(dirname(root + path), { recursive: true });
  await writeFile(root + path, bytes);
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });

for (const [src, [width, height]] of Object.entries(imageSizes)) {
  if (!src.endsWith(".webp")) continue;
  for (const w of variantWidths(width)) {
    const out = await page.evaluate(async ({ url, w, h, quality }) => {
      const img = new Image();
      img.src = url;
      await img.decode();
      const canvas = Object.assign(document.createElement("canvas"), { width: w, height: h });
      const ctx = canvas.getContext("2d");
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, 0, 0, w, h);
      return canvas.toDataURL("image/webp", quality).split(",")[1];
    }, { url: await dataUrl(src), w, h: Math.round(height * w / width), quality: QUALITY[src] ?? 0.82 });
    await save(`/img/${w}${src}`, Buffer.from(out, "base64"));
  }
}

const cards = [
  { name: "work", title: "Work.", line: "Projects, apps & open source", image: projects[0].images[0] },
  { name: "about", title: "About me.", line: "Software engineer in Stuttgart", image: "/me_square.webp" },
  ...projects.map((p) => ({ name: p.slug, title: p.title, line: p.summary, image: p.images[0] })),
  ...sideProjects.map((p) => ({ name: p.slug, title: p.title, line: p.tagline, image: p.images?.[0] ?? p.icon })),
];
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const [display, serif] = await Promise.all(["/fonts/ClashDisplay-Variable.woff2", "/fonts/Zodiak-VariableItalic.woff2"].map(dataUrl));
for (const { name, title, line, image } of cards) {
  const [w, h] = imageSizes[image];
  const portrait = h > w;
  await page.setContent(`<style>
    @font-face { font-family: Clash; src: url(${display}); font-weight: 200 700 }
    @font-face { font-family: Zodiak; src: url(${serif}); font-weight: 100 900 }
    body { margin: 0; width: 1200px; height: 630px; box-sizing: border-box; padding: 64px; display: flex; gap: 56px; align-items: center; background: #f2ede2; color: #17140e; overflow: hidden }
    div { flex: 1; min-width: 0; height: 100%; display: flex; flex-direction: column }
    h1 { font: 600 72px/1 Clash; letter-spacing: -.02em; text-transform: uppercase; margin: auto 0 24px }
    p { font: 500 30px/1.35 Zodiak; color: #1e3b2c; margin: 0 0 auto }
    span { font: 600 26px Clash; text-transform: uppercase }
    img { width: ${portrait ? 330 : 540}px; height: ${portrait ? 490 : Math.round(540 * h / w)}px; object-fit: cover; object-position: top; border: 3px solid #17140e; box-shadow: 14px 14px 0 #1e3b2c }
  </style><div><h1>${esc(title)}</h1><p>${esc(line)}</p><span>Robin Rehbein.</span></div><img src="${await dataUrl(image)}">`);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await document.images[0].decode();
    // Long words shrink until they fit their column.
    const h1 = document.querySelector("h1");
    for (let size = 72; h1.scrollWidth > h1.clientWidth && size > 30; size -= 2) h1.style.fontSize = `${size}px`;
  });
  await save(`/og/${name}.jpg`, await page.screenshot({ type: "jpeg", quality: 85 }));
}
await browser.close();
