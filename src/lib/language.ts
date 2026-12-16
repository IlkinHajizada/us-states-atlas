/**
 * Runs on every page: remembers the language the reader chose, and offers the page
 * in the browser's language when nothing was chosen yet. Never redirects.
 */
const KEY = 'us-states-atlas:language';
const hint = document.querySelector<HTMLElement>('[data-language-hint]');
const menu = document.querySelector<HTMLDetailsElement>('.languages');

const remember = (language: string) => {
  try {
    localStorage.setItem(KEY, language);
  } catch {
    // Storage is blocked: the choice lasts for this page only.
  }
};
const remembered = () => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
};

for (const element of document.querySelectorAll<HTMLElement>('[data-language]')) {
  element.addEventListener('click', () => {
    remember(element.dataset['language'] as string);
    hint?.setAttribute('hidden', '');
    // Keeps the chosen state (/abs/#TX) or learning stop (?stop=…) in the other language.
    if (element instanceof HTMLAnchorElement) {
      element.search = location.search;
      element.hash = location.hash;
    }
  });
}

if (hint && !remembered()) {
  const known = navigator.languages.map((tag) => tag.slice(0, 2));
  const current = document.documentElement.lang;
  const wanted = known.includes(current)
    ? undefined
    : known.map((tag) => hint.querySelector<HTMLElement>(`a[data-language="${tag}"]`)).find(Boolean);
  if (wanted) wanted.hidden = hint.hidden = false;
}

document.addEventListener('click', (event) => {
  if (menu?.open && !menu.contains(event.target as Node)) menu.open = false;
});
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !menu?.open) return;
  menu.open = false;
  menu.querySelector('summary')?.focus();
});
