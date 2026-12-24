import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { LOCALES, type Locale } from '../../src/config/locales';
import { openDb } from '../../src/db/connection';
import { readFacts, readTexts } from '../../src/db/queries';

/** Sections whose address is the same word in both atlases. */
const SECTIONS = [
  'oyrenme-yolu',
  'oyunlar',
  'oyunlar/haradayam',
  'kuce-ipuclari',
  'haqqinda',
  'nomrelerim',
  'menbeler',
];
const PAGES = [
  '/',
  '/mexfilik/',
  '/abs/',
  '/abs/statlar/',
  '/abs/statlar/texas/',
  '/abs/statlar/rhode-island/',
  ...SECTIONS.map((section) => `/abs/${section}/`),
  '/avropa/',
  '/avropa/olkeler/',
  '/avropa/olkeler/azerbaijan/',
  '/avropa/olkeler/vatican-city/',
  ...SECTIONS.map((section) => `/avropa/${section}/`),
];

/** The site's name and the button that starts a game. */
const WORDS: Record<Locale, { names: RegExp; start: string }> = {
  az: { names: /(^|\| )(ABŞ |Avropa )?yol atlası$/i, start: 'Başla' },
  en: { names: /(US|Europe|European|\|) Road Atlas/, start: 'Start' },
  tr: { names: /yol atlası/i, start: 'Başla' },
  ru: { names: /Дорожный атлас/, start: 'Начать' },
};

const db = openDb();
const { places: STATES } = readFacts(db, 'us');
const { places: COUNTRIES } = readTexts(db, 'europe', 'az');
db.close();
type Code = keyof typeof STATES;
const CODES = Object.keys(STATES) as Code[];
const codeOf = (name: string) => CODES.find((code) => STATES[code].name === name);
const countryOf = (name: string) =>
  (Object.keys(COUNTRIES) as Code[]).find((code) => COUNTRIES[code].name === name);

/** Fails the test on script errors and on files that do not load. */
function watch(page: Page) {
  const problems: string[] = [];
  page.on('pageerror', (error) => problems.push(error.message));
  page.on('console', (message) => message.type() === 'error' && problems.push(message.text()));
  page.on('response', (r) => r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`));
  return problems;
}

/** Waits until the page answers to touches: its scripts and its texts have arrived. */
async function ready(page: Page) {
  await page.waitForLoadState('networkidle');
  await expect(page.locator('astro-island[ssr]')).toHaveCount(0);
}

/** Sets the size of ordinary text, 16 by default. The Android app passes on the phone's setting the same way. */
async function setTextSize(page: Page, standard: number) {
  const session = await page.context().newCDPSession(page);
  await session.send('Page.setFontSizes', { fontSizes: { standard } });
}

/** How far the page is wider than the screen. */
const overflow = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

/** Clicks a place on the map. Dispatched on the shape, since boxes of neighbours overlap. */
const pick = (page: Page, code: string) =>
  page.locator(`.map .place[data-code="${code}"]`).dispatchEvent('click');

for (const path of PAGES) {
  for (const locale of LOCALES) {
    test(`${path} in ${locale} loads cleanly and fits the screen`, async ({ page }) => {
      const problems = watch(page);
      await page.goto(path);
      const address = await page.locator(`link[rel="alternate"][hreflang="${locale}"]`).getAttribute('href');
      await page.goto(new URL(address ?? '').pathname);
      await page.waitForLoadState('networkidle');
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      await expect(page.locator('h1')).toHaveCount(1);
      expect(await page.title()).toMatch(WORDS[locale].names);
      expect(await overflow(page)).toBeLessThanOrEqual(0);
      await setTextSize(page, 32);
      expect(await overflow(page), 'with text twice as large').toBeLessThanOrEqual(0);
      expect(problems).toEqual([]);
    });
  }
}

for (const path of PAGES) {
  for (const colorScheme of ['light', 'dark'] as const) {
    test(`${path} has no accessibility errors in ${colorScheme} mode`, async ({ page }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.goto(path);
      await page.waitForLoadState('networkidle');
      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
        .analyze();
      const summary = violations.flatMap((v) =>
        v.nodes.map((n) => `${v.id}: ${n.target} ${n.any[0]?.message ?? ''}`),
      );
      expect(summary).toEqual([]);
    });
  }
}

test('the live map shows a state’s card, finds by search and links to its page', async ({ page }) => {
  await page.goto('/abs/');
  await ready(page);
  await pick(page, 'TX');
  await expect(page.locator('#kart h2')).toContainText('Texas');
  await page.getByLabel('Ştat, paytaxt və ya şəhər axtar').fill('Kolorado');
  await expect(page.locator('#kart h2')).toContainText('Colorado');
  for (const layer of ['Saat indi', 'Əhali', 'Necə böyüyüb', 'Görməli yerlər']) {
    await page.getByRole('button', { name: layer }).click();
  }
  await expect(page.locator('#kart h2')).toContainText('Böyük Kanyon');
  await page.getByRole('button', { name: 'Arizona kartını aç' }).click();
  await page.getByRole('link', { name: 'Ştatın tam səhifəsi' }).click();
  await expect(page).toHaveURL('/abs/statlar/arizona/');
});

test('larger text does not grow inside plates, maps and other drawings', async ({ page }) => {
  const sizes = (...selectors: string[]) =>
    page.evaluate(
      (list) => list.map((selector) => getComputedStyle(document.querySelector(selector)!).fontSize),
      selectors,
    );
  for (const [path, text, ...drawings] of [
    ['/abs/#AL', '.facts dd', '.plate span', '.plate b', '.plate small', '.atlas-map text'],
    ['/avropa/olkeler/azerbaijan/', '.facts dd', '.plate b', '.marker text', '.blurred-plate b'],
  ] as const) {
    await page.goto(path);
    await expect(page.locator('.card .plate')).toBeVisible();
    const before = await sizes(...drawings);
    await setTextSize(page, 32);
    expect(await sizes(text)).toEqual(['32px']);
    expect(await sizes(...drawings)).toEqual(before);
    await setTextSize(page, 16);
  }
});

test('finding all states of a learning stop closes it and earns plates', async ({ page }) => {
  await page.goto('/abs/oyrenme-yolu/');
  await ready(page);
  await page.locator('.stops button').nth(6).click();
  await page.getByRole('link', { name: 'Birbaşa yoxlamaya keç' }).click();
  for (let i = 0; i < 8; i++) {
    await expect(page.locator('.stats')).toContainText(`${i + 1} / 8`);
    const heading = (await page.locator('.ask h2').textContent()) ?? '';
    const place = codeOf(heading);
    if (place) await pick(page, place);
    else {
      const asked = codeOf(heading.replace(/ ştatının.*$/, ''));
      if (!asked) throw new Error(heading);
      await page.getByRole('button', { name: STATES[asked].capital, exact: true }).click();
    }
    await page.locator('.feedback .btn').click();
  }
  await expect(page.locator('.score')).toHaveText('8 / 8');
  await expect(page.locator('.result')).toContainText('«Cənub-Qərb» dayanacağı bağlandı');
  await page.goto('/abs/nomrelerim/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('4 nömrə səndədir, 46 qalıb');
  await expect(page.locator('[data-plate-count]')).toHaveText('4');
});

const QUIZZES: [path: string, locale: Locale][] = [
  ['/abs/oyunlar/stati-tap/', 'az'],
  ['/abs/oyunlar/adini-de/', 'az'],
  ['/abs/oyunlar/paytaxtlar/', 'az'],
  ['/abs/oyunlar/siluet/', 'az'],
  ['/abs/oyunlar/qarisiq/', 'az'],
  ['/abs/oyunlar/viktorina/', 'az'],
  ['/abs/oyunlar/haradayam/', 'az'],
  ['/en/usa/games/where-am-i/', 'en'],
  ['/tr/abd/oyunlar/karisik/', 'tr'],
  ['/ru/ssha/igry/viktorina/', 'ru'],
  ['/avropa/oyunlar/olkeni-tap/', 'az'],
  ['/avropa/oyunlar/haradayam/', 'az'],
  ['/avropa/oyunlar/siluet/', 'az'],
  ['/en/europe/games/mixed/', 'en'],
  ['/tr/avrupa/oyunlar/baskentler/', 'tr'],
  ['/ru/evropa/igry/viktorina/', 'ru'],
];
for (const [path, locale] of QUIZZES) {
  test(`${path} can be played to the end`, async ({ page }) => {
    const problems = watch(page);
    await page.goto(path);
    await ready(page);
    await page.getByRole('button', { name: WORDS[locale].start }).click();
    for (let i = 0; i < 10; i++) {
      await expect(page.locator('.stats')).toContainText(`${i + 1} / 10`);
      const next = page.locator('.feedback .btn');
      const option = page.locator('.options button').first();
      if (await option.isVisible()) await option.click();
      else {
        for (const guess of path.match(/avropa|europe|avrupa|evropa/)
          ? ['DE', 'IS', 'TR']
          : ['KS', 'ME', 'NV']) {
          if (await next.isVisible()) break;
          await pick(page, guess);
        }
      }
      await next.click();
    }
    await expect(page.locator('.score')).toBeVisible();
    expect(problems).toEqual([]);
  });
}

test('building a route accepts only neighbours', async ({ page }) => {
  await page.goto('/abs/oyunlar/yol-qur/');
  await ready(page);
  await page.waitForTimeout(100); // the random route replaces the first one
  const from = codeOf(((await page.locator('.ask h2').textContent()) ?? '').split(' → ')[0] ?? '');
  await pick(page, 'HI');
  await expect(page.locator('.feedback')).toContainText('həmsərhəd deyil');
  expect(from).toBeTruthy();
});

test('the typing game accepts names in both languages', async ({ page }) => {
  await page.goto('/abs/oyunlar/50-stat/');
  await ready(page);
  const input = page.getByLabel('Ştatın adı');
  await input.fill('Texas');
  await input.fill('Nyu-York');
  await expect(page.locator('.ask h2')).toHaveText('2 / 50');
  await page.getByRole('button', { name: 'Bitir və qalanları göstər' }).click();
  await expect(page.locator('.ask')).toContainText('Yadından çıxanlar');
});

test('the street detector narrows the map down', async ({ page }) => {
  await page.goto('/abs/kuce-ipuclari/');
  await ready(page);
  await page.getByRole('button', { name: /Dirəyin dibində 3 sarı zolaq/ }).click();
  await expect(page.locator('.matches')).toContainText('2 ştat uyğundur');
  await page.getByRole('button', { name: 'Yol', exact: true }).click();
  await page.getByRole('button', { name: /Sarı xətlərin arasında qara zolaq/ }).click();
  await expect(page.locator('.matches a')).toHaveText('California');
});

test('the language menu opens the same page and remembers the choice', async ({ page }) => {
  await page.goto('/abs/statlar/texas/');
  // The test browser is in English, so the page offers its English version.
  const hint = page.locator('[data-language-hint]');
  await expect(hint.getByRole('link')).toHaveText('This page is available in English');
  await page.locator('.languages summary').click();
  await page.locator('.languages').getByRole('link', { name: 'Русский' }).click();
  await expect(page).toHaveURL('/ru/ssha/shtaty/texas/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Texas');
  await page.goto('/');
  await expect(page.locator('.languages summary')).toBeVisible();
  await expect(hint).toBeHidden();
});

test('the language menu keeps the state chosen on the map', async ({ page }) => {
  await page.goto('/abs/#UT');
  await expect(page.locator('#kart h2')).toContainText('Utah');
  await page.locator('.languages summary').click();
  await page.locator('.languages').getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL('/en/usa/#UT');
  await expect(page.locator('#kart h2')).toContainText('Utah');
});

test('an unknown address gets the 404 page in every language', async ({ page }) => {
  const response = await page.goto('/yoxdur/');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('404');
  await expect(page.locator('main')).toContainText('Bu yol heç yerə çıxmır');
  for (const home of ['/', '/en/', '/tr/', '/ru/']) {
    await expect(page.locator(`main a[href="${home}"]`)).toBeVisible();
  }
});

test('the chooser and the header lead to the other atlas, each with its own plates', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() =>
    localStorage.setItem('us-states-atlas:v1', '{"states":{"TX":{"place":true,"capital":true}}}'),
  );
  await page.reload();
  await expect(page.locator('[data-plates="us"]')).toHaveText('1');
  await expect(page.locator('[data-plates="europe"]')).toHaveText('0');
  await page.locator('main').getByRole('link', { name: 'ABŞ' }).click();
  await expect(page).toHaveURL('/abs/');
  await expect(page.locator('[data-plate-count]')).toHaveText('1');
  await page.getByRole('link', { name: 'Küçədə tanı' }).click();
  await page.locator('.atlases').getByRole('link', { name: 'Avropa' }).click();
  await expect(page).toHaveURL('/avropa/kuce-ipuclari/');
  await expect(page.locator('[data-plate-count]')).toHaveText('0');
});

test('the map of Europe opens cards, tiny countries included', async ({ page }) => {
  await page.goto('/avropa/');
  await ready(page);
  await page.locator('.map .dot[data-code="SM"] circle').first().click({ force: true });
  await expect(page.locator('#kart h2')).toContainText('San-Marino');
  await page.getByLabel('Ölkə, paytaxt və ya şəhər axtar').fill('Praqa');
  await expect(page.locator('#kart h2')).toContainText('Çexiya');
  await page.getByRole('button', { name: 'Aİ necə böyüyüb' }).click();
  await expect(page.locator('.map')).toBeVisible();
  await expect(page.locator('main')).toContainText('Avropa İttifaqında 27 ölkə');
  await page.getByRole('link', { name: 'Ölkənin tam səhifəsi' }).click();
  await expect(page).toHaveURL('/avropa/olkeler/czechia/');
});

test('a European learning stop can be closed', async ({ page }) => {
  await page.goto('/avropa/oyrenme-yolu/');
  await ready(page);
  await page.locator('.stops button').nth(4).click();
  await page.getByRole('link', { name: 'Birbaşa yoxlamaya keç' }).click();
  for (let i = 0; i < 8; i++) {
    await expect(page.locator('.stats')).toContainText(`${i + 1} / 8`);
    const heading = (await page.locator('.ask h2').textContent()) ?? '';
    const place = countryOf(heading);
    if (place) await pick(page, place);
    else {
      const asked = countryOf(heading.replace(/^.*: |\?$/g, ''));
      if (!asked) throw new Error(heading);
      await page.getByRole('button', { name: COUNTRIES[asked].capital, exact: true }).click();
    }
    await page.locator('.feedback .btn').click();
  }
  await expect(page.locator('.score')).toHaveText('8 / 8');
  await expect(page.locator('[data-plate-count]')).toHaveText('4');
});

test('the code finder knows phone numbers, domains and plates', async ({ page }) => {
  await page.goto('/avropa/haqqinda/');
  const finder = page.locator('.finder');
  await finder.scrollIntoViewIfNeeded();
  await expect(page.locator('astro-island[ssr]:has(.finder)')).toHaveCount(0);
  for (const [code, country] of [
    ['+994 50', 'Azərbaycan'],
    ['.ch', 'İsveçrə'],
    ['RSM', 'San-Marino'],
  ] as const) {
    await finder.getByRole('textbox').fill(code);
    await expect(finder.getByRole('link')).toHaveText(country);
  }
});

test('the European street detector and its badges', async ({ page }) => {
  await page.goto('/avropa/kuce-ipuclari/');
  await ready(page);
  await page.getByRole('button', { name: /Õ/ }).first().click();
  await expect(page.locator('.matches')).toContainText('Portuqaliya');
  await page.getByRole('button', { name: 'Təbiət', exact: true }).click();
  await page.getByRole('button', { name: /Ağcaqayın meşəsi/ }).click();
  await expect(page.locator('.matches')).toContainText('1 ölkə uyğundur');
  await expect(page.locator('.matches')).toContainText('Estoniya');
  await page.goto('/en/europe/countries/poland/');
  await expect(page.locator('.badge').first()).toHaveText('Only here');
});
