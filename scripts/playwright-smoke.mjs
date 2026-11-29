import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const URL = process.env.ATLAS_URL || 'http://localhost:5173/';

const consoleErrors = [];
const pageErrors = [];

const browser = await chromium.launch({ headless: true });

try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  page.setDefaultTimeout(15000);

  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => {
    pageErrors.push(err.message);
  });

  await page.goto(URL, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('#landing-enter-explore', { state: 'visible' });
  await page.click('#landing-enter-explore');
  await page.waitForSelector('#landing-overlay', { state: 'hidden' });
  await page.waitForSelector('.atlas-marker');

  // 1. Desktop overflow & year pills
  for (const year of ['1789', '1790', '1791', '1792', 'all']) {
    await page.click(`.year-pill[data-year="${year}"]`);
    const scrollW = await page.evaluate(() => document.documentElement.scrollWidth);
    assert.ok(scrollW <= 1440, `Horizontal overflow in year=${year}: ${scrollW}`);
  }

  // 2. Scale toggle
  await page.click('#toggle-scale');
  assert.equal(await page.getAttribute('#toggle-scale', 'aria-pressed'), 'true');
  await page.click('#toggle-scale');
  assert.equal(await page.getAttribute('#toggle-scale', 'aria-pressed'), 'false');

  // 3. Figure dossier (.figure-folio-header) & Location dossier (.spec-strip + 3D modal)
  await page.click('.year-pill[data-year="1789"]');
  await page.click('#cinema-open-dossier');
  await page.click('.portrait-card >> nth=0');
  await page.waitForSelector('.figure-folio-header');
  await page.click('#back-to-moment');

  await page.click('.tick-btn:has-text("July 14, 1789 (Afternoon)")');
  await page.click('.entity-pill:has-text("The Bastille")');
  await page.waitForSelector('.spec-strip');
  await page.click('#open-3d-btn');
  await page.waitForSelector('#bastille-3d-dialog[open]');
  await page.click('#bastille-3d-dialog button[type="submit"]');

  // 4. Sites & Institutions (.city-gazetteer + category marker sync)
  await page.click('#tab-city');
  await page.waitForSelector('.city-gazetteer');
  await page.click('.filter-pill[data-theme="markets"]');
  const activeMarkers = await page.locator('.atlas-marker.is-active').count();
  assert.equal(activeMarkers, 4, `Expected 4 market markers, got ${activeMarkers}`);

  // 5. Ideas (.ledger-grid)
  await page.click('#tab-ideas');
  await page.waitForSelector('.ledger-grid');

  // 6. Journey (7-chapter 1789-1792, no undefined quotes)
  await page.click('#tab-journey');
  await page.selectOption('#journey-select', 'versailles-to-republic');
  await page.click('.stop-dot:has-text("Stop 3")');
  let panelText = await page.locator('#panel-journey').innerText();
  assert.ok(!panelText.includes('undefined'), 'Journey Stop 3 rendered undefined');
  await page.click('.stop-dot:has-text("Stop 7")');
  panelText = await page.locator('#panel-journey').innerText();
  assert.ok(!panelText.includes('undefined'), 'Journey Stop 7 rendered undefined');

  // 7. Mobile viewport (390x844)
  await page.setViewportSize({ width: 390, height: 844 });
  await page.click('#tab-explore');
  const mobileMetrics = await page.evaluate(() => ({
    scrollW: document.documentElement.scrollWidth,
    mapH: document.querySelector('.map-stage')?.getBoundingClientRect().height || 0
  }));
  assert.ok(mobileMetrics.scrollW <= 390, `Mobile horizontal overflow: ${mobileMetrics.scrollW}`);
  assert.ok(mobileMetrics.mapH >= 260, `Mobile map height too small: ${mobileMetrics.mapH}`);

  assert.equal(consoleErrors.length, 0, `Console errors: ${consoleErrors.join('; ')}`);
  assert.equal(pageErrors.length, 0, `Page errors: ${pageErrors.join('; ')}`);

  console.log('Playwright E2E smoke suite PASSED (desktop 1440x900 + mobile 390x844, 0 errors).');
} finally {
  await browser.close();
}
