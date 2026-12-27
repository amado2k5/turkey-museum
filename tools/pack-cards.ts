// Packs the preview cards of the records and writes their lines into the pack index.
//
//   node tools/pack-cards.ts          plan, write the pack of the cards, write the index
//   node tools/pack-cards.ts --dry    print the plan and change nothing
//
// Why the museum has this tool: the engine makes the cards (`.engine/tools/media/share.ts`) and tells the reader to run
// `.engine/tools/media/pack.ts --family cards` then. At the commit that museum.json pins, that tool asks only the media
// records which files they publish (`expected()` in pack.ts), and no media record publishes a card: a card belongs to a
// record, not to a picture. So it packs no card, while the checks `licences` and `head` ask for each card in the index.
// This tool takes the list of the cards from the same place as share.ts (`cardOf`), and does everything else with the
// engine's own parts: the plan of the packs, the tar writer and the writer of the index. When the engine's tool packs
// the cards itself, remove this file.
//
// The pack is `$MUSEUM_WORK/media-packs/cards-0001.tar` (never in git). The index is in git: derived/media/.
import { createHash } from 'node:crypto';
import { closeSync, existsSync, mkdirSync, openSync, readFileSync, renameSync, rmSync, statSync, writeSync } from 'node:fs';
import { join } from 'node:path';
import { loadMuseum } from '#engine/site/build.ts';
import { cardOf } from '#engine/site/lib/cards.ts';
import { load } from '#engine/site/lib/store.ts';
import { WORK } from '#engine/tools/lib/paths.ts';
import { familyNamed, familyOfKey, familyOfPack } from '#engine/tools/media/lib/pack-family.ts';
import { readIndex, writeIndex, type PackInfo } from '#engine/tools/media/lib/pack-index.ts';
import { packNumber, planPacks, type FileEntry, type IndexLine } from '#engine/tools/media/lib/pack-plan.ts';
import { TAR_END, tarHeader, tarPadding } from '#engine/tools/media/lib/tar-write.ts';

const MEDIA_OUT = join(WORK, 'media');
const PACKS = join(WORK, 'media-packs');
const FAMILY = familyNamed('cards');
const argv = process.argv.slice(2);
if (argv.some((a) => a !== '--dry')) { console.error('Use: node tools/pack-cards.ts [--dry]'); process.exit(2); }
const dry = argv.includes('--dry');

await loadMuseum();
const store = load();
/** The key of every card that a page names: `cards/object/<slug>.jpg`. */
const want = [...new Set([...store.byId.values()].map((r) => cardOf(store, r)).filter((url): url is string => Boolean(url)).map((url) => url.slice('/media/'.length)))].sort();
const missing = want.filter((k) => !existsSync(join(MEDIA_OUT, k)));
if (missing.length) {
  console.error(`${missing.length} cards are not made yet (first: ${missing.slice(0, 5).join(', ')}). Run "node .engine/tools/media/share.ts <folder of packs>" first.`);
  process.exit(1);
}

const now: FileEntry[] = want.map((k) => {
  const data = readFileSync(join(MEDIA_OUT, k));
  return { k, h: createHash('sha256').update(data).digest('hex'), n: data.length };
});
const index = readIndex();
const old = { packs: index.packs.filter((p) => familyOfPack(p.name) === FAMILY), lines: index.lines.filter((l) => familyOfKey(l.k) === FAMILY) };
const others = { packs: index.packs.filter((p) => familyOfPack(p.name) !== FAMILY), lines: index.lines.filter((l) => familyOfKey(l.k) !== FAMILY) };
const last = Math.max(0, ...old.packs.map((p) => packNumber(p.name, FAMILY.prefix)));
const plan = planPacks(old.lines, now, undefined, last, FAMILY.prefix);
console.log(`plan: ${plan.lines.length} cards; packs kept ${plan.keep.length}, written ${plan.write.length}, dropped ${plan.drop.length}`);

function writePack(name: string, files: IndexLine[]): PackInfo {
  const part = join(PACKS, `${name}.part`);
  const fd = openSync(part, 'w');
  const hash = createHash('sha256');
  let bytes = 0;
  const put = (b: Buffer) => { writeSync(fd, b); hash.update(b); bytes += b.length; };
  for (const f of files) {
    const data = readFileSync(join(MEDIA_OUT, f.k));
    if (data.length !== f.n || createHash('sha256').update(data).digest('hex') !== f.h) {
      closeSync(fd);
      rmSync(part, { force: true });
      throw new Error(`${f.k} changed while the pack was written`);
    }
    put(tarHeader(f.k, data.length));
    put(data);
    put(tarPadding(data.length));
  }
  put(TAR_END);
  closeSync(fd);
  renameSync(part, join(PACKS, name));
  return { name, sha256: hash.digest('hex'), bytes, files: files.length };
}

if (!dry) {
  mkdirSync(PACKS, { recursive: true });
  const packs: PackInfo[] = [];
  for (const name of [...plan.keep, ...plan.write].sort()) {
    const before = old.packs.find((p) => p.name === name);
    if (plan.keep.includes(name) && before) {
      const file = join(PACKS, name);
      if (existsSync(file) && statSync(file).size !== before.bytes) throw new Error(`${name} on disk has ${statSync(file).size} bytes; the index says ${before.bytes}`);
      packs.push(before);
      continue;
    }
    const info = writePack(name, plan.lines.filter((l) => l.p === name));
    console.log(`${name}: ${info.files} files, ${info.bytes} bytes, sha256 ${info.sha256}`);
    packs.push(info);
  }
  for (const name of plan.drop) rmSync(join(PACKS, name), { force: true });
  const written = writeIndex({
    packs: [...others.packs, ...packs].sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0)),
    lines: [...others.lines, ...plan.lines],
  });
  console.log(`index: ${written.join(', ')}`);
}
