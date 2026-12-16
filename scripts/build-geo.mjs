/**
 * Builds the map data from us-atlas (US Census Bureau boundaries, already projected to 975×610).
 *
 * Writes src/data/geo.json (boxes, centres, neighbours) and src/data/shapes.json (outlines).
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { geoPath } from 'd3-geo';
import { feature, neighbors } from 'topojson-client';
import { openDb } from '../src/db/connection.ts';
import { states } from '../src/db/schema.ts';

const require = createRequire(import.meta.url);
const topology = JSON.parse(readFileSync(require.resolve('us-atlas/states-albers-10m.json'), 'utf8'));
const { geometries } = topology.objects.states;
const { features } = feature(topology, topology.objects.states);
const adjacent = neighbors(geometries);

const db = openDb();
const rows = db.select().from(states).all();
db.close();
const codeByName = Object.fromEntries(rows.map(({ name, code }) => [name, code]));
codeByName['District of Columbia'] = 'DC';
const codes = geometries.map(({ properties: { name } }) => {
  const code = codeByName[name];
  if (!code) throw new Error(`Unknown state: ${name}`);
  return code;
});

const outline = geoPath().digits(1);

const geo = {};
const shapes = {};
features.forEach((state, i) => {
  const code = codes[i];
  geo[code] = {
    box: outline.bounds(state).flat().map(Math.round),
    center: outline.centroid(state).map(Math.round),
    neighbors: adjacent[i].map((n) => codes[n]).sort(),
  };
  shapes[code] = outline(state);
});

const write = (name, data) =>
  writeFileSync(new URL(`../src/data/${name}.json`, import.meta.url), `${JSON.stringify(data)}\n`);
write('geo', geo);
write('shapes', shapes);
