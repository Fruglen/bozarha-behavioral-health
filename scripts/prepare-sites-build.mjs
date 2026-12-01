import { copyFile, mkdir, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { buildSeoArtifacts } from './build-seo.mjs';

const root = resolve(import.meta.dirname, '..');
const clientIndex = resolve(root, 'dist/client/index.html');
const hostingSource = resolve(root, '.openai/hosting.json');
const serverDirectory = resolve(root, 'dist/server');
const hostingDirectory = resolve(root, 'dist/.openai');

await Promise.all([
  readFile(clientIndex),
  readFile(hostingSource, 'utf8').then((source) => {
    const config = JSON.parse(source);
    if (typeof config.project_id !== 'string' || config.project_id.length === 0) {
      throw new Error('.openai/hosting.json must contain a Sites project_id.');
    }
  }),
]);

await Promise.all([
  mkdir(serverDirectory, { recursive: true }),
  mkdir(hostingDirectory, { recursive: true }),
]);

await buildSeoArtifacts(root);

await Promise.all([
  copyFile(hostingSource, resolve(hostingDirectory, 'hosting.json')),
]);
