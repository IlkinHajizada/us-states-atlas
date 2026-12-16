/**
 * Draws public/og.png, the picture shown when the site is shared.
 * Needs a running dev server: `npm run dev`, then `npm run og`.
 * PW_BROWSER may point at an installed Chromium-based browser.
 */
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const site = process.env.SITE ?? 'http://localhost:4321';
const executablePath = process.env.PW_BROWSER;
const browser = await chromium.launch(executablePath ? { executablePath } : {});
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, colorScheme: 'light' });
await page.goto(site, { waitUntil: 'networkidle' });
await page.waitForSelector('svg.us .state');
await page.evaluate(() => {
  const map = document.querySelector('svg.us').cloneNode(true);
  map.querySelectorAll('.labels, .hit, polygon').forEach((node) => node.remove());
  map.querySelector('.is-selected')?.classList.remove('is-selected');
  const title = document.querySelector('.brand').textContent.trim();
  document.body.innerHTML = `<main class="og"><div><h1>${title}</h1><p>50 ştat, 9 oyun, küçə ipucları</p></div></main>`;
  document.querySelector('.og').append(map);
  const style = document.createElement('style');
  style.textContent = `
    astro-dev-toolbar { display: none }
    body { margin: 0; background: var(--sign) }
    .og { box-sizing: border-box; width: 1200px; height: 630px; margin: 0; padding: 44px 56px;
      border: 10px solid #fff; outline: 14px solid var(--sign); outline-offset: -24px; border-radius: 44px;
      color: #fff; display: grid; grid-template-rows: auto 1fr; gap: 10px }
    .og div { display: flex; align-items: baseline; justify-content: space-between }
    .og h1 { margin: 0; font-size: 66px; line-height: 1 }
    .og p { margin: 0; font-size: 30px; font-weight: 700; color: var(--yellow) }
    .og svg { width: 100%; height: 440px }`;
  document.head.append(style);
});
await page.waitForTimeout(400);
await page.screenshot({ path: fileURLToPath(new URL('../public/og.png', import.meta.url)) });
await browser.close();
