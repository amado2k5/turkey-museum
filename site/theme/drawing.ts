// The map of the slice: still drawings that the build makes from site/chart/land.json (tools/chart.py, Natural Earth). No script, no
// tile, no border. A point carries the number of its row in the list beside the map; the list says everything that the map shows.
import { readFileSync } from 'node:fs';
import { join as path } from 'node:path';
import { ROOT } from '#engine/tools/lib/paths.ts';
import { h, raw, type Raw } from '#engine/site/lib/html.ts';

type Land = { frame: [number, number, number, number]; width: number; height: number; per_lon: number; per_lat: number; land: string; coast: string; rivers: string };
const LAND = JSON.parse(readFileSync(path(ROOT, 'site', 'chart', 'land.json'), 'utf8')) as Land;

export const isOnMap = (geo: readonly number[] | undefined): boolean => Boolean(geo && geo[1]! >= LAND.frame[0] && geo[1]! <= LAND.frame[2] && geo[0]! >= LAND.frame[1] && geo[0]! <= LAND.frame[3]);
const at = ([lat, lon]: readonly [number, number]): [number, number] => [Math.round((lon - LAND.frame[0]) * LAND.per_lon), Math.round((LAND.frame[3] - lat) * LAND.per_lat)];

/** The points of a list of records: records that lie so close that their points would cover each other share one point and one number. */
export function points<T extends { geo?: readonly number[] | undefined }>(list: readonly T[]): { points: { geo: readonly [number, number]; n: number }[]; numberOf: Map<T, number> } {
  const out: { geo: readonly [number, number]; n: number }[] = [];
  const numberOf = new Map<T, number>();
  for (const r of list) {
    const geo = [r.geo![0]!, r.geo![1]!] as const;
    const [x, y] = at(geo);
    const near = out.find((p) => { const [a, b] = at(p.geo); return Math.hypot(a - x, b - y) < 36; });
    const point = near ?? { geo, n: out.length + 1 };
    if (!near) out.push(point);
    numberOf.set(r, point.n);
  }
  return { points: out, numberOf };
}

/** One drawing. The first of a page holds the lines of the land (`first`), the others use them again. */
export function drawing(shown: readonly { geo: readonly [number, number]; n: number }[], words: string, first: boolean): Raw {
  const lines = first
    ? h`<g id="land"><path class="land" d="${LAND.land}"/><path class="river" d="${LAND.rivers}"/><path class="coast" d="${LAND.coast}"/></g>` : raw('<use href="#land"/>');
  const marks = shown.map((p) => { const [x, y] = at(p.geo); return h`<g class="mark"><circle cx="${x}" cy="${y}"/><text x="${x}" y="${y}" dy="0.36em">${p.n}</text></g>`; });
  return h`<svg class="drawing" viewBox="0 0 ${LAND.width} ${LAND.height}" role="img" aria-label="${words}">${lines}${marks}</svg>`;
}
