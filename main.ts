// Embervale — Japanese Rural Pixel Style / 余烬谷·日式田园像素风
// Entry point (Node 22.18+): hands the game in. Copies game/ and screenshots/
// beside this file to the output directory (/output in the grader, or
// MAKEFUN_OUTPUT_DIR locally) and writes dossier.json there with the vendored
// make.fun library, exactly as the kit requires.
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The scorer's caps for this bounty (kit starter / competition rules):
// dossier text capped at 160 KiB; at most 4 screenshots, each at most
// 256 KiB; game/ at most 993 entries and 48 MiB, paths at most 1000 bytes.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

try {
  writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
  console.log("Embervale: copied game/ and screenshots/, wrote dossier.json -> " + out);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error("Embervale: buildDossier refused this entry: " + err.message);
  process.exitCode = 1;
}
