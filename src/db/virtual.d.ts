declare module 'virtual:atlas/*/facts' {
  const facts: import('../atlases/types').Facts;
  export default facts;
}
declare module 'virtual:atlas/*/photos' {
  const photos: Partial<Record<import('../atlases/types').PlaceCode, import('../lib/photos').PhotoCredit>>;
  export default photos;
}
declare module 'virtual:atlas/us/texts/*' {
  const texts: import('../i18n/types').DbTexts;
  export default texts;
}
declare module 'virtual:atlas/europe/texts/*' {
  const texts: import('../i18n/types').DbTexts;
  export default texts;
}
