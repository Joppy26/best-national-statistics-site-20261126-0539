// main.ts — hands NusaStat in to make.fun (Node 22, standard library only).
//
// The site is plain static files under app/ next to this file: index.html plus
// its stylesheets and ES modules, no build step, nothing fetched from the network.
// This program copies app/ and screenshots/ into the output directory and writes
// /output/dossier.json with buildDossier from the vendored make.fun library, so
// the judge can read the site's screenshots and source. It never regenerates the
// site: what is committed is exactly what is handed in.
//
// Outside the grading container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node --experimental-strip-types main.ts
//
// Leave vendor/makefun-frontend.ts untouched: the scorer rebuilds the dossier
// with its own copy and requires the two to match byte for byte.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// The repository root is the directory this file lives in.
const repoRoot = fileURLToPath(new URL('.', import.meta.url));

// The grader writes to /output; a local run overrides it with MAKEFUN_OUTPUT_DIR.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Create the output directory first so both copies below always have a home.
mkdirSync(outputDir, { recursive: true });

// The whole site, as committed.
cpSync(join(repoRoot, 'app'), join(outputDir, 'app'), { recursive: true });

// The screenshots, when present (the site ships without them until they are taken).
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
}

// The dossier the gate checks and the judge reads. The caps mirror the scorer's
// own limits: at most 4 screenshots of 256 KiB, at most 993 app files / 16 MiB,
// and the dossier text capped at 160 KiB.
writeFileSync(
  join(outputDir, 'dossier.json'),
  buildDossier(outputDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
