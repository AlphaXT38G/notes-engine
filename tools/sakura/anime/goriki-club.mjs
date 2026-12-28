// The club by itself: node goriki-club.mjs  ->  o/goriki/club.jpg
import { shoot } from './samurai-shot.mjs';
import { createRequire } from 'node:module';
const w = createRequire(import.meta.url)('./goriki-front34.js').weapon('night');
process.env.MAXMS = '55000';
await shoot([{ svg: w.svg, w: w.w, h: w.h, bg: '#39427e', out: 'goriki/club.jpg' }]); process.exit(0);
