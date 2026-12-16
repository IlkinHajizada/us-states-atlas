/** AdSense ad unit ids, one per place on the site. Create the units in AdSense and paste their ids here. */
export const AD_UNITS = {
  state: '',
  games: '',
  street: '',
  about: '',
};
export type AdPlace = keyof typeof AD_UNITS;
