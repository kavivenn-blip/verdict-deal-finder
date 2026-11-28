// main.ts — Verdict's hand-in program (Node 22, standard library only).
//
// It hands the site in: copies this repository's app/ and screenshots/ into
// /output (or MAKEFUN_OUTPUT_DIR outside the grader) and writes
// /output/dossier.json with buildDossier from vendor/makefun-frontend.ts,
// the kit's own library, which the scorer re-runs and compares byte for byte.
// The copy is a plain byte copy, so two runs write identical bytes.

import { chmodSync, copyFileSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function copyTree(fromDir, toDir) {
  mkdirSync(toDir, { recursive: true });
  chmodSync(toDir, 0o755);
  for (const name of readdirSync(fromDir).sort()) {
    const from = join(fromDir, name);
    const to = join(toDir, name);
    if (statSync(from).isDirectory()) {
      copyTree(from, to);
    } else {
      copyFileSync(from, to);
      chmodSync(to, 0o644);
    }
  }
}

mkdirSync(outDir, { recursive: true });
chmodSync(outDir, 0o755);
copyTree(join(repoRoot, "app"), join(outDir, "app"));
if (existsSync(join(repoRoot, "screenshots"))) {
  copyTree(join(repoRoot, "screenshots"), join(outDir, "screenshots"));
} else {
  mkdirSync(join(outDir, "screenshots"), { recursive: true });
  chmodSync(join(outDir, "screenshots"), 0o755);
}

// The scorer's own caps, as the starter's main.ts passes them: only
// text_max_bytes shapes the bytes; the rest refuse an entry the scorer
// would refuse (more than 4 screenshots or one over 256 KiB; more than
// 993 files and directories in app/ or 16 MiB of app files).
writeFileSync(
  join(outDir, "dossier.json"),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
chmodSync(join(outDir, "dossier.json"), 0o644);
