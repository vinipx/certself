import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createJiti } from 'jiti';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const jiti = createJiti(import.meta.url, { fsCache: false });
/** Loads one of the project's own TypeScript modules. */
export const use = file => jiti.import(path.join(root, file));
export function fail(msg) { console.error(msg); process.exit(1); }
