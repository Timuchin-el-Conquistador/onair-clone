import { cpSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const source = resolve(
  'node_modules/@shoelace-style/shoelace/dist/assets/'
);

const destination = resolve(
  'public/shoelace-assets/assets/'
);

mkdirSync(dirname(destination), { recursive: true });

cpSync(source, destination, { recursive: true });

console.log('Shoelace assets copied successfully.');