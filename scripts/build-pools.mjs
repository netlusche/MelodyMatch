#!/usr/bin/env node
/**
 * MelodyMatch — song pool builder
 *
 * Snapshots every curated playlist from src/data/playlists.ts into
 * src/data/pools/<slug>.json, each song with a verified original release year.
 * Runs locally only (never in the app). Requires Node ≥ 23 (TypeScript type stripping).
 *
 *   node scripts/build-pools.mjs              full run (incremental — only new songs hit the APIs)
 *   node scripts/build-pools.mjs --only=xmas,hip-hop   limit to some genres
 *   node scripts/build-pools.mjs --offline    no network: re-apply overrides/excludes to existing pools
 *   node scripts/build-pools.mjs --audit      only print the year distribution of the decade pools
 *   node scripts/build-pools.mjs --no-itunes  skip the iTunes second opinion for flagged songs
 *
 * Output besides the pools: scripts/pool-review.md (start page after every run) and
 * scripts/reports/ (all songs per genre by popularity, years to check, held back,
 * gone from playlists, removed songs). Rewritten on every run, including --offline.
 *
 * Rules per run:
 *   - new in a playlist            → added (year looked up once, cached in scripts/data/year-cache.json)
 *   - gone from its playlist       → kept, listed in the review
 *   - not playable on Deezer       → removed
 *   (every removal is appended to scripts/data/removed-songs.json — a permanent log, never overwritten)
 *   - listed in src/data/excludes.txt        → removed
 *   - listed in src/data/year-corrections.txt → that year wins, and the song is considered reviewed
 *   - decade genres (50s … 2000+)  → songs whose year lies outside the decade are held back
 *                                    (kept in scripts/data/held-back.json, not shipped; they return
 *                                    automatically once an override puts them inside the decade)
 *
 * Each song stores Deezer's popularity `rank`; the app draws songs weighted by it.
 * Songs listed in src/data/goldstuecke.txt ("Artist – Title" per line) get `gold: true`
 * and are drawn like a big hit, whatever their rank.
 *
 * Year choice: MusicBrainz earliest year, unless it lies after Deezer's own release date
 * (= likely a wrong match) — then the earliest of iTunes / Deezer / MusicBrainz.
 */
import fs from 'node:fs';
import path from 'node:path';
import { PLAYLIST_MAP, DECADE_RANGES, poolSlug } from '../src/data/playlists.ts';
import {
  songKey,
  cleanSongTitle,
  cleanQueryForYearSearch,
  buildMusicBrainzQuery,
  earliestMusicBrainzYear,
  earliestItunesYear,
  getYearFromString,
  normalizeString,
  artistsMatch,
} from '../src/utils/stringUtils.ts';

// ── Paths & args ─────────────────────────────────────────────────────────────
const ROOT = path.resolve(import.meta.dirname, '..');
const POOLS_DIR = path.join(ROOT, 'src/data/pools');
const CORRECTIONS_FILE = path.join(ROOT, 'src/data/year-corrections.txt');
const EXCLUDES_FILE = path.join(ROOT, 'src/data/excludes.txt');
const CACHE_FILE = path.join(ROOT, 'scripts/data/year-cache.json');
const REVIEW_FILE = path.join(ROOT, 'scripts/pool-review.md');
const HELD_BACK_FILE = path.join(ROOT, 'scripts/data/held-back.json');
const ADDED_FILE = path.join(ROOT, 'scripts/data/last-added.json');
const REMOVED_LOG_FILE = path.join(ROOT, 'scripts/data/removed-songs.json');
const GONE_FILE = path.join(ROOT, 'scripts/data/gone.json');
const GOLD_FILE = path.join(ROOT, 'src/data/goldstuecke.txt');
const SINGLES_FILE = path.join(ROOT, 'src/data/einzelsongs.txt');
const SINGLES_CACHE_FILE = path.join(ROOT, 'scripts/data/einzelsongs.json');
const REPORTS_DIR = path.join(ROOT, 'scripts/reports');

const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const ONLY = (args.find(a => a.startsWith('--only=')) || '').slice(7).split(',').map(s => s.trim()).filter(Boolean);
const OFFLINE = flag('offline');
const AUDIT_ONLY = flag('audit');
const USE_ITUNES = !flag('no-itunes');

const USER_AGENT = 'MelodyMatch-PoolBuilder ( https://github.com/netlusche/MelodyMatch )';

// ── Helpers ──────────────────────────────────────────────────────────────────
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const readJson = (file, fallback) => {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return fallback; }
};
const writeJson = (file, data, pretty = true) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  // Atomic write: a crash mid-write must never corrupt the cache of a multi-hour run
  const tmp = `${file}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, pretty ? 2 : 0) + '\n');
  fs.renameSync(tmp, file);
};
const log = (...m) => console.log(...m);

/** Simple per-host throttle: at most one request every `gapMs`. */
const throttle = (gapMs) => {
  let next = 0;
  return async () => {
    const now = Date.now();
    const wait = Math.max(0, next - now);
    next = Math.max(now, next) + gapMs;
    if (wait) await sleep(wait);
  };
};
const deezerGate = throttle(130);   // Deezer: 50 req / 5 s
const mbGate = throttle(1200);      // MusicBrainz: 1 req / s (small margin)
const itunesGate = throttle(3200);  // iTunes: ~20 req / min

const REQUEST_TIMEOUT_MS = 15_000;
const stats = { rateLimited: 0 };
const getJson = async (url, { gate, headers = {}, retries = 6 } = {}) => {
  for (let attempt = 0; attempt <= retries; attempt++) {
    if (gate) await gate();
    try {
      // Never wait forever: a hanging server (iTunes, Dec 2026) once stalled a 5-hour run
      const res = await fetch(url, { headers: { Accept: 'application/json', ...headers }, signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });
      if (res.status === 503 || res.status === 429 || res.status === 403) {
        stats.rateLimited++;
        // Rate limited: honour Retry-After (MusicBrainz sends 1 s) plus a small margin
        const retryAfter = parseFloat(res.headers.get('retry-after') || '') || 2;
        await sleep(retryAfter * 1000 + 500 + attempt * 1000);
        continue;
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      // Deezer signals quota errors in the body
      if (data?.error?.code === 4) { await sleep(5000); continue; }
      return data;
    } catch (e) {
      if (attempt === retries) throw e;
      await sleep(1500 * (attempt + 1));
    }
  }
  throw new Error(`Giving up on ${url}`);
};

/**
 * Splits "Artist – Title". An en/em dash wins over a hyphen, so artists like
 * "Partysingers - The United Dance People – Kleine Taschenlampe Brenn" split correctly;
 * a hyphen only counts with a space on at least one side (a-ha, blink-182 stay intact).
 * Returns [artist, title] or null.
 */
const splitSongLine = (line) => {
  const m = line.match(/^(.+?)\s*[–—]\s*(.+)$/) || line.match(/^(.+?)(?:\s+-\s*|\s*-\s+)(.+)$/);
  return m ? [m[1].trim(), m[2].trim()] : null;
};

// ── Data sources ─────────────────────────────────────────────────────────────
const fetchPlaylistTracks = async (playlistId) => {
  const tracks = [];
  let url = `https://api.deezer.com/playlist/${playlistId}/tracks?limit=100`;
  while (url) {
    const data = await getJson(url, { gate: deezerGate });
    if (data?.error) throw new Error(data.error.message || 'Deezer error');
    tracks.push(...(data?.data || []));
    url = data?.next || null;
  }
  return tracks;
};

const fetchDeezerYear = async (trackId) => {
  try {
    const data = await getJson(`https://api.deezer.com/track/${trackId}`, { gate: deezerGate });
    const y = data?.release_date ? getYearFromString(data.release_date) : null;
    return y ? parseInt(y, 10) : null;
  } catch { return null; }
};

const fetchMusicBrainzYear = async (title, artist) => {
  const url = `https://musicbrainz.org/ws/2/recording/?query=${encodeURIComponent(buildMusicBrainzQuery(title, artist))}&limit=100&fmt=json`;
  const data = await getJson(url, { gate: mbGate, headers: { 'User-Agent': USER_AGENT } });
  return earliestMusicBrainzYear(data?.recordings);
};

const fetchItunesYear = async (title, artist) => {
  const q = cleanQueryForYearSearch(artist, title);
  const data = await getJson(`https://itunes.apple.com/search?term=${encodeURIComponent(q)}&media=music&limit=10`, { gate: itunesGate });
  return earliestItunesYear(data?.results, title, artist);
};

// ── Year logic ───────────────────────────────────────────────────────────────
const overrideYear = (overrides, key) => {
  const o = overrides[key];
  if (o == null) return null;
  return typeof o === 'number' ? o : o.year ?? null;
};

const mbLooksWrong = (c) => c.mb != null && c.deezer != null && c.mb > c.deezer;
// MusicBrainz much earlier than Deezer is usually right (sampler/remaster dates on Deezer),
// but can be a wrongly dated recording (New Order – Krafty: MB 1994, real 2005) → ask iTunes.
const MB_EARLY_GAP = 2;
const mbMuchEarlier = (c) => c.mb != null && c.deezer != null && c.deezer - c.mb > MB_EARLY_GAP;
// …and if iTunes' earliest year is also clearly later than MusicBrainz, MusicBrainz is suspicious.
const mbTooEarly = (c) => mbMuchEarlier(c) && c.itunes != null && c.itunes - c.mb > MB_EARLY_GAP;

const chooseYear = (c) => {
  if (!c) return null;
  if (c.mb != null && !mbLooksWrong(c)) return { year: c.mb, source: 'musicbrainz' };
  const candidates = [
    ['itunes', c.itunes], ['deezer', c.deezer], ['musicbrainz', c.mb],
  ].filter(([, y]) => y != null).sort((a, b) => a[1] - b[1]);
  return candidates.length ? { year: candidates[0][1], source: candidates[0][0] } : null;
};

/** Flags that only depend on the lookups themselves (decide whether iTunes is asked). */
const lookupFlags = (c) => {
  const f = [];
  if (c.mb == null) f.push('no-mb');
  if (mbLooksWrong(c)) f.push('mb-after-deezer');
  return f;
};

// ── Audit ────────────────────────────────────────────────────────────────────
const auditPools = (pools) => {
  const lines = [];
  for (const [genre, [from, to]] of Object.entries(DECADE_RANGES)) {
    const pool = pools[genre];
    if (!pool) continue;
    const withYear = pool.filter(s => s.year);
    const inside = withYear.filter(s => s.year >= from && s.year <= to).length;
    const buckets = {};
    withYear.forEach(s => {
      const d = `${Math.floor(s.year / 10) * 10}s`;
      buckets[d] = (buckets[d] || 0) + 1;
    });
    const hist = Object.entries(buckets).sort().map(([d, n]) => `${d}: ${n}`).join(', ');
    const pct = withYear.length ? Math.round((inside / withYear.length) * 100) : 0;
    lines.push(`- **${genre}** — ${pool.length} songs, ${pct}% in range (${inside}/${withYear.length}, ${pool.length - withYear.length} without year) — ${hist}`);
  }
  return lines;
};

// ── Main ─────────────────────────────────────────────────────────────────────
const main = async () => {
  const genres = Object.keys(PLAYLIST_MAP).filter(g => ONLY.length === 0 || ONLY.includes(g));
  const unknown = ONLY.filter(g => !PLAYLIST_MAP[g]);
  if (unknown.length) { console.error(`Unknown genre(s): ${unknown.join(', ')}`); process.exit(1); }

  const prevPools = {};
  for (const g of Object.keys(PLAYLIST_MAP)) {
    const p = readJson(path.join(POOLS_DIR, `${poolSlug(g)}.json`), null);
    if (p) prevPools[g] = p;
  }
  const prevHeldBack = readJson(HELD_BACK_FILE, {});

  if (AUDIT_ONLY) {
    log('\nYear distribution of decade pools:\n');
    auditPools(prevPools).forEach(l => log(l));
    return;
  }

  // Year corrections ("Artist – Title = 1981") and excludes ("[genre]" + "Artist – Title"),
  // both plain text so they are easy to edit. Problems are listed in pool-review.md.
  const textProblems = [];
  const readLines = (file) => (fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '')
    .split('\n').map((l, i) => ({ line: l.trim(), no: i + 1 })).filter(l => l.line && !l.line.startsWith('#'));
  const keyOfLine = (text) => {
    const sp = splitSongLine(text);
    const m = sp ? [text, ...sp] : null;
    return m ? songKey(cleanSongTitle(m[2].trim()), m[1].trim()) : null;
  };
  const overrides = {};
  for (const { line, no } of readLines(CORRECTIONS_FILE)) {
    const m = line.match(/^(.*)=\s*(\d{4})\s*$/);
    const key = m ? keyOfLine(m[1].trim()) : null;
    if (!key) { textProblems.push(`year-corrections.txt line ${no}: not "Artist – Title = Year": ${line}`); continue; }
    const year = parseInt(m[2], 10);
    if (overrides[key] != null && overrides[key] !== year) textProblems.push(`year-corrections.txt line ${no}: ${line} — conflicts with ${overrides[key]} further up (the later line wins)`);
    overrides[key] = year;
  }
  const exclude = { '*': [] };
  {
    let section = '*';
    for (const { line, no } of readLines(EXCLUDES_FILE)) {
      const sec = line.match(/^\[(.+)\]$/);
      if (sec) {
        section = sec[1].trim().toLowerCase();
        if (section !== '*' && !PLAYLIST_MAP[section]) textProblems.push(`excludes.txt line ${no}: unknown genre "${section}"`);
        continue;
      }
      const key = keyOfLine(line);
      if (!key) { textProblems.push(`excludes.txt line ${no}: not "Artist – Title": ${line}`); continue; }
      (exclude[section] ||= []).push(key);
    }
  }
  if (textProblems.length) textProblems.forEach(p => log(`  ⚠ ${p}`));
  const cache = readJson(CACHE_FILE, {});
  // Only unambiguous markers: real artists like "Stray Kids" or "Les Humphries Singers" must survive.
  // Cover/kids versions without such a marker go into excludes.txt by name.
  const KARAOKE_ARTIST = /karaoke|sound-?alike|backing tracks?/i;
  const KARAOKE_TITLE = /karaoke|made popular by|originally performed by|in the style of|backing version/i;
  const isKaraoke = (e) => KARAOKE_ARTIST.test(e?.artist || '') || KARAOKE_TITLE.test(e?.title || '');
  const isExcluded = (genre, key) => (exclude['*'] || []).includes(key) || (exclude[genre] || []).includes(key);

  // Einzelsongs: songs added to a genre although no playlist contains them.
  // "[genre]" starts a section, then "Artist – Title" per line, # = comment.
  const singleLines = [];
  {
    let section = null;
    for (const raw of (fs.existsSync(SINGLES_FILE) ? fs.readFileSync(SINGLES_FILE, 'utf8') : '').split('\n')) {
      const line = raw.trim();
      if (!line || line.startsWith('#')) continue;
      const sec = line.match(/^\[(.+)\]$/);
      if (sec) { section = sec[1].trim().toLowerCase(); continue; }
      const sp = splitSongLine(line);
      const m = sp ? [line, ...sp] : null;
      singleLines.push({
        line, genre: section, artist: m?.[1].trim(), title: m?.[2].trim(),
        key: m ? songKey(cleanSongTitle(m[2]), m[1]) : null,
        problem: !section ? 'no [genre] section above it' : !PLAYLIST_MAP[section] ? `unknown genre "${section}"` : !m ? 'not "Artist – Title"' : null,
      });
    }
  }
  const singlesCache = readJson(SINGLES_CACHE_FILE, {});
  const BAD_VERSION = /\b(live|demo|acoustic|instrumental|karaoke|remix|re-?recorded|cover)\b/i;
  /** Finds the original, playable Deezer track for an Einzelsong (null if none). */
  const findSingle = async ({ artist, title, key }) => {
    // Deezer's advanced search (artist:"…" track:"…") sometimes misses songs → plain search as fallback
    const search = async (q) => (await getJson(`https://api.deezer.com/search?q=${encodeURIComponent(q)}&limit=50`, { gate: deezerGate }))?.data || [];
    return pickSingle(await search(`artist:"${artist}" track:"${title}"`), { artist, title, key })
      ?? pickSingle(await search(`${artist} ${title}`), { artist, title, key });
  };
  const pickSingle = (results, { artist, title, key }) => {
    const hits = results.filter(t => t?.id && t.readable !== false && t.preview &&
      artistsMatch(artist, t.artist?.name || ''));
    const wantsVariant = BAD_VERSION.test(title);
    // live/demo/… versions are skipped — also when only the album says so ("Live '98")
    const LIVE_ALBUM = /\(live|\blive\)|\blive\s+(?:at|in|aus|from|'?\d{2,4})\b|\bunplugged\b|\bmtv\b/i;
    const ok = (t) => wantsVariant || (!BAD_VERSION.test(`${t.title} ${t.title_version || ''}`) && !LIVE_ALBUM.test(t.album?.title || ''));
    const exact = hits.filter(t => songKey(cleanSongTitle(t.title), t.artist.name) === key && ok(t));
    const loose = hits.filter(t => normalizeString(cleanSongTitle(t.title)).startsWith(normalizeString(cleanSongTitle(title))) && ok(t));
    const best = [...(exact.length ? exact : loose)].sort((a, b) => (b.rank || 0) - (a.rank || 0))[0];
    if (!best) return null;
    return {
      id: best.id, title: cleanSongTitle(best.title), artist: best.artist.name,
      album: best.album?.title || '', cover: best.album?.cover_big || '', rank: best.rank || 0,
      matchedTitle: best.title,
    };
  };

  // 1. Collect tracks per genre
  /** @type {Record<string, Map<string, any>>} genre → key → entry */
  const collected = {};
  const gone = {};        // genre → entries that left their playlists
  const added = {};       // genre → entries new in this run
  const removed = [];     // { genre, entry, reason }
  const failedPlaylists = [];

  for (const genre of genres) {
    const prev = new Map([...(prevPools[genre] || []), ...(prevHeldBack[genre] || [])]
      .map(e => [songKey(e.title, e.artist), e]));
    const current = new Map();
    const unplayable = new Set(); // keys seen only as non-playable versions (so far)

    if (!OFFLINE) {
      log(`Fetching ${genre} (${PLAYLIST_MAP[genre].length} playlists)…`);
      for (const pid of PLAYLIST_MAP[genre]) {
        try {
          const tracks = await fetchPlaylistTracks(pid);
          for (const t of tracks) {
            if (!t?.id || !t.title || !t.artist?.name) continue;
            const title = cleanSongTitle(t.title);
            const key = songKey(title, t.artist.name);
            if (t.readable === false) {
              unplayable.add(key);
              continue;
            }
            if (current.has(key)) continue;
            current.set(key, {
              id: t.id,
              title,
              artist: t.artist.name,
              album: t.album?.title || '',
              cover: t.album?.cover_big || '',
              rank: t.rank || 0,
            });
          }
        } catch (e) {
          failedPlaylists.push(`${genre}: ${pid} (${e.message})`);
        }
      }
    }

    // Einzelsongs of this genre (looked up once, then cached in scripts/data/einzelsongs.json)
    if (!OFFLINE) {
      for (const sl of singleLines.filter(l => l.genre === genre && !l.problem)) {
        const cacheKey = `${genre}|${sl.key}`;
        if (!singlesCache[cacheKey]) {
          try { singlesCache[cacheKey] = await findSingle(sl); } catch { singlesCache[cacheKey] = null; }
        }
        const hit = singlesCache[cacheKey];
        if (!hit) continue;
        const { matchedTitle, ...entry } = hit;
        const key = songKey(entry.title, entry.artist);
        unplayable.delete(key);
        if (!current.has(key)) current.set(key, entry);
      }
    }

    // a song is only lost if no playlist offers a playable version of it
    for (const key of unplayable) {
      if (current.has(key)) continue;
      if (prev.has(key)) {
        removed.push({ genre, entry: prev.get(key), reason: 'not playable' });
        prev.delete(key);
      }
    }

    added[genre] = OFFLINE ? [] : [...current.keys()].filter(k => !prev.has(k));

    // keep songs that disappeared from the playlists
    gone[genre] = [];
    for (const [key, entry] of prev) {
      if (!current.has(key)) {
        current.set(key, entry);
        if (!OFFLINE) gone[genre].push(entry);
      }
    }

    // apply exclude list — plus karaoke / sound-alike versions, which never belong in a quiz
    for (const key of [...current.keys()]) {
      if (isKaraoke(current.get(key))) {
        removed.push({ genre, entry: current.get(key), reason: 'karaoke' });
        current.delete(key);
        continue;
      }
      if (isExcluded(genre, key)) {
        removed.push({ genre, entry: current.get(key), reason: 'excluded' });
        current.delete(key);
      }
    }
    collected[genre] = current;
  }

  if (!OFFLINE) writeJson(SINGLES_CACHE_FILE, singlesCache);

  // 2. Resolve years for keys not in the cache
  const todo = new Map(); // key → entry
  for (const genre of genres) {
    for (const [key, entry] of collected[genre]) {
      if (!cache[key] && !todo.has(key)) todo.set(key, entry);
    }
  }

  let saveCounter = 0;
  const saveCache = () => writeJson(CACHE_FILE, cache, false);
  process.on('SIGINT', () => { saveCache(); log('\nInterrupted — cache saved. Re-run to continue.'); process.exit(130); });

  if (!OFFLINE && todo.size > 0) {
    const etaMin = Math.ceil((todo.size * 1.15) / 60);
    log(`\nLooking up ${todo.size} new songs (MusicBrainz ~1/s, ETA ≈ ${etaMin} min)…`);
    const itunesQueue = [];
    let itunesDone = false;

    // iTunes worker runs in parallel with the MusicBrainz loop
    const itunesWorker = (async () => {
      while (!itunesDone || itunesQueue.length) {
        const key = itunesQueue.shift();
        if (!key) { await sleep(500); continue; }
        const c = cache[key];
        try { c.itunes = await fetchItunesYear(c.title, c.artist); } catch { c.itunes = null; }
        c.itunesChecked = true;
      }
    })();

    let i = 0;
    const started = Date.now();
    for (const [key, entry] of todo) {
      i++;
      let mb = null;
      try { mb = await fetchMusicBrainzYear(entry.title, entry.artist); } catch { mb = null; }
      const deezer = await fetchDeezerYear(entry.id);
      const c = { title: entry.title, artist: entry.artist, mb, deezer, itunes: null, itunesChecked: false };
      cache[key] = c;
      if (USE_ITUNES && lookupFlags(c).length) itunesQueue.push(key);

      if (++saveCounter % 25 === 0) saveCache();
      if (i % 50 === 0 || i === todo.size) {
        const elapsed = (Date.now() - started) / 1000;
        const left = Math.round(((todo.size - i) * (elapsed / i)) / 60);
        log(`  [${i}/${todo.size}] ~${left} min left, iTunes queue: ${itunesQueue.length}, rate-limited so far: ${stats.rateLimited}`);
      }
    }
    itunesDone = true;
    if (itunesQueue.length) log(`Waiting for ${itunesQueue.length} iTunes lookups…`);
    await itunesWorker;
    saveCache();
  }

  // 3. Second opinion for songs that become suspicious only through their decade,
  //    MusicBrainz years much earlier than Deezer's (or songs cached before iTunes was enabled)
  const yearFor = (key) => overrideYear(overrides, key) ?? chooseYear(cache[key])?.year ?? null;
  if (!OFFLINE && USE_ITUNES) {
    const extra = new Set();
    for (const genre of genres) {
      for (const [key] of collected[genre]) {
        const c = cache[key];
        if (!c || c.itunesChecked || overrides[key] != null) continue;
        const y = yearFor(key);
        const range = DECADE_RANGES[genre];
        const suspicious = lookupFlags(c).length
          || (range && y != null && (y < range[0] || y > range[1]))
          || (y != null && y < 1950 && genre !== '50s')
          || mbMuchEarlier(c);
        if (suspicious) extra.add(key);
      }
    }
    if (extra.size) {
      log(`\niTunes second opinion for ${extra.size} flagged songs (~${Math.ceil(extra.size * 3.2 / 60)} min)…`);
      let i = 0;
      const started = Date.now();
      for (const key of extra) {
        const c = cache[key];
        try { c.itunes = await fetchItunesYear(c.title, c.artist); } catch { c.itunes = null; }
        c.itunesChecked = true;
        if (++saveCounter % 25 === 0) saveCache();
        if (++i % 100 === 0 || i === extra.size) {
          const left = Math.round(((extra.size - i) * ((Date.now() - started) / 1000 / i)) / 60);
          log(`  [${i}/${extra.size}] ~${left} min left`);
        }
      }
      saveCache();
    }
  }

  // Goldstücke: "Artist – Title" per line, # = comment
  const goldLines = (fs.existsSync(GOLD_FILE) ? fs.readFileSync(GOLD_FILE, 'utf8') : '')
    .split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#'))
    .map(line => {
      // "Artist – Title": en/em dash with any spacing, or a hyphen with a space on at least one
      // side (so names like a-ha or blink-182 stay intact)
      const sp = splitSongLine(line);
      const m = sp ? [line, ...sp] : null;
      return { line, key: m ? songKey(cleanSongTitle(m[2]), m[1]) : null };
    });
  const goldKeys = new Set(goldLines.map(g => g.key).filter(Boolean));

  // 4. Write pools
  const newPools = {};
  const heldBack = { ...prevHeldBack };
  const inRange = (genre, y) => {
    const range = DECADE_RANGES[genre];
    return !range || y == null || (y >= range[0] && y <= range[1]);
  };
  for (const genre of genres) {
    const entries = [...collected[genre].entries()]
      .map(([key, e]) => {
        const { gold: _, ...rest } = e;
        return { ...rest, rank: e.rank ?? 0, year: yearFor(key), ...(goldKeys.has(key) ? { gold: true } : {}) };
      })
      .sort((a, b) => songKey(a.title, a.artist).localeCompare(songKey(b.title, b.artist)));
    newPools[genre] = entries.filter(e => inRange(genre, e.year));
    const held = entries.filter(e => !inRange(genre, e.year));
    if (held.length) heldBack[genre] = held; else delete heldBack[genre];
    writeJson(path.join(POOLS_DIR, `${poolSlug(genre)}.json`), newPools[genre]);
  }
  writeJson(HELD_BACK_FILE, heldBack);

  // Permanent log of removed songs (append-only, one entry per song/genre/reason)
  if (removed.length) {
    const removedLog = readJson(REMOVED_LOG_FILE, []);
    const logged = new Set(removedLog.map(r => `${r.key}|${r.genre}|${r.reason}`));
    const today = new Date().toISOString().slice(0, 10);
    for (const { genre, entry, reason } of removed) {
      const key = songKey(entry.title, entry.artist);
      if (logged.has(`${key}|${genre}|${reason}`)) continue;
      logged.add(`${key}|${genre}|${reason}`);
      removedLog.push({ date: today, genre, reason, artist: entry.artist, title: entry.title, year: entry.year ?? null, id: entry.id, key });
    }
    writeJson(REMOVED_LOG_FILE, removedLog);
  }

  // 5. Reports — pool-review.md (start page) + detail files in scripts/reports/
  //    Always cover ALL genres (genres not processed in an --only run use their existing data).
  const today = new Date().toISOString().slice(0, 10);
  const allGenres = Object.keys(PLAYLIST_MAP);
  const poolOf = (g) => (genres.includes(g) ? newPools[g] : prevPools[g]) || [];
  const heldOf = (g) => (genres.includes(g) ? heldBack[g] : prevHeldBack[g]) || [];
  const keyOf = (e) => songKey(e.title, e.artist);

  // Gone-from-playlist state persists between runs (an --offline run can't know it)
  const goneState = readJson(GONE_FILE, {});
  if (!OFFLINE) {
    for (const g of genres) {
      const old = goneState[g] || {};
      const next = {};
      for (const e of gone[g] || []) next[keyOf(e)] = { since: old[keyOf(e)]?.since || today };
      if (Object.keys(next).length) goneState[g] = next; else delete goneState[g];
    }
  }
  for (const g of Object.keys(goneState)) {
    const present = new Set([...poolOf(g), ...heldOf(g)].map(keyOf));
    for (const k of Object.keys(goneState[g])) if (!present.has(k)) delete goneState[g][k];
    if (!Object.keys(goneState[g]).length) delete goneState[g];
  }
  writeJson(GONE_FILE, goneState);
  const isGone = (g, k) => goneState[g]?.[k] != null;

  // Songs new in the last online run — persisted, so that the --offline run after
  // reviewing still lists them (now with the corrected years)
  const addedState = readJson(ADDED_FILE, { date: null, genres: {} });
  if (!OFFLINE) {
    addedState.date = today;
    for (const g of genres) {
      if (added[g]?.length) addedState.genres[g] = added[g]; else delete addedState.genres[g];
    }
    writeJson(ADDED_FILE, addedState);
  }

  // Year checks (per song, once) — decade issues are covered by held-back.md
  // iTunes and Deezer agreeing without MusicBrainz is good enough — no review needed
  const sourcesAgree = (c) => c.itunes != null && c.itunes === c.deezer;
  const flagged = { 'no-year': [], 'no-mb': [], 'mb-after-deezer': [], 'mb-too-early': [], 'pre-1950': [] };
  const flaggedKeys = new Set();
  const seen = new Set();
  for (const genre of allGenres) {
    for (const e of [...poolOf(genre), ...heldOf(genre)]) {
      const key = keyOf(e);
      if (seen.has(key)) continue;
      seen.add(key);
      if (overrides[key] != null) continue; // reviewed
      const c = cache[key] || {};
      const row = { genre, key, e, c, y: e.year };
      if (e.year == null) flagged['no-year'].push(row);
      else if (c.mb == null && !sourcesAgree(c)) flagged['no-mb'].push(row);
      if (mbLooksWrong(c)) flagged['mb-after-deezer'].push(row);
      else if (mbTooEarly(c)) flagged['mb-too-early'].push(row);
      if (e.year != null && e.year < 1950 && genre !== '50s') flagged['pre-1950'].push(row);
      if (Object.values(flagged).some(rows => rows.at(-1)?.key === key)) flaggedKeys.add(key);
    }
  }
  const byRank = (a, b) => (b.e?.rank ?? b.rank ?? 0) - (a.e?.rank ?? a.rank ?? 0);
  Object.values(flagged).forEach(rows => rows.sort(byRank));
  const heldRows = allGenres.flatMap(g => heldOf(g).map(e => ({ genre: g, key: keyOf(e), e, c: cache[keyOf(e)] || {}, y: e.year })))
    .filter(r => overrides[r.key] == null); // an override means the year is confirmed → rightly held back
  heldRows.sort(byRank);
  // Suspicious = some source puts the song inside the decade (e.g. Billie Jean: MB 1978, iTunes 1982)
  const isSuspicious = (r) => {
    const [from, to] = DECADE_RANGES[r.genre];
    return [r.c.mb, r.c.itunes, r.c.deezer].some(y => y != null && y >= from && y <= to);
  };
  const suspiciousHeld = heldRows.filter(isSuspicious);

  const fmt = (v) => (v == null ? '–' : v);
  const fmtRank = (r) => (r ? `${Math.round(r / 1000)}k` : '–');
  const esc = (s) => String(s ?? '').replace(/\|/g, '\\|');
  const reportLink = (file, fromSub = false) => `${fromSub ? '../' : 'reports/'}${file}`;
  const checkTable = (rows) => [
    '| Genre | Song | Year | MB | iTunes | Deezer | Rank | Key |',
    '|---|---|---|---|---|---|---|---|',
    ...rows.map(({ genre, key, e, c, y }) =>
      `| ${genre} | ${esc(e.artist)} – ${esc(e.title)} | **${fmt(y)}** | ${fmt(c.mb)} | ${fmt(c.itunes)} | ${fmt(c.deezer)} | ${fmtRank(e.rank)} | \`${key}\` |`),
  ].join('\n');
  const header = (title) => [
    `# ${title}`, '',
    `Generated ${new Date().toISOString().slice(0, 16).replace('T', ' ')} by \`scripts/build-pools.mjs\` — do not edit, re-run the script instead. Back to [pool-review.md](../${'pool-review.md'}).`,
    '',
  ];
  const howTo = [
    '**How to resolve an entry**',
    '- Year correct or corrected → add `Artist – Title = Year` to `src/data/year-corrections.txt` (also marks it as reviewed).',
    '- Song does not belong → add `Artist – Title` to `src/data/excludes.txt` (under `[*]` for all pools or under `[genre]`).',
    '- Then run `node scripts/build-pools.mjs --offline` to rewrite pools and reports.',
    '',
  ];
  const writeMd = (rel, lines) => {
    const file = path.join(REPORTS_DIR, rel);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, lines.join('\n') + '\n');
  };

  // 5a. One file per genre: all songs by popularity
  const sourceOf = (key) => (overrides[key] != null ? 'override' : chooseYear(cache[key])?.source ?? '–');
  for (const g of allGenres) {
    const songs = [...poolOf(g)].sort((a, b) => (b.rank || 0) - (a.rank || 0));
    const held = heldOf(g).length;
    writeMd(`genres/${poolSlug(g)}.md`, [
      ...header(`${g} — ${songs.length} songs`).map(l => l.replace('(../pool-review.md)', '(../../pool-review.md)')),
      `Playlists: ${PLAYLIST_MAP[g].length}${held ? ` · ${held} songs held back (outside the decade, see [held-back.md](../held-back.md))` : ''} · sorted by Deezer popularity (Rank).`,
      '',
      'Notes: ⭐ Goldstück (src/data/goldstuecke.txt — drawn like a hit) · ✏️ year set manually (override) · ⚠️ year in [years-to-check.md](../years-to-check.md) · 👻 no longer in its playlist (kept, see [gone-from-playlists.md](../gone-from-playlists.md))',
      '',
      '| # | Artist | Title | Year | Rank | Year source | Notes |',
      '|---|---|---|---|---|---|---|',
      ...songs.map((e, i) => {
        const k = keyOf(e);
        const notes = [e.gold && '⭐', overrides[k] != null && '✏️', flaggedKeys.has(k) && '⚠️', isGone(g, k) && '👻'].filter(Boolean).join(' ');
        return `| ${i + 1} | ${esc(e.artist)} | ${esc(e.title)} | ${fmt(e.year)} | ${fmtRank(e.rank)} | ${sourceOf(k)} | ${notes} |`;
      }),
    ]);
  }

  // 5b. Years to check
  const titles = {
    'no-year': 'No year found at all (app falls back to the live lookup)',
    'no-mb': 'No MusicBrainz match, iTunes and Deezer disagree',
    'mb-after-deezer': 'MusicBrainz year is later than Deezer\'s release date (likely wrong match)',
    'mb-too-early': 'MusicBrainz year is much earlier than both Deezer and iTunes (possibly a wrongly dated recording)',
    'pre-1950': 'Year before 1950 outside the 50s pool',
  };
  writeMd('years-to-check.md', [
    ...header('Years to check'),
    ...howTo,
    'Each table is sorted by Deezer popularity: the top rows are drawn most often in the game. Songs with an override are considered reviewed and are not listed.',
    '',
    ...Object.entries(flagged).flatMap(([k, rows]) => [`## ${titles[k]} (${rows.length})`, '', rows.length ? checkTable(rows) : '_None._', '']),
  ]);

  // 5c. Held back from decade pools
  writeMd('held-back.md', [
    ...header('Held back from decade pools'),
    'Songs from the decade playlists whose year lies outside the decade. They are **not** in the decade pool. Most are simply in the wrong playlist — but a popular song here may have a wrong year (e.g. a sampler date): add an override with the original year and it returns to its pool automatically. Songs with an override are not listed.',
    '',
    ...howTo,
    `## Likely wrong year (${suspiciousHeld.length})`,
    '',
    'At least one source (MB / iTunes / Deezer) puts these songs inside the decade — check these first.',
    '',
    suspiciousHeld.length ? checkTable(suspiciousHeld) : '_None._',
    '',
    ...Object.keys(DECADE_RANGES).flatMap(g => {
      const rows = heldRows.filter(r => r.genre === g && !isSuspicious(r));
      return [`## ${g} — all sources agree it's outside the decade (${rows.length})`, '', rows.length ? checkTable(rows) : '_None._', ''];
    }),
  ]);

  // 5d. Gone from playlists
  const goneRows = Object.entries(goneState).flatMap(([g, m]) => {
    const byKey = new Map([...poolOf(g), ...heldOf(g)].map(e => [keyOf(e), e]));
    return Object.entries(m).map(([k, v]) => ({ genre: g, key: k, e: byKey.get(k), since: v.since })).filter(r => r.e);
  }).sort(byRank);
  writeMd('gone-from-playlists.md', [
    ...header('Gone from playlists (kept in pool)'),
    'These songs are no longer in any playlist of their genre, but stay in the pool. Remove one via `src/data/excludes.txt` if it doesn\'t belong anymore.',
    '',
    `**${goneRows.length}** songs.`,
    '',
    ...(goneRows.length ? [
      '| Genre | Artist | Title | Year | Rank | Missing since | Key |',
      '|---|---|---|---|---|---|---|',
      ...goneRows.map(r => `| ${r.genre} | ${esc(r.e.artist)} | ${esc(r.e.title)} | ${fmt(r.e.year)} | ${fmtRank(r.e.rank)} | ${r.since} | \`${r.key}\` |`),
    ] : ['_None._']),
  ]);

  // 5e. Removed songs (permanent log)
  const removedLog = readJson(REMOVED_LOG_FILE, []).slice().reverse();
  writeMd('removed-songs.md', [
    ...header('Removed songs (permanent log)'),
    'Every song ever removed from a pool — newest first. Source: `scripts/data/removed-songs.json` (append-only).',
    '',
    '- **not playable** — Deezer no longer streams any version of it',
    '- **excluded** — listed in `src/data/excludes.txt`',
    '- **karaoke** — karaoke / sound-alike version (artist or title says \"karaoke\", \"made popular by\", \"originally performed by\" …)',
    '',
    `**${removedLog.length}** entries.`,
    '',
    ...(removedLog.length ? [
      '| Date | Genre | Artist | Title | Year | Reason | Key |',
      '|---|---|---|---|---|---|---|',
      ...removedLog.map(r => `| ${r.date} | ${r.genre} | ${esc(r.artist)} | ${esc(r.title)} | ${fmt(r.year)} | ${r.reason} | \`${r.key}\` |`),
    ] : ['_None._']),
  ]);

  // 5e2. Genre outliers: songs whose artist otherwise lives in other genres
  //      (e.g. BAP – Kristallnaach in Schlager although BAP is Deutschrock/NDW)
  const CONTEXT_GENRES = new Set(['für kenner', 'xmas', 'partyhits', 'ballermann', ...Object.keys(DECADE_RANGES)]);
  const styleGenres = allGenres.filter(g => !CONTEXT_GENRES.has(g));
  const artistGenres = new Map(); // artist → genre → song count
  const artistId = (a) => normalizeString(a);
  for (const g of styleGenres) {
    for (const e of poolOf(g)) {
      const m = artistGenres.get(artistId(e.artist)) || new Map();
      m.set(g, (m.get(g) || 0) + 1);
      artistGenres.set(artistId(e.artist), m);
    }
  }
  const outlierRows = [];
  for (const g of styleGenres) {
    for (const e of poolOf(g)) {
      const m = artistGenres.get(artistId(e.artist));
      const total = [...m.values()].reduce((n, v) => n + v, 0);
      const here = m.get(g) || 0;
      const [topGenre, topCount] = [...m.entries()].sort((a, b) => b[1] - a[1])[0];
      // suspicious: the artist has ≥ 3 songs, at most a quarter of them in this genre,
      // and another genre clearly dominates
      if (total >= 3 && here / total <= 0.25 && topGenre !== g && topCount / total >= 0.5) {
        outlierRows.push({ genre: g, e, key: keyOf(e), elsewhere: [...m.entries()].filter(([x]) => x !== g).sort((a, b) => b[1] - a[1]).map(([x, n]) => `${x} ${n}`).join(', '), here, total });
      }
    }
  }
  outlierRows.sort(byRank);
  writeMd('genre-outliers.md', [
    ...header('Genre outliers'),
    'Songs whose artist mostly appears in other genres — e.g. a Deutschrock band in Schlager. A playlist put them there; check whether they really belong. Most popular first.',
    '',
    `Rule: artist has ≥ 3 songs across the style genres, at most 25 % of them in this genre, and another genre has ≥ 50 %. Not checked: ${[...CONTEXT_GENRES].join(', ')} (mixed by design).`,
    '',
    'Doesn\'t belong → add it under `[genre]` to `src/data/excludes.txt`. Fine where it is → nothing to do.',
    '',
    `**${outlierRows.length}** songs.`,
    '',
    ...(outlierRows.length ? [
      '| Genre | Artist | Title | Year | Rank | Artist here | Artist elsewhere |',
      '|---|---|---|---|---|---|---|',
      ...outlierRows.map(r => `| ${r.genre} | ${esc(r.e.artist)} | ${esc(r.e.title)} | ${fmt(r.e.year)} | ${fmtRank(r.e.rank)} | ${r.here} of ${r.total} | ${r.elsewhere} |`),
    ] : ['_None._']),
  ]);

  // 5e3. Possible duplicates: the same song twice in one genre (original + remix / re-release / other credit)
  const titleId = (t) => normalizeString(cleanSongTitle(t)).replace(/(19|20)\d\d$/, '');
  const dupRows = [];
  for (const g of allGenres) {
    const byTitle = new Map();
    for (const e of poolOf(g)) {
      const t = titleId(e.title);
      if (t.length < 3) continue;
      (byTitle.get(t) || byTitle.set(t, []).get(t)).push(e);
    }
    for (const group of byTitle.values()) {
      if (group.length < 2) continue;
      const sameArtist = group.some((a, i) => group.some((b, j) => i !== j && artistsMatch(a.artist, b.artist)));
      dupRows.push({ genre: g, group: [...group].sort((a, b) => (b.rank || 0) - (a.rank || 0)), sameArtist, rank: Math.max(...group.map(e => e.rank || 0)) });
    }
  }
  dupRows.sort((a, b) => Number(b.sameArtist) - Number(a.sameArtist) || b.rank - a.rank);
  writeMd('duplicates.md', [
    ...header('Possible duplicates'),
    'Songs with the same title more than once in one genre — often an original plus a remix, re-release or a version with another credit (e.g. Kerstin Ott and Stereoact – *Die immer lacht*). Same-titled songs by unrelated artists are listed too (marked \"different songs?\") — usually fine.',
    '',
    'Keep one → add the others under `[genre]` to `src/data/excludes.txt` (usually keep the better-known one).',
    '',
    `**${dupRows.length}** groups (${dupRows.filter(r => r.sameArtist).length} with a shared artist).`,
    '',
    ...(dupRows.length ? [
      '| Genre | Versions (most popular first) | Shared artist |',
      '|---|---|---|',
      ...dupRows.map(r => `| ${r.genre} | ${r.group.map(e => `${esc(e.artist)} – ${esc(e.title)} (${fmt(e.year)}, ${fmtRank(e.rank)})`).join('<br>')} | ${r.sameArtist ? 'yes' : 'different songs?'} |`),
    ] : ['_None._']),
  ]);

  // 5f. Songs added in the last online run — to check their years before a release
  const addedRows = Object.entries(addedState.genres).flatMap(([g, keys]) => {
    const inPool = new Map(poolOf(g).map(e => [keyOf(e), e]));
    const inHeld = new Map(heldOf(g).map(e => [keyOf(e), e]));
    return keys.map(k => ({ genre: g, key: k, e: inPool.get(k) || inHeld.get(k), held: !inPool.has(k), c: cache[k] || {} }))
      .filter(r => r.e);
  }).sort(byRank);
  const addedCount = addedRows.length;
  writeMd('added-songs.md', [
    ...header('Songs added in the last online run'),
    `New songs from the playlists in the online run of **${addedState.date ?? '–'}**, most popular first. Check their years before a release — the most popular ones are drawn most often.`,
    '',
    'Notes: ⭐ Goldstück · ✏️ year set manually (override, i.e. reviewed) · ⚠️ year in [years-to-check.md](years-to-check.md) · ⏸ held back (year outside the decade, see [held-back.md](held-back.md))',
    '',
    `**${addedCount}** songs.`,
    '',
    ...(addedCount ? [
      '| Genre | Artist | Title | Year | MB | iTunes | Deezer | Source | Rank | Notes | Key |',
      '|---|---|---|---|---|---|---|---|---|---|---|',
      ...addedRows.map(({ genre, key, e, held, c }) => {
        const notes = [e.gold && '⭐', overrides[key] != null && '✏️', flaggedKeys.has(key) && '⚠️', held && '⏸'].filter(Boolean).join(' ');
        return `| ${genre} | ${esc(e.artist)} | ${esc(e.title)} | **${fmt(e.year)}** | ${fmt(c.mb)} | ${fmt(c.itunes)} | ${fmt(c.deezer)} | ${sourceOf(key)} | ${fmtRank(e.rank)} | ${notes} | \`${key}\` |`;
      }),
      '',
      ...howTo,
    ] : ['_None._']),
  ]);

  // 5g. Start page: pool-review.md
  const allKeys = new Set(allGenres.flatMap(g => [...poolOf(g), ...heldOf(g)].map(keyOf)));
  const unmatchedGold = goldLines.filter(g => !g.key || !allKeys.has(g.key));
  const openChecks = Object.values(flagged).reduce((n, rows) => n + rows.length, 0);
  const topMap = new Map();
  for (const r of [...Object.values(flagged).flat(), ...suspiciousHeld].sort(byRank)) if (!topMap.has(r.key)) topMap.set(r.key, r);
  const topChecks = [...topMap.values()].slice(0, 25);
  const md = [
    '# Song pool review',
    '',
    `Generated ${new Date().toISOString().slice(0, 16).replace('T', ' ')} by \`scripts/build-pools.mjs\`${OFFLINE ? ' (offline)' : ''}${ONLY.length ? ` (--only=${ONLY.join(',')})` : ''}. Do not edit — re-run the script instead.`,
    '',
    '## This run',
    '',
    `- Songs added: ${OFFLINE ? `– (offline run; last online run ${addedState.date ?? '–'}: ${addedCount}, see [added-songs.md](${reportLink('added-songs.md')}))` : `${Object.values(added).reduce((n, l) => n + l.length, 0)} — see [added-songs.md](${reportLink('added-songs.md')})`}`,
    `- Songs removed: ${removed.length}${removed.length ? ` (${removed.map(r => `${r.entry.artist} – ${r.entry.title} [${r.genre}, ${r.reason}]`).join('; ')})` : ''}`,
    `- Gone from playlists (kept): ${goneRows.length}`,
    `- Goldstücke: ${goldLines.length - unmatchedGold.length} of ${goldLines.length} found${unmatchedGold.length ? ` — **not found** (check spelling in \`src/data/goldstuecke.txt\`): ${unmatchedGold.map(g => g.line).join('; ')}` : ''}`,
    ...(failedPlaylists.length ? [`- **Failed playlists** (pool kept as before for those songs): ${failedPlaylists.join('; ')}`] : []),
    ...(textProblems.length ? [`- **Problems in year-corrections.txt / excludes.txt** (${textProblems.length}): ${textProblems.map(esc).join('; ')}`] : []),
    '',
    '## Reports',
    '',
    `- [Possible duplicates](${reportLink('duplicates.md')}) — ${dupRows.length} titles twice in one genre (${dupRows.filter(r => r.sameArtist).length} with a shared artist)`,
    `- [Genre outliers](${reportLink('genre-outliers.md')}) — ${outlierRows.length} songs whose artist mostly appears in other genres`,
    `- [Songs added in the last online run](${reportLink('added-songs.md')}) — ${addedCount} (${addedState.date ?? '–'}), check their years before a release`,
    `- [Years to check](${reportLink('years-to-check.md')}) — ${openChecks} open (${Object.entries(flagged).map(([k, r]) => `${k}: ${r.length}`).join(', ')})`,
    `- [Held back from decade pools](${reportLink('held-back.md')}) — ${heldRows.length}, of which ${suspiciousHeld.length} likely have a wrong year`,
    `- [Gone from playlists](${reportLink('gone-from-playlists.md')}) — ${goneRows.length}`,
    `- [Removed songs](${reportLink('removed-songs.md')}) — ${removedLog.length} in total`,
    '',
    ...(singleLines.length ? [
      '## Einzelsongs',
      '',
      'From `src/data/einzelsongs.txt` — songs added although no playlist contains them. Check that the right version was found.',
      '',
      '| Genre | Line | Found on Deezer | Album | Rank |',
      '|---|---|---|---|---|',
      ...singleLines.map(sl => {
        const hit = sl.problem ? null : singlesCache[`${sl.genre}|${sl.key}`];
        const found = sl.problem ? `**${sl.problem}**` : hit ? `${esc(hit.artist)} – ${esc(hit.matchedTitle || hit.title)} (id ${hit.id})` : (OFFLINE && !(`${sl.genre}|${sl.key}` in singlesCache) ? '_not looked up yet (run online)_' : '**not found**');
        return `| ${sl.genre ?? '–'} | ${esc(sl.line)} | ${found} | ${esc(hit?.album || '')} | ${fmtRank(hit?.rank)} |`;
      }),
      '',
    ] : []),
    '## Genres',
    '',
    '| Genre | Songs | Held back | Gone (kept) | Playlists |',
    '|---|---|---|---|---|',
    ...allGenres.map(g => `| [${g}](${reportLink(`genres/${poolSlug(g)}.md`)}) | ${poolOf(g).length} | ${heldOf(g).length || '–'} | ${Object.keys(goneState[g] || {}).length || '–'} | ${PLAYLIST_MAP[g].length} |`),
    `| **Total** | **${allGenres.reduce((n, g) => n + poolOf(g).length, 0)}** | | | |`,
    '',
    '## Decade audit',
    '',
    ...auditPools(Object.fromEntries(allGenres.map(g => [g, [...poolOf(g), ...heldOf(g)]]))),
    '',
    '## Top 25 open checks by popularity',
    '',
    'Years to check and held-back songs with a likely wrong year — the most popular are drawn most often, so they matter most.',
    '',
    topChecks.length ? checkTable(topChecks) : '_None._',
    '',
    ...howTo,
  ].join('\n');
  fs.writeFileSync(REVIEW_FILE, md);

  // 6. Console summary
  const total = allGenres.reduce((n, g) => n + poolOf(g).length, 0);
  log(`\nDone. ${total} songs in ${allGenres.length} pools.`);
  Object.entries(flagged).forEach(([k, rows]) => rows.length && log(`  ${k}: ${rows.length}`));
  log(`  held back: ${heldRows.length} (${suspiciousHeld.length} likely wrong year), gone from playlists: ${goneRows.length}`);
  if (removed.length) log(`  removed: ${removed.length} (logged in ${path.relative(ROOT, REMOVED_LOG_FILE)})`);
  if (failedPlaylists.length) log(`  FAILED playlists: ${failedPlaylists.length} — see review`);
  if (goldLines.length) log(`  Goldstücke: ${goldLines.length - unmatchedGold.length}/${goldLines.length} found${unmatchedGold.length ? ` — not found: ${unmatchedGold.map(g => g.line).join('; ')}` : ''}`);
  log(`Review: ${path.relative(ROOT, REVIEW_FILE)} (details in ${path.relative(ROOT, REPORTS_DIR)}/)`);
};

main().catch((e) => { console.error(e); process.exit(1); });
