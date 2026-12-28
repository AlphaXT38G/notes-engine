// Kage in her own art in many poses: node kage-art-poses.mjs [the options of kage-poses.mjs]  ->  o/kage/<out>.jpg
// The same pictures as kage-poses.mjs, with the pieces of kage-art.js put in place of the first ones (--only=...,defs: keep the defs).
import { createRequire } from 'node:module';
const need = createRequire(import.meta.url);
Object.assign(need('./kage-front34.js'), need('./kage-art.js'));
if (!process.argv.some(a => a.startsWith('--out='))) process.argv.push('--out=art-poses');
await import('./kage-poses.mjs');
