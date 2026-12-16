import type { CoverArt } from '@/components/games/art';

export const COVERS: CoverArt = {
  find: ['CO', 'UT', 'WY', 'NE', 'KS', 'NM', 'AZ', 'OK', 'SD', 'TX', 'NV', 'ID'],
  name: ['TX', 'OK', 'LA', 'AR', 'NM', 'KS', 'MS', 'MO'],
  capital: { places: ['NY', 'PA', 'VT', 'MA', 'CT', 'NJ', 'NH'], stars: ['NY', 'PA', 'MA'] },
  shape: 'LA',
  route: {
    view: [60, 170, 540, 190],
    trip: ['CA', 'NV', 'UT', 'CO', 'KS', 'MO'],
    around: ['AZ', 'NM', 'OK', 'NE', 'WY', 'ID', 'OR', 'IA', 'AR', 'TX'],
  },
  sprint: [30, 60, 900, 420],
  mixed: { places: ['FL', 'GA', 'AL', 'SC'], star: 'GA' },
};
