import type { APIRoute } from 'astro';
import shapes from '@/data/shapes.json';

/** One file with every state's outline, shared by all maps: <use href="/us-map.svg#TX">. */
export const GET: APIRoute = () => {
  const paths = Object.entries(shapes)
    .map(([code, d]) => `<path id="${code}" vector-effect="non-scaling-stroke" d="${d}"/>`)
    .join('');
  return new Response(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 975 610" fill="#8db5a5" stroke="#fff">${paths}</svg>`,
    { headers: { 'Content-Type': 'image/svg+xml' } },
  );
};
