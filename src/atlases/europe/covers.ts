import type { CoverArt } from '@/components/games/art';

export const COVERS: CoverArt = {
  find: ['CZ', 'DE', 'PL', 'SK', 'AT', 'HU', 'SI', 'CH', 'HR'],
  name: ['ES', 'PT', 'FR'],
  capital: { places: ['SE', 'NO', 'FI', 'DK', 'EE', 'LV', 'LT'], stars: ['SE', 'NO', 'FI'] },
  shape: 'IT',
  route: {
    view: [150, 300, 480, 169],
    trip: ['FR', 'DE', 'PL', 'LT'],
    around: ['ES', 'BE', 'NL', 'LU', 'CH', 'IT', 'AT', 'CZ', 'SK', 'DK', 'BY', 'LV', 'UA', 'GB', 'HU'],
  },
  sprint: [40, 60, 900, 420],
  mixed: { places: ['RO', 'BG', 'RS', 'HU'], star: 'RO' },
};
