#!/usr/bin/env python3
"""Draws the land behind the points of the map of Turkey in Layers.

It reads three files of Natural Earth (public domain) from the harvest: the countries, the coast and the rivers. It writes one small
file, site/chart/land.json: the land, the coast and the rivers inside the frame that museum.json names, simplified,
on a grid of whole numbers. No border is drawn: docs/engineering/03-information-architecture.md, section 2.22, wants
lines of borders off at first, each with its source and its date, and the slice has no such lines.

    python3 -I tools/chart.py --raw <folder of the harvest>

Python standard library only.
"""
import argparse
import hashlib
import json
import math
import struct
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FOLDER = 'places/natural-earth'
FILES = {
    'ne_10m_admin_0_countries.zip': 'ce1ac7036499a0edd641fbc093cd209a98f96a49d2eca8480aaacad35138a7f6',
    'ne_10m_coastline.zip': 'bfa04cdbcbef07ef90dfca1dabb48062eca29900a113df0f389303e255484017',
    'ne_10m_rivers_lake_centerlines.zip': 'ded71b01870855ccfe19b51f2ec14c9bb48fae23c0e9f3c11974d426433b5c38',
}
WIDTH = 1000        # the drawing is so many units wide
TOLERANCE = 0.9     # how far, in units, a line may leave the line of the source
SMALLEST = 5        # an island or a line smaller than this box, in units, is left out


def shapes(path, want):
    """The parts of every shape of a shapefile inside a zip, as lists of (longitude, latitude)."""
    data = path.read_bytes()
    if hashlib.sha256(data).hexdigest() != want:
        raise SystemExit(f'{path.name} is not the file that the harvest lists')
    with zipfile.ZipFile(path) as z:
        shp = z.read(next(n for n in z.namelist() if n.endswith('.shp')))
    at = 100
    while at < len(shp):
        size = struct.unpack('>i', shp[at + 4:at + 8])[0] * 2
        body = shp[at + 8:at + 8 + size]
        at += 8 + size
        if struct.unpack('<i', body[:4])[0] not in (3, 5, 13, 15):
            continue
        parts, points = struct.unpack('<ii', body[36:44])
        starts = [*struct.unpack(f'<{parts}i', body[44:44 + 4 * parts]), points]
        xy = struct.unpack(f'<{2 * points}d', body[44 + 4 * parts:44 + 4 * parts + 16 * points])
        for a, b in zip(starts, starts[1:]):
            yield [(xy[2 * i], xy[2 * i + 1]) for i in range(a, b)]


def cut_ring(ring, box):
    """A ring cut by the four sides of a box (Sutherland and Hodgman)."""
    x0, y0, x1, y1 = box
    sides = [(0, x0, 1), (0, x1, -1), (1, y0, 1), (1, y1, -1)]
    for axis, limit, sign in sides:
        out = []
        for i, now in enumerate(ring):
            before = ring[i - 1]
            inside = (now[axis] - limit) * sign >= 0
            was = (before[axis] - limit) * sign >= 0
            if inside != was:
                k = (limit - before[axis]) / (now[axis] - before[axis])
                out.append((before[0] + k * (now[0] - before[0]), before[1] + k * (now[1] - before[1])))
            if inside:
                out.append(now)
        ring = out
        if not ring:
            return []
    return ring


def cut_line(line, box):
    """The pieces of a line whose points lie in a box, each with the point before and after it."""
    x0, y0, x1, y1 = box
    inside = [x0 <= x <= x1 and y0 <= y <= y1 for x, y in line]
    piece = []
    for i, point in enumerate(line):
        if inside[i] or (i and inside[i - 1]) or (i + 1 < len(line) and inside[i + 1]):
            piece.append(point)
        elif piece:
            yield piece
            piece = []
    if piece:
        yield piece


def simpler(line):
    """Ramer, Douglas and Peucker, without recursion."""
    keep = {0, len(line) - 1}
    work = [(0, len(line) - 1)]
    while work:
        a, b = work.pop()
        (ax, ay), (bx, by) = line[a], line[b]
        dx, dy = bx - ax, by - ay
        long = math.hypot(dx, dy)
        far, at = 0, None
        for i in range(a + 1, b):
            x, y = line[i]
            d = abs(dx * (y - ay) - dy * (x - ax)) / long if long else math.hypot(x - ax, y - ay)
            if d > far:
                far, at = d, i
        if at is not None and far > TOLERANCE:
            keep.add(at)
            work += [(a, at), (at, b)]
    return [line[i] for i in sorted(keep)]


def main():
    ask = argparse.ArgumentParser()
    ask.add_argument('--raw', required=True, type=Path)
    raw = ask.parse_args().raw
    folder = raw / FOLDER if (raw / FOLDER).is_dir() else raw
    west, south, east, north = json.loads((ROOT / 'museum.json').read_text(encoding='utf-8'))['map']['frame']
    # A degree of longitude is shorter than one of latitude: the drawing takes the measure of the middle of the frame.
    per_lon = WIDTH / (east - west)
    per_lat = per_lon / math.cos(math.radians((north + south) / 2))
    height = round((north - south) * per_lat)

    def grid(points):
        return [((x - west) * per_lon, (north - y) * per_lat) for x, y in points]

    def path(points, closed):
        whole = []
        for x, y in simpler(points):
            p = (round(x), round(y))
            if not whole or whole[-1] != p:
                whole.append(p)
        if len(whole) < (4 if closed else 2):
            return ''
        xs, ys = [p[0] for p in whole], [p[1] for p in whole]
        if max(max(xs) - min(xs), max(ys) - min(ys)) < SMALLEST:
            return ''
        steps = [f'{b[0] - a[0]} {b[1] - a[1]}' for a, b in zip(whole, whole[1:])]
        return f'M{whole[0][0]} {whole[0][1]}l{" ".join(steps)}{"z" if closed else ""}'

    box = (west - 0.2, south - 0.2, east + 0.2, north + 0.2)
    names = list(FILES)
    land = [path(grid(cut), True) for ring in shapes(folder / names[0], FILES[names[0]]) if (cut := cut_ring(ring, box))]
    lines = [[path(grid(piece), False) for line in shapes(folder / name, FILES[name]) for piece in cut_line(line, box)] for name in names[1:]]
    out = {
        'about': 'Made by tools/chart.py from Natural Earth, version 10m, public domain. Do not change it by hand.',
        'frame': [west, south, east, north], 'width': WIDTH, 'height': height, 'per_lon': round(per_lon, 6), 'per_lat': round(per_lat, 6),
        'sources': {f'https://naciscdn.org/naturalearth/10m/{"cultural" if "admin" in n else "physical"}/{n}': FILES[n] for n in names},
        'land': ''.join(land), 'coast': ''.join(lines[0]), 'rivers': ''.join(lines[1]),
    }
    target = ROOT / 'site' / 'chart' / 'land.json'
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(json.dumps(out, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    print(f'{target.relative_to(ROOT)}: {target.stat().st_size} bytes, {WIDTH} by {height}')


main()
