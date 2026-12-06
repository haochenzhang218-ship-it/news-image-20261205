// news-image-20261205: a program that writes one image summing up
// Saturday, 5 December 2026's world news to /output/entry.png.
//
// The image lives next to this file as entry.png (a 1024x1024 PNG of at
// most 1 MiB). The program does nothing but place that exact file at the
// path the grader reads. It runs offline with the Node standard library
// only, so there is nothing to install and nothing to fetch.
//
// The picture is a newspaper front page: a date banner for Saturday, 5
// December 2026, four panels (Reko Diq mine siege, Fort Hood execution,
// F-16 down near Hormuz, Fujian tunnel fire) and a markets footer.
//
// Local run (MAKEFUN_OUTPUT_DIR stands in for /output outside the
// grader's container):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

mkdirSync(outDir, { recursive: true });
writeFileSync(target, readFileSync(join(here, 'entry.png')));
