/**
 * Builds the map data of both atlases: `npm run geo`.
 *
 * Writes src/atlases/<atlas>/geo.json (boxes, centres, neighbours) and shapes.json (outlines).
 * US: us-atlas (US Census Bureau), already projected. Europe: world-atlas (Natural Earth).
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { geoIdentity, geoPath } from 'd3-geo';
import { feature, mergeArcs, neighbors } from 'topojson-client';
import { presimplify, simplify } from 'topojson-simplify';
import { PROJECTIONS } from '../src/atlases/projections.ts';
import { openDb } from '../src/db/connection.ts';
import { places } from '../src/db/schema.ts';

const require = createRequire(import.meta.url);
const load = (file) => JSON.parse(readFileSync(require.resolve(file), 'utf8'));

const db = openDb();
const rows = db.select().from(places).all();
db.close();
/** English name → code without the country prefix: "Texas" → "TX". */
const codesOf = (atlas) =>
  Object.fromEntries(
    rows.filter((row) => row.atlas === atlas).map(({ id, name }) => [name, id.replace('US-', '')]),
  );

/** `shapes` is a list of [code, geometry]; all of them share the arcs of `topology`. */
function write(atlas, topology, shapes, extra = {}, clip = undefined) {
  const outline = geoPath(clip ? geoIdentity().clipExtent(clip) : null).digits(1);
  const geometries = shapes.map(([, geometry]) => geometry);
  const adjacent = neighbors(geometries);
  const geo = {};
  const paths = { ...extra };
  shapes.forEach(([code, geometry], i) => {
    const shape = feature(topology, geometry);
    // Places a few hundred metres wide need finer numbers than the rest.
    const digits = area(outline, shape) < 4 ? 3 : 1;
    const round = (n) => Number(n.toFixed(digits === 3 ? 2 : 0));
    geo[code] = {
      box: outline.bounds(shape).flat().map(round),
      center: outline.centroid(shape).map(round),
      neighbors: adjacent[i].map((n) => shapes[n][0]).sort(),
    };
    paths[code] = geoPath(clip ? geoIdentity().clipExtent(clip) : null).digits(digits)(shape);
  });
  const save = (name, data) =>
    writeFileSync(
      new URL(`../src/atlases/${atlas}/${name}.json`, import.meta.url),
      `${JSON.stringify(data)}\n`,
    );
  save('geo', geo);
  save('shapes', paths);
}
const area = (outline, shape) => outline.area(shape);

function unitedStates() {
  const topology = load('us-atlas/states-albers-10m.json');
  const codes = { ...codesOf('us'), 'District of Columbia': 'DC' };
  write(
    'us',
    topology,
    topology.objects.states.geometries.map((geometry) => [codes[geometry.properties.name], geometry]),
  );
}

/** Names that Natural Earth spells differently. */
const NATURAL_EARTH = {
  'Bosnia and Herzegovina': 'Bosnia and Herz.',
  'North Macedonia': 'Macedonia',
  Türkiye: 'Turkey',
  'Vatican City': 'Vatican',
};
/** Drawn as part of the country they belong to under international law. */
const PARTS = {
  Finland: ['Åland'],
  Cyprus: ['N. Cyprus', 'Cyprus U.N. Buffer Zone', 'Dhekelia', 'Akrotiri'],
};
/** Map units around the visible map; Russia and the neighbouring continents are cut off here. */
const EUROPE = [
  [-20, -60],
  [1060, 810],
];

function europe() {
  const world = load('world-atlas/countries-10m.json');
  const byName = Object.fromEntries(world.objects.countries.geometries.map((g) => [g.properties.name, g]));
  const { scale, translate } = world.transform;
  const degrees = ([x, y]) => [x * scale[0] + translate[0], y * scale[1] + translate[1]];
  const decoded = world.arcs.map((arc) => {
    let x = 0;
    let y = 0;
    return arc.map(([dx, dy]) => degrees([(x += dx), (y += dy)]));
  });

  /** The polygons of a country, without islands on other continents. */
  const polygons = (name) => {
    const geometry = byName[name];
    const all = geometry.type === 'Polygon' ? [geometry.arcs] : geometry.arcs;
    return all.filter((polygon) => {
      const ring = polygon[0].flatMap((arc) => decoded[arc < 0 ? ~arc : arc]);
      const lon = ring.reduce((sum, p) => sum + p[0], 0) / ring.length;
      const lat = ring.reduce((sum, p) => sum + p[1], 0) / ring.length;
      return lat > 34 && lat < 73 && lon > -25.5 && (name === 'Russia' || lon < 52);
    });
  };
  // Natural Earth draws borders as they are controlled; the atlas follows the UN, so Crimea is Ukrainian.
  const inCrimea = (polygon) =>
    polygon[0].some((arc) =>
      decoded[arc < 0 ? ~arc : arc].some(([lon, lat]) => lon > 34 && lon < 34.6 && lat > 45 && lat < 45.6),
    ) ||
    polygon[0]
      .flatMap((arc) => decoded[arc < 0 ? ~arc : arc])
      .every(([lon, lat]) => lon > 32 && lon < 36.8 && lat > 44 && lat < 46.4);
  const russia = polygons('Russia');
  const crimea = russia.filter(inCrimea);
  if (!crimea.length) throw new Error('Crimea was not found in the outline of Russia');

  const project = (point) => PROJECTIONS.europe(point);
  const planar = { type: 'Topology', arcs: decoded.map((arc) => arc.map(project)), objects: {} };
  const simple = simplify(presimplify(planar), 0.22);

  const codes = codesOf('europe');
  const used = new Set();
  const shapes = Object.entries(codes).map(([name, code]) => {
    const names = [NATURAL_EARTH[name] ?? name, ...(PARTS[name] ?? [])];
    names.forEach((n) => used.add(n));
    let parts = names.flatMap(polygons);
    if (name === 'Russia') parts = parts.filter((polygon) => !crimea.includes(polygon));
    if (name === 'Ukraine') parts = [...parts, ...crimea];
    return [code, mergeArcs(planar, [{ type: 'MultiPolygon', arcs: parts }])];
  });
  // The smallest countries would lose their shape.
  const small = (geometry) => geoPath().area(feature(planar, geometry)) < 130;
  const arcs = [...simple.arcs];
  for (const [, geometry] of shapes) {
    if (!small(geometry)) continue;
    for (const arc of geometry.arcs.flat(2)) arcs[arc < 0 ? ~arc : arc] = planar.arcs[arc < 0 ? ~arc : arc];
  }
  const topology = { ...simple, arcs };

  const others = world.objects.countries.geometries.filter(
    (g) => !used.has(g.properties.name) && !['Antarctica'].includes(g.properties.name),
  );
  const near = others.filter((g) => {
    const [[x0, y0], [x1, y1]] = geoPath().bounds(feature(topology, g));
    return x1 > EUROPE[0][0] && x0 < EUROPE[1][0] && y1 > EUROPE[0][1] && y0 < EUROPE[1][1];
  });
  const land = geoPath(geoIdentity().clipExtent(EUROPE)).digits(0)(
    feature(topology, mergeArcs(topology, near)),
  );
  write('europe', topology, shapes, { land }, EUROPE);
}

const only = process.argv[2];
if (only !== 'europe') unitedStates();
if (only !== 'us') europe();
