// Ship the painted adventure as plain files; no compilation or runtime dependencies.
import { cpSync, mkdirSync, writeFileSync, readdirSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, resolve } from 'node:path';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const source = fileURLToPath(new URL('.', import.meta.url));
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const limits: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
// Fail before copying if capture generation was forgotten. Clean only our two output trees.
const captures = readdirSync(join(source, 'screenshots')).filter(name => /\.(jpg|png)$/.test(name));
if (captures.length !== 4) throw new Error('Expected the four original browser captures.');
if (resolve(destination) === resolve(source)) throw new Error('Output must not be the repository.');
mkdirSync(destination, { recursive: true });
for (const folder of ['game', 'screenshots']) {
  rmSync(join(destination, folder), { recursive: true, force: true });
  cpSync(join(source, folder), join(destination, folder), { recursive: true });
}
writeFileSync(join(destination, 'dossier.json'), buildDossier(destination, limits));
console.log('Pip’s garden, screenshots and dossier are ready.');
