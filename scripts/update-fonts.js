const fs   = require('fs');
const path = require('path');

const SRC  = 'node_modules/@fontsource-variable/inter/files';
const DEST = 'docs/assets/fonts';

const FILES = [
  'inter-latin-ext-wght-normal.woff2',
  'inter-latin-wght-normal.woff2',
];

fs.mkdirSync(DEST, { recursive: true });

for (const file of FILES) {
  fs.copyFileSync(path.join(SRC, file), path.join(DEST, file));
  console.log(`copied ${file}`);
}
