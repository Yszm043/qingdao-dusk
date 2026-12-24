// Qingdao Dusk — make.fun hand-in entry point.
//
// What this program hands in:
//   * game/         the playable build (a single self-contained index.html)
//   * screenshots/  three or four stills showing the game in play
//   * dossier.json  the canonical makefun/dossier/v1 description of those
//                   two folders, produced by the vendored builder
//
// How the grader runs it: the repository is mounted read-only (at /bot),
// this file is executed from the repository root with Node 22, and all
// output must land in $MAKEFUN_OUTPUT_DIR when set, otherwise /output.
// Nothing writes back into the repository; only the Node standard library
// is used. The flow is plain: check the hand-in is complete, copy the two
// folders byte for byte in a fixed order, then write the dossier bytes out
// untouched.

import { copyFileSync, lstatSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { buildDossier } from './vendor/makefun-game.ts';

// Size limits this bounty is scored under, passed to the dossier builder
// verbatim so an oversized hand-in fails here instead of at scoring time.
const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
};

/** Stop the hand-in with a message that says exactly what is wrong. */
function refuse(reason: string): never {
  throw new Error(`Qingdao Dusk hand-in refused: ${reason}`);
}

// Names inside a directory in one deterministic order. Plain code-point
// comparison on purpose: locale-aware sorting could differ per machine.
function sortedNames(dir: string): string[] {
  return readdirSync(dir).sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
}

/**
 * Copy a folder tree, preserving file bytes exactly. Only plain files and
 * plain directories are accepted — a symlink, socket, device or anything
 * else aborts the copy rather than being followed or silently dropped, so
 * the output is exactly what was handed in. Returns the file count.
 */
function copyTree(sourceDir: string, targetDir: string): number {
  mkdirSync(targetDir, { recursive: true });
  let copied = 0;
  for (const name of sortedNames(sourceDir)) {
    const from = join(sourceDir, name);
    const to = join(targetDir, name);
    const info = lstatSync(from);
    if (info.isDirectory()) {
      copied += copyTree(from, to);
    } else if (info.isFile()) {
      copyFileSync(from, to);
      copied += 1;
    } else {
      refuse(`${from} is not a plain file or directory`);
    }
  }
  return copied;
}

/**
 * Check the two things the bounty cannot do without, before copying
 * anything: a playable game/index.html and three to four screenshots.
 * Failing loudly here beats producing a half-empty output folder.
 */
function checkHandIn(repoRoot: string): void {
  const indexPage = join(repoRoot, 'game', 'index.html');
  let indexInfo;
  try {
    indexInfo = lstatSync(indexPage);
  } catch {
    refuse(`game/index.html is missing (looked for ${indexPage})`);
  }
  if (!indexInfo.isFile()) refuse('game/index.html is not a plain file');

  const shotsDir = join(repoRoot, 'screenshots');
  let shotNames: string[];
  try {
    shotNames = sortedNames(shotsDir);
  } catch {
    refuse(`screenshots/ is missing (looked for ${shotsDir})`);
  }
  for (const name of shotNames) {
    if (!lstatSync(join(shotsDir, name)).isFile()) {
      refuse(`screenshots/${name} is not a plain file`);
    }
  }
  if (shotNames.length < 3 || shotNames.length > 4) {
    refuse(`expected 3-4 screenshots, found ${shotNames.length}`);
  }
}

function main(): void {
  // Repository root = wherever this file lives, whatever the launch cwd is.
  const repoRoot = dirname(fileURLToPath(import.meta.url));
  const outputRoot = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');

  checkHandIn(repoRoot);

  mkdirSync(outputRoot, { recursive: true });
  const gameFiles = copyTree(join(repoRoot, 'game'), join(outputRoot, 'game'));
  const shotFiles = copyTree(join(repoRoot, 'screenshots'), join(outputRoot, 'screenshots'));

  // The dossier describes the repository's game/ and screenshots/; the
  // copies above are byte-identical, so it describes the output as well.
  const dossierBytes = buildDossier(repoRoot, DOSSIER_CAPS);
  writeFileSync(join(outputRoot, 'dossier.json'), dossierBytes);

  console.log(
    `Qingdao Dusk: copied ${gameFiles} game file(s) and ${shotFiles} ` +
      `screenshot(s) to ${outputRoot}; dossier.json is ${dossierBytes.length} bytes.`,
  );
}

main();
