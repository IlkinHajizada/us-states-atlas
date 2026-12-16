declare module 'virtual:atlas/facts' {
  const facts: import('../data/types').Facts;
  export default facts;
}
declare module 'virtual:atlas/photos' {
  const photos: Partial<Record<import('../data/types').StateCode, import('../data/photos').PhotoCredit>>;
  export default photos;
}
declare module 'virtual:atlas/texts/*' {
  const texts: import('../i18n/types').DbTexts;
  export default texts;
}
