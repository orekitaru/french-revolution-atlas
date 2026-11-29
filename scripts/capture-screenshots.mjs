import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const tag = process.argv[2] || 'before';
const outDir = path.resolve(
  `C:/Users/Oreki/.gemini/antigravity/brain/8889e127-ba1f-43c0-b91e-956a3ad767e6/screenshots/${tag}`
);
fs.mkdirSync(outDir, { recursive: true });

const URL = process.env.ATLAS_URL || 'http://localhost:5173/';
const browser = await chromium.launch({ headless: true });

try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  page.setDefaultTimeout(10000);

  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(outDir, '01-landing.png') });

  await page.click('#landing-enter-explore');
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(outDir, '02-map-explore.png') });

  await page.click('#cinema-open-dossier');
  await page.waitForTimeout(500);
  await page.click('.portrait-card >> nth=0');
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(outDir, '03-figure.png') });

  await page.click('#tab-journey');
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(outDir, '04-journey.png') });

  await page.click('#tab-ideas');
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(outDir, '05-ideas.png') });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.click('#tab-explore');
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(outDir, '06-mobile.png') });

  console.log(`Captured 6 screenshots in ${outDir}`);
} finally {
  await browser.close();
}
