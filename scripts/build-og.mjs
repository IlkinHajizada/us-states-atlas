/**
 * Draws the pictures shown when a page is shared: public/og/<atlas>-<language>.png
 * for each atlas and public/og/<language>.png for the page that lets you choose one.
 * Needs a running dev server: `npm run dev`, then `npm run og`.
 * PW_BROWSER may point at an installed Chromium-based browser.
 */
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import { LOCALES } from '../src/config/locales.ts';
import { ATLAS_IDS } from '../src/atlases/types.ts';
import { pagePath, sitePath } from '../src/i18n/routes.ts';

const SUBTITLE = {
  us: {
    az: '50 ştat, 9 oyun, küçə ipucları',
    en: '50 states, 9 games, street clues',
    tr: '50 eyalet, 9 oyun, sokak ipuçları',
    ru: '50 штатов, 9 игр, подсказки с улиц',
  },
  europe: {
    az: '50 ölkə, 9 oyun, küçə ipucları',
    en: '50 countries, 9 games, street clues',
    tr: '50 ülke, 9 oyun, sokak ipuçları',
    ru: '50 стран, 9 игр, подсказки с улиц',
  },
  site: {
    az: 'ABŞ və Avropa xəritədə, oyunla',
    en: 'The US and Europe, learned by playing',
    tr: 'ABD ve Avrupa, haritada ve oyunla',
    ru: 'США и Европа на карте и в играх',
  },
};

const site = process.env.SITE ?? 'http://localhost:4321';
const executablePath = process.env.PW_BROWSER;
const browser = await chromium.launch(executablePath ? { executablePath } : {});
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, colorScheme: 'light' });

/** Keeps the maps of the open page and sets them on a road sign with a title. */
async function draw(path, subtitle, file) {
  await page.goto(`${site}${path}`, { waitUntil: 'networkidle' });
  await page.evaluate((text) => {
    const maps = [...document.querySelectorAll('main svg.atlas-map')].map((map) => {
      const copy = map.cloneNode(true);
      // Each atlas has its own region colours.
      copy.dataset.atlas = map.closest('[data-atlas]').dataset.atlas;
      return copy;
    });
    for (const map of maps) {
      map.querySelectorAll('.labels, .hit, polygon').forEach((node) => node.remove());
      map.querySelector('.is-selected')?.classList.remove('is-selected');
    }
    const title = document.title.split(' | ').at(-1);
    document.body.innerHTML = `<main class="og"><div><h1></h1><p></p></div><section></section></main>`;
    document.querySelector('.og h1').textContent = title;
    document.querySelector('.og p').textContent = text;
    document.querySelector('.og section').append(...maps);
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
      .og section { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: 40px; min-height: 0 }
      .og svg { width: 100%; height: 100%; min-height: 0 }`;
    document.head.append(style);
  }, subtitle);
  await page.waitForTimeout(400);
  await page.screenshot({ path: fileURLToPath(new URL(`../public/og/${file}.png`, import.meta.url)) });
}

for (const locale of LOCALES) {
  for (const atlas of ATLAS_IDS)
    await draw(pagePath({ atlas, locale }, 'map'), SUBTITLE[atlas][locale], `${atlas}-${locale}`);
  await draw(sitePath(locale, 'home'), SUBTITLE.site[locale], locale);
}
await browser.close();
