import { copyFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const outDir = resolve(process.argv[2] || '.short');
const source = resolve('node_modules/@reuelworks/short/short.js');

mkdirSync(outDir, { recursive: true });
copyFileSync(source, resolve(outDir, 'short.js'));
