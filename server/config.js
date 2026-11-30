import { readFileSync, existsSync } from 'node:fs';
import { parseEnv } from 'node:util';
import { fileURLToPath } from 'node:url';

export const projectRoot = fileURLToPath(new URL('../', import.meta.url));

export function loadServerEnv() {
  const values = {};
  for (const name of ['.env', '.env.local']) {
    const file = new URL(`../${name}`, import.meta.url);
    if (existsSync(file)) Object.assign(values, parseEnv(readFileSync(file, 'utf8')));
  }
  return { ...values, ...process.env };
}
