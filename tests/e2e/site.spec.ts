import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { LOCALES, type Locale } from '../../src/config/locales';
import { openDb } from '../../src/db/connection';
import { readFacts } from '../../src/db/queries';

const PAGES = [
  '/',
  '/statlar/',
  '/statlar/texas/',
  '/statlar/rhode-island/',
  '/oyrenme-yolu/',
  '/oyunlar/',
  '/oyunlar/haradayam/',
  '/kuce-ipuclari/',
  '/abs-haqqinda/',
  '/nomrelerim/',
  '/menbeler/',
  '/mexfilik/',
];

/** The site's name and the button that starts a game. */
const WORDS: Record<Locale, { name: string; start: string }> = {
  az: { name: 'ABŞ yol atlası', start: 'Başla' },
  en: { name: 'US Road Atlas', start: 'Start' },
  tr: { name: 'ABD yol atlası', start: 'Başla' },
  ru: { name: 'Дорожный атлас США', start: 'Начать' },
};

const db = openDb();
const { states: STATES } = readFacts(db);
db.close();
const CODES = Object.keys(STATES) as (keyof typeof STATES)[];
const codeOf = (name: string) => CODES.find((code) => STATES[code].name === name);

/** Fails the test on script errors and on files that do not load. */
function watch(page: Page) {
  const problems: string[] = [];
  page.on('pageerror', (error) => problems.push(error.message));
  page.on('console', (message) => message.type() === 'error' && problems.push(message.text()));
  page.on('response', (r) => r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`));
  return problems;
}

/** Clicks a state on the map. Dispatched on the shape, since boxes of neighbours overlap. */
const pick = (page: Page, code: string) =>
  page.locator(`.map .state[data-code="${code}"]`).dispatchEvent('click');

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
      expect(await page.title()).toContain(WORDS[locale].name);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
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
  await page.goto('/');
  await expect(page.locator('astro-island[ssr]')).toHaveCount(0);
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
  await expect(page).toHaveURL('/statlar/arizona/');
});

test('finding all states of a learning stop closes it and earns plates', async ({ page }) => {
  await page.goto('/oyrenme-yolu/');
  await expect(page.locator('astro-island[ssr]')).toHaveCount(0);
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
  await page.goto('/nomrelerim/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('4 nömrə səndədir, 46 qalıb');
  await expect(page.locator('[data-plate-count]')).toHaveText('4');
});

const QUIZZES: [path: string, locale: Locale][] = [
  ['/oyunlar/stati-tap/', 'az'],
  ['/oyunlar/adini-de/', 'az'],
  ['/oyunlar/paytaxtlar/', 'az'],
  ['/oyunlar/siluet/', 'az'],
  ['/oyunlar/qarisiq/', 'az'],
  ['/oyunlar/viktorina/', 'az'],
  ['/oyunlar/haradayam/', 'az'],
  ['/en/games/where-am-i/', 'en'],
  ['/tr/oyunlar/karisik/', 'tr'],
  ['/ru/igry/viktorina/', 'ru'],
];
for (const [path, locale] of QUIZZES) {
  test(`${path} can be played to the end`, async ({ page }) => {
    const problems = watch(page);
    await page.goto(path);
    await expect(page.locator('astro-island[ssr]')).toHaveCount(0);
    await page.getByRole('button', { name: WORDS[locale].start }).click();
    for (let i = 0; i < 10; i++) {
      await expect(page.locator('.stats')).toContainText(`${i + 1} / 10`);
      const next = page.locator('.feedback .btn');
      const option = page.locator('.options button').first();
      if (await option.isVisible()) await option.click();
      else {
        for (const guess of ['KS', 'ME', 'NV']) {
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
  await page.goto('/oyunlar/yol-qur/');
  await expect(page.locator('astro-island[ssr]')).toHaveCount(0);
  await page.waitForTimeout(100); // the random route replaces the first one
  const from = codeOf(((await page.locator('.ask h2').textContent()) ?? '').split(' → ')[0] ?? '');
  await pick(page, 'HI');
  await expect(page.locator('.feedback')).toContainText('həmsərhəd deyil');
  expect(from).toBeTruthy();
});

test('the typing game accepts names in both languages', async ({ page }) => {
  await page.goto('/oyunlar/50-stat/');
  await expect(page.locator('astro-island[ssr]')).toHaveCount(0);
  const input = page.getByLabel('Ştatın adı');
  await input.fill('Texas');
  await input.fill('Nyu-York');
  await expect(page.locator('.ask h2')).toHaveText('2 / 50');
  await page.getByRole('button', { name: 'Bitir və qalanları göstər' }).click();
  await expect(page.locator('.ask')).toContainText('Yadından çıxanlar');
});

test('the street detector narrows the map down', async ({ page }) => {
  await page.goto('/kuce-ipuclari/');
  await expect(page.locator('astro-island[ssr]')).toHaveCount(0);
  await page.getByRole('button', { name: /Dirəyin dibində 3 sarı zolaq/ }).click();
  await expect(page.locator('.matches')).toContainText('2 ştat uyğundur');
  await page.getByRole('button', { name: 'Yol', exact: true }).click();
  await page.getByRole('button', { name: /Sarı xətlərin arasında qara zolaq/ }).click();
  await expect(page.locator('.matches a')).toHaveText('California');
});

test('the language menu opens the same page and remembers the choice', async ({ page }) => {
  await page.goto('/statlar/texas/');
  // The test browser is in English, so the page offers its English version.
  const hint = page.locator('[data-language-hint]');
  await expect(hint.getByRole('link')).toHaveText('This page is available in English');
  await page.locator('.languages summary').click();
  await page.locator('.languages').getByRole('link', { name: 'Русский' }).click();
  await expect(page).toHaveURL('/ru/shtaty/texas/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Texas');
  await page.goto('/');
  await expect(page.locator('.languages summary')).toBeVisible();
  await expect(hint).toBeHidden();
});

test('the language menu keeps the state chosen on the map', async ({ page }) => {
  await page.goto('/#UT');
  await expect(page.locator('#kart h2')).toContainText('Utah');
  await page.locator('.languages summary').click();
  await page.locator('.languages').getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL('/en/#UT');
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
