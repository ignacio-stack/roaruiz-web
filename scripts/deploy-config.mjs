// Regenera vercel.json desde deploy/routes.mjs. Con --check solo comprueba que esté al día (sale con código 1 si no).
import fs from 'node:fs';
import { vercelJson } from '../deploy/generate.mjs';

const file = new URL('../vercel.json', import.meta.url);
const expected = vercelJson();
const current = fs.existsSync(file) ? fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n') : '';

if (process.argv.includes('--check')) {
  if (current !== expected) {
    console.error('vercel.json no está al día con deploy/routes.mjs: ejecuta `npm run deploy:config`.');
    process.exit(1);
  }
  console.log('vercel.json al día.');
} else {
  fs.writeFileSync(file, expected);
  console.log(current === expected ? 'vercel.json ya estaba al día.' : 'vercel.json regenerado.');
}
