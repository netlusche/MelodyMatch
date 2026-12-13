#!/usr/bin/env node
/**
 * Simulates games to check how the song draw feels per difficulty.
 * Mirrors fetchSongs/drawFromGenre in src/services/api.ts (keep DIFFICULTY in sync).
 *
 * Usage (Node ≥ 23, from the project root):
 *   node scripts/simulate-draw.mjs '["80s","new wave","goth","ndw","rock"]' [--sample] [--games=2000]
 *
 * Per difficulty it prints songs per 20-song game by popularity bucket, how many come from
 * the top 10 % of their genre, Goldstücke, and repeats compared to the previous game.
 * Pool genres only (Charts are live and not simulated).
 */
import fs from 'node:fs';
import { weightedSample, shuffleArray } from '../src/utils/arrayUtils.ts';
import { songKey, cleanSongTitle, artistsMatch } from '../src/utils/stringUtils.ts';
import { poolSlug } from '../src/data/playlists.ts';

const ROOT = new URL('..', import.meta.url).pathname;
const DIFFICULTY = {
  easy:   { topShare: 0.25, minTop: 150, power: 4, surprise: 0 },
  medium: { topShare: 1,    minTop: 0,   power: 3, surprise: 0.1 },
  hard:   { topShare: 1,    minTop: 0,   power: 1, surprise: 0.3 },
};
const UNWEIGHTED = ['für kenner'];

const args = process.argv.slice(2);
const genres = JSON.parse(args.find(a => a.startsWith('[')) || '["80s"]');
const showSample = args.includes('--sample');
const NO_CAP = args.includes('--no-cap');
const GLOBAL = args.includes('--global'); // count an artist's songs across all selected genres
// Artist damping: song weight / (songs of that artist in the genre)^ALPHA — default as in the app, --alpha=0 = off
const ALPHA = parseFloat((args.find(a => a.startsWith('--alpha=')) || '--alpha=0.75').split('=')[1]); // like ARTIST_DAMPING in api.ts
const artistCounts = (list) => { const m = new Map(); for (const s of list) m.set(s.artist, (m.get(s.artist) || 0) + 1); return m; };
// Like PassDeviceScreen: at most 2 songs per artist per game (1 if ≤ 10 turns), relaxed if nothing else is left
const pickGame = (songs) => {
  const limit = TURNS <= 10 ? 1 : 2;
  const pool = shuffleArray(songs), game = [];
  while (game.length < TURNS && pool.length) {
    let i = NO_CAP ? 0 : pool.findIndex(s => game.filter(g => artistsMatch(g.artist, s.artist)).length < limit);
    if (i < 0) i = 0;
    game.push(pool.splice(i, 1)[0]);
  }
  return game;
};
const N = parseInt((args.find(a => a.startsWith('--games=')) || '--games=2000').split('=')[1], 10);
const PLAYERS = 2, ROUNDS = 10, TURNS = PLAYERS * ROUNDS, COUNT = Math.max(100, TURNS + 10);

const gold = new Set(fs.readFileSync(ROOT + 'src/data/goldstuecke.txt', 'utf8').split('\n')
  .map(l => l.trim()).filter(l => l && !l.startsWith('#'))
  .map(l => l.match(/^(.+?)(?:\s*[–—]\s*|\s+-\s*|\s*-\s+)(.+)$/))
  .filter(Boolean).map(m => songKey(cleanSongTitle(m[2]), m[1])));
const load = g => JSON.parse(fs.readFileSync(ROOT + 'src/data/pools/' + poolSlug(g) + '.json', 'utf8'));
const eff = s => s.gold ? Math.max(s.rank || 0, 700000) : (s.rank > 0 ? s.rank : 300000);

function drawFromGenre(list, q, d, unweighted, globalCounts) {
  if (unweighted) {
    if (!ALPHA) return shuffleArray(list).slice(0, q);
    const c = globalCounts || artistCounts(list);
    return weightedSample(list, q, s => 1 / c.get(s.artist) ** ALPHA);
  }
  let cand = list;
  if (d.topShare < 1) {
    const top = Math.min(list.length, Math.max(d.minTop, Math.round(list.length * d.topShare), q));
    cand = [...list].sort((a, b) => eff(b) - eff(a)).slice(0, top);
  }
  const sc = Math.round(q * d.surprise);
  const c = globalCounts || artistCounts(cand);
  const wt = weightedSample(cand, q - sc, s => Math.max(eff(s), 1000) ** d.power / (ALPHA ? c.get(s.artist) ** ALPHA : 1));
  const picked = new Set(wt);
  return [...wt, ...shuffleArray(cand.filter(s => !picked.has(s))).slice(0, sc)];
}

function fetchSongs(d) {
  const seen = new Set(), per = [];
  // like the app: "Für Kenner" claims shared songs first
  for (const g of [...genres].sort((a, b) => Number(UNWEIGHTED.includes(b)) - Number(UNWEIGHTED.includes(a)))) {
    const songs = [];
    for (const s0 of load(g)) {
      const k = songKey(s0.title, s0.artist);
      if (seen.has(k)) continue;
      seen.add(k);
      songs.push({ ...s0, g, gold: gold.has(k) });
    }
    per.push({ songs, unweighted: UNWEIGHTED.includes(g) });
  }
  const allCounts = artistCounts(per.flatMap(g => g.songs));
  const bySize = [...per].sort((a, b) => a.songs.length - b.songs.length);
  const out = [];
  let left = COUNT;
  bySize.forEach((grp, i) => {
    const q = Math.min(grp.songs.length, Math.round(left / (bySize.length - i)));
    left -= q;
    out.push(...drawFromGenre(grp.songs, q, d, grp.unweighted, GLOBAL ? allCounts : null));
  });
  return { per, songs: shuffleArray(out) };
}

console.log(`\n## ${genres.join(', ')} — ${N} games, ${TURNS} songs each`);
for (const [name, d] of Object.entries(DIFFICULTY)) {
  const buckets = { '>700k': 0, '500-700k': 0, '300-500k': 0, '100-300k': 0, '<100k': 0 };
  let goldN = 0, topDecile = 0, overlap = 0, sample, prev, artistMax = 0, over2 = 0, distinct = 0;
  const appear = new Map();
  const pct = new Map();
  for (const { songs } of fetchSongs(d).per) {
    [...songs].sort((a, b) => eff(b) - eff(a)).forEach((s, i, arr) => pct.set(songKey(s.title, s.artist), i / arr.length));
  }
  for (let i = 0; i < N; i++) {
    const game = pickGame(fetchSongs(d).songs);
    if (i === 0) sample = game;
    const counts = new Map();
    for (const s of game) counts.set(s.artist, (counts.get(s.artist) || 0) + 1);
    const mx = Math.max(...counts.values());
    artistMax += mx;
    if (mx > 2) over2++;
    distinct += counts.size;
    for (const a of counts.keys()) appear.set(a, (appear.get(a) || 0) + 1);
    const keys = new Set(game.map(s => songKey(s.title, s.artist)));
    if (prev) overlap += [...keys].filter(k => prev.has(k)).length;
    prev = keys;
    for (const s of game) {
      const r = eff(s);
      buckets[r > 700e3 ? '>700k' : r > 500e3 ? '500-700k' : r > 300e3 ? '300-500k' : r > 100e3 ? '100-300k' : '<100k']++;
      if (s.gold) goldN++;
      if (pct.get(songKey(s.title, s.artist)) < 0.1) topDecile++;
    }
  }
  const f = v => (v / N).toFixed(1);
  console.log(`\n### ${name}: ${Object.entries(buckets).map(([k, v]) => k + ' ' + f(v)).join(' · ')}` +
    ` | most songs by one artist ${f(artistMax)} (games with 3+: ${Math.round(over2 / N * 100)} %) | top-10% of genre ${f(topDecile)} | Goldstücke ${f(goldN)} | repeats vs previous game ${(overlap / Math.max(1, N - 1)).toFixed(1)}`);
  const topA = [...appear.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([a, n]) => `${a} ${Math.round(n / N * 100)} %`).join(', ');
  console.log(`    artists per game ${f(distinct)} | most frequent artists (share of games): ${topA}`);
  if (showSample) sample.forEach((s, i) => console.log(`  ${i + 1}. ${s.artist} – ${s.title} (${s.year}) [${s.g}, ${Math.round(eff(s) / 1000)}k${s.gold ? ' ⭐' : ''}]`));
}
