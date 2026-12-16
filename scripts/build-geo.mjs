/**
 * Builds the map data from us-atlas (US Census Bureau boundaries, already projected to 975×610).
 * Run `npm run geo` after changing a capital's or a landmark's coordinates.
 *
 * Writes src/data/geo.json (boxes, centres, neighbours, capitals),
 *        src/data/shapes.json (outlines) and src/data/sight-points.json.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { geoAlbersUsa, geoPath } from 'd3-geo';
import { feature, neighbors } from 'topojson-client';
import { SIGHTS } from '../src/data/sights.ts';
import { CODES, STATES } from '../src/data/states.ts';

const require = createRequire(import.meta.url);
const topology = JSON.parse(readFileSync(require.resolve('us-atlas/states-albers-10m.json'), 'utf8'));
const { geometries } = topology.objects.states;
const { features } = feature(topology, topology.objects.states);
const adjacent = neighbors(geometries);

const codeByName = Object.fromEntries(CODES.map((code) => [STATES[code].name, code]));
codeByName['District of Columbia'] = 'DC';
const codes = geometries.map(({ properties: { name } }) => {
  const code = codeByName[name];
  if (!code) throw new Error(`Unknown state: ${name}`);
  return code;
});

const outline = geoPath().digits(1);
const project = geoAlbersUsa().scale(1300).translate([487.5, 305]); // what us-atlas used
const place = (lonLat) => project(lonLat).map((n) => Number(n.toFixed(1)));
const DC_LON_LAT = [-77.04, 38.9];

const geo = {};
const shapes = {};
features.forEach((state, i) => {
  const code = codes[i];
  geo[code] = {
    box: outline.bounds(state).flat().map(Math.round),
    center: outline.centroid(state).map(Math.round),
    capital: place(code === 'DC' ? DC_LON_LAT : STATES[code].capitalLonLat),
    neighbors: adjacent[i].map((n) => codes[n]).sort(),
  };
  shapes[code] = outline(state);
});

const write = (name, data) =>
  writeFileSync(new URL(`../src/data/${name}.json`, import.meta.url), `${JSON.stringify(data)}\n`);
write('geo', geo);
write('shapes', shapes);
write('sight-points', Object.fromEntries(SIGHTS.map(({ id, lonLat }) => [id, place(lonLat)])));
