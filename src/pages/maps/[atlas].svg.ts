import type { APIRoute } from 'astro';
import { ATLAS_IDS, type AtlasId } from '@/atlases/types';
import europe from '@/atlases/europe/shapes.json';
import us from '@/atlases/us/shapes.json';

const SHAPES: Record<AtlasId, Record<string, string>> = { us, europe };

export const getStaticPaths = () => ATLAS_IDS.map((atlas) => ({ params: { atlas } }));

/** One file with every outline of an atlas, shared by all its maps: <use href="/maps/us.svg#TX">. */
export const GET: APIRoute = ({ params }) => {
  const paths = Object.entries(SHAPES[params['atlas'] as AtlasId])
    .map(([code, d]) => `<path id="${code}" vector-effect="non-scaling-stroke" d="${d}"/>`)
    .join('');
  return new Response(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1060 810" fill="#8db5a5" stroke="#fff">${paths}</svg>`,
    { headers: { 'Content-Type': 'image/svg+xml' } },
  );
};
