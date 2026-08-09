import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repositoryRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outputPath = resolve(repositoryRoot, 'apps/web/src/assets/env.js');
const aiApiUrl = process.env.RENTO_AI_API_URL;

const config = {
  AI_API_URL: aiApiUrl || (process.env.VERCEL ? '' : 'http://localhost:8000')
};

await mkdir(dirname(outputPath), { recursive: true });
await writeFile(
  outputPath,
  `window.RENTO_RUNTIME_CONFIG = ${JSON.stringify(config)};\n`,
  'utf8'
);