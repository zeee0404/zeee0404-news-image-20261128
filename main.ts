// The World Today — Saturday, 28 November 2026.
//
// This program is a plain copier: the front page was drawn in advance and
// committed to this repository as entry.png. Running this file copies that
// image to the output directory so the judge can see it.
//
// It uses only the Node standard library (node:fs and node:path) on purpose:
// the grading sandbox installs nothing, so no external package may be
// imported here.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
// entry.png sits next to this file in the repository. URL is a global, so
// resolving the sibling path needs no extra import beyond fs and path.
const source = new URL('entry.png', import.meta.url).pathname;
const target = join(outDir, 'entry.png');

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
