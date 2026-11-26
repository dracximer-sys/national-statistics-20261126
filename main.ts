// Statistik Indonesia — the hand-in program (Node 22, standard library
// only). It copies this repository's site/ and screenshots/ into /output
// (or $MAKEFUN_OUTPUT_DIR outside the grader) and writes a small
// deterministic build.json describing the hand-in. It writes the same
// bytes on every run: the copy is a plain recursive copy and build.json
// holds only fixed strings and a sorted file list with sizes, never a
// timestamp or random value. Nothing here reads the network, the clock,
// or the environment beyond the output dir.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function listFiles(dir, base) {
  const found = [];
  for (const name of readdirSync(dir).sort()) {
    const path = join(dir, name);
    const st = statSync(path);
    if (st.isDirectory()) found.push(...listFiles(path, base));
    else found.push({ path: relative(base, path), bytes: st.size });
  }
  return found;
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'site'), join(out, 'site'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Deterministic hand-in summary: fixed strings plus the sorted list of
// files the program just wrote, with their byte sizes. No timestamps,
// no randomness, no absolute paths, so two runs agree byte for byte.
const files = listFiles(out, out);
const summary = {
  title: 'Statistik Indonesia',
  bounty: 'best-national-statistics-site-20261126-0539',
  entrypoint: 'site/index.html',
  files,
};
writeFileSync(join(out, 'build.json'), JSON.stringify(summary, null, 2) + '\n');

