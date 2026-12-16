/**
 * Draws public/og/<language>.png, the picture shown when a page is shared.
 * Needs a running dev server: `npm run dev`, then `npm run og`.
 * PW_BROWSER may point at an installed Chromium-based browser.
 */
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import { DEFAULT_LOCALE, LOCALES } from '../src/config/locales.ts';

const SUBTITLE = {
  az: '50 ştat, 9 oyun, küçə ipucları',
  en: '50 states, 9 games, street clues',
  tr: '50 eyalet, 9 oyun, sokak ipuçları',
  ru: '50 штатов, 9 игр, подсказки с улиц',
};

const site = process.env.SITE ?? 'http://localhost:4321';
const executablePath = process.env.PW_BROWSER;
const browser = await chromium.launch(executablePath ? { executablePath } : {});
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, colorScheme: 'light' });
for (const locale of LOCALES) {
  await page.goto(`${site}/${locale === DEFAULT_LOCALE ? '' : `${locale}/`}`, { waitUntil: 'networkidle' });
  await page.waitForSelector('svg.us .state');
  await page.evaluate((subtitle) => {
    const map = document.querySelector('svg.us').cloneNode(true);
    map.querySelectorAll('.labels, .hit, polygon').forEach((node) => node.remove());
    map.querySelector('.is-selected')?.classList.remove('is-selected');
    const title = document.querySelector('.brand').textContent.trim();
    document.body.innerHTML = `<main class="og"><div><h1>${title}</h1><p>${subtitle}</p></div></main>`;
    document.querySelector('.og').append(map);
    const style = document.createElement('style');
    style.textContent = `
      astro-dev-toolbar { display: none }
      body { margin: 0; background: var(--sign) }
      .og { box-sizing: border-box; width: 1200px; height: 630px; margin: 0; padding: 44px 56px;
        border: 10px solid #fff; outline: 14px solid var(--sign); outline-offset: -24px; border-radius: 44px;
        color: #fff; display: grid; grid-template-rows: auto minmax(0, 1fr); gap: 10px }
      .og div { display: grid; gap: 10px }
      .og h1 { margin: 0; font-size: 66px; line-height: 1 }
      .og p { margin: 0; font-size: 30px; font-weight: 700; line-height: 1.2; color: var(--yellow) }
      .og svg { width: 100%; height: 100%; min-height: 0 }`;
    document.head.append(style);
  }, SUBTITLE[locale]);
  await page.waitForTimeout(400);
  await page.screenshot({ path: fileURLToPath(new URL(`../public/og/${locale}.png`, import.meta.url)) });
}
await browser.close();
