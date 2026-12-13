import { Difficulty, Song } from '../types';
import {
  songKey,
  getYearFromString,
  cleanSongTitle,
  cleanAndNormalizeTitle,
  cleanQueryForYearSearch,
  buildMusicBrainzQuery,
  earliestMusicBrainzYear,
  earliestItunesYear,
} from '../utils/stringUtils';
import { GENRE_MAP, PLAYLIST_MAP, poolSlug } from '../data/playlists';
import { shuffleArray, weightedSample } from '../utils/arrayUtils';

const SEARCH_TERMS = ['pop music', 'rock music', 'party hits', '90s hits', '2000s hits', 'dance music', 'chart hits'];

/**
 * Custom JSONP fetcher for Deezer API.
 * Bypasses CORS completely directly in the client.
 */
const fetchDeezerJsonp = (url: string): Promise<any> => {
  const callbackName = 'deezer_callback_' + Math.round(100000 * Math.random());
  return new Promise((resolve, reject) => {
    const hasParams = url.includes('?');
    // Deezer uses output=jsonp to trigger JSONP response mode
    const jsonpUrl = `${url}${hasParams ? '&' : '?'}output=jsonp&callback=${callbackName}`;
    
    const script = document.createElement('script');
    script.src = jsonpUrl;
    script.async = true;
    
    const timeoutId = setTimeout(() => {
      cleanup();
      reject(new Error(`Deezer JSONP timed out for url: ${url}`));
    }, 2000);

    (window as any)[callbackName] = (data: any) => {
      clearTimeout(timeoutId);
      if (data && data.error) {
        reject(new Error(data.error.message || "Deezer API Error"));
      } else {
        resolve(data);
      }
      cleanup();
    };
    
    script.onerror = () => {
      clearTimeout(timeoutId);
      reject(new Error(`Deezer JSONP load failed for url: ${url}`));
      cleanup();
    };
    
    const cleanup = () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
      delete (window as any)[callbackName];
    };
    
    document.body.appendChild(script);
  });
};

const fetchWithTimeout = async (url: string, options: RequestInit = {}, timeoutMs = 1200): Promise<Response> => {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    clearTimeout(id);
    return response;
  } catch (error) {
    clearTimeout(id);
    throw error;
  }
};

/**
 * Fetches the original release year of a track on-the-fly.
 * Only used for songs that do not come with a verified year from a pool file
 * (i.e. the live "Charts" genre, or a genre whose pool has not been built yet).
 * Cascade: MusicBrainz → iTunes (dev proxy / proxy.php / AllOrigins) → Deezer track metadata.
 */
export const fetchTrackYear = async (trackId: number, title: string, artist: string): Promise<string> => {
  const cleanTitle = cleanSongTitle(title);

  // 1. MusicBrainz (CORS-friendly, very accurate for original years)
  try {
    const mbUrl = `https://musicbrainz.org/ws/2/recording/?query=${encodeURIComponent(buildMusicBrainzQuery(title, artist))}&limit=100&fmt=json`;
    const res = await fetchWithTimeout(mbUrl, {
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'MelodyMatch ( https://github.com/netlusche/MelodyMatch )'
      }
    }, 1500);
    if (res.ok) {
      const data = await res.json();
      const year = earliestMusicBrainzYear(data.recordings);
      if (year) {
        console.log(`Fetched original year via MusicBrainz for "${artist} - ${cleanTitle}":`, year);
        return year.toString();
      }
    }
  } catch (e) {
    console.warn("MusicBrainz year fetch failed, cascading to iTunes...", e);
  }

  // 2. iTunes (cascading proxies)
  const query = cleanQueryForYearSearch(artist, title);
  const itunesUrl = `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&media=music&limit=10`;
  const itunesSources: { label: string; url: string; timeout: number }[] = [
    { label: 'dev proxy', url: `/api-itunes/search?term=${encodeURIComponent(query)}&media=music&limit=10`, timeout: 1000 },
    { label: 'local PHP proxy', url: `./proxy.php?term=${encodeURIComponent(query)}&media=music&limit=10`, timeout: 1000 },
    { label: 'AllOrigins', url: `https://api.allorigins.win/raw?url=${encodeURIComponent(itunesUrl)}`, timeout: 1500 },
  ];
  for (const src of itunesSources) {
    try {
      const res = await fetchWithTimeout(src.url, {}, src.timeout);
      if (res.ok) {
        const data = await res.json();
        const year = earliestItunesYear(data?.results, title, artist);
        if (year) {
          console.log(`Fetched original year via ${src.label} for "${query}":`, year);
          return year.toString();
        }
      }
    } catch {
      // try next source
    }
  }

  // 3. Fallback: Deezer track details (might be a compilation year, but safe fallback)
  const deezerYear = await fetchDeezerReleaseYear(trackId);
  if (deezerYear) {
    console.log(`Fetched fallback year via Deezer for "${query}":`, deezerYear);
    return deezerYear;
  }

  return new Date().getFullYear().toString(); // last resort
};

/**
 * Release year from Deezer's track details (one quick JSONP call). Can be a compilation
 * or remaster year, but is far closer than "this year" — used when the full lookup is too slow.
 */
export const fetchDeezerReleaseYear = async (trackId: number): Promise<string | null> => {
  try {
    const data = await fetchDeezerJsonp(`https://api.deezer.com/track/${trackId}`);
    return data?.release_date ? getYearFromString(data.release_date) : null;
  } catch (e) {
    console.warn("Deezer year fetch failed:", e);
    return null;
  }
};

// ── Song pools ────────────────────────────────────────────────────────────────

/** Entry format of src/data/pools/<slug>.json (generated by scripts/build-pools.mjs). */
interface PoolEntry {
  id: number;
  title: string;
  artist: string;
  album: string;
  cover: string;
  year: number;
  rank?: number; // Deezer popularity
  gold?: boolean; // listed in src/data/goldstuecke.txt
}

// Lazy loaders — each pool file becomes its own chunk, loaded only when its genre is selected.
const POOL_LOADERS = import.meta.glob<PoolEntry[]>('../data/pools/*.json', { import: 'default' });

const loadPool = async (genreId: string): Promise<PoolEntry[] | null> => {
  const loader = POOL_LOADERS[`../data/pools/${poolSlug(genreId)}.json`];
  if (!loader) return null;
  try {
    return await loader();
  } catch (e) {
    console.error('Failed to load song pool for', genreId, e);
    return null;
  }
};

const BLACKLIST = [
  'die drei ???',
  'die drei !!!',
  'bibi blocksberg',
  'tkkg',
  'benjamin blümchen',
  'hörspiel',
  'folge',
  'kapitel',
  'teufelsberg',
  'weihnachtsspiel'
];

const isAudioPlay = (title: string, artist: string): boolean => {
  const titleLower = title.toLowerCase();
  const artistLower = artist.toLowerCase();
  return BLACKLIST.some(term => titleLower.includes(term) || artistLower.includes(term));
};

/** Maps a raw Deezer track object to a Song (null if unusable). */
const songFromDeezer = (t: any): Song | null => {
  if (!t || !t.preview || !t.title || !t.artist?.name || !t.album?.cover_big) return null;
  return {
    id: t.id,
    title: cleanSongTitle(t.title),
    artist: t.artist.name,
    // Left blank, loaded on-the-fly on BEGIN_TURN
    year: '',
    previewUrl: t.preview,
    artworkUrl: t.album.cover_big,
    album: t.album?.title,
    rank: t.rank,
  };
};

/** Maps a pool entry to a Song. previewUrl is filled in right before the song is played. */
const songFromPool = (p: PoolEntry): Song => ({
  id: p.id,
  title: p.title,
  artist: p.artist,
  year: p.year ? p.year.toString() : '',
  previewUrl: '',
  artworkUrl: p.cover,
  album: p.album,
  rank: p.rank,
  gold: p.gold,
});

const fetchLiveTracks = async (url: string): Promise<Song[]> => {
  const data = await fetchDeezerJsonp(url);
  return (data?.data || []).map(songFromDeezer).filter(Boolean) as Song[];
};

const DEFAULT_RANK = 300_000; // for songs without a Deezer rank
const GOLD_RANK = 700_000;    // Goldstücke are drawn like a big hit
const MIN_RANK = 1_000;
const UNWEIGHTED_GENRES = ['für kenner'];

/**
 * How each difficulty draws songs from a genre:
 * - topShare/minTop: only the best-known part of the genre is used (at least minTop songs)
 * - power: weight = popularity^power (3 → twice as popular = eight times as likely)
 * - surprise: share drawn completely at random from the rest, ignoring popularity
 * Popularity is relative to the genre: "easy" Goth still means well-known Goth.
 */
const DIFFICULTY_SETTINGS: Record<Difficulty, { topShare: number; minTop: number; power: number; surprise: number }> = {
  easy:   { topShare: 0.25, minTop: 150, power: 4, surprise: 0 },
  medium: { topShare: 1,    minTop: 0,   power: 3, surprise: 0.1 },
  hard:   { topShare: 1,    minTop: 0,   power: 1, surprise: 0.3 },
};

const effectiveRank = (s: Song): number =>
  s.gold ? Math.max(s.rank || 0, GOLD_RANK) : s.rank && s.rank > 0 ? s.rank : DEFAULT_RANK;

/**
 * Draws `count` songs from one genre according to the difficulty.
 * Unweighted genres ("Für Kenner") are always drawn completely at random.
 */
/**
 * Artist damping: each song's weight is divided by (songs of its artist in this genre)^ARTIST_DAMPING.
 * Without it, an artist with 48 songs (Pink Floyd in the 70s) showed up in ~3 of 4 games just
 * because of the sheer number of songs. 0.75 (simulated): big catalogues count ~n^0.25 instead of n,
 * popularity per game stays the same — 1.0 would let one-hit wonders dominate instead.
 */
const ARTIST_DAMPING = 0.75;
const artistCounts = (songs: Song[]): Map<string, number> => {
  const counts = new Map<string, number>();
  for (const s of songs) counts.set(s.artist, (counts.get(s.artist) || 0) + 1);
  return counts;
};

const drawFromGenre = (songs: Song[], count: number, difficulty: Difficulty, unweighted: boolean): Song[] => {
  if (unweighted) {
    // still random (no popularity), but big catalogues don't crowd out everyone else
    const counts = artistCounts(songs);
    return weightedSample(songs, count, s => 1 / counts.get(s.artist)! ** ARTIST_DAMPING);
  }
  const { topShare, minTop, power, surprise } = DIFFICULTY_SETTINGS[difficulty];
  let candidates = songs;
  if (topShare < 1) {
    const topCount = Math.min(songs.length, Math.max(minTop, Math.round(songs.length * topShare), count));
    candidates = [...songs].sort((a, b) => effectiveRank(b) - effectiveRank(a)).slice(0, topCount);
  }
  const surpriseCount = Math.round(count * surprise);
  const counts = artistCounts(candidates);
  const weighted = weightedSample(candidates, count - surpriseCount,
    s => Math.max(effectiveRank(s), MIN_RANK) ** power / counts.get(s.artist)! ** ARTIST_DAMPING);
  const picked = new Set(weighted);
  const extra = shuffleArray(candidates.filter(s => !picked.has(s))).slice(0, surpriseCount);
  return [...weighted, ...extra];
};

export const fetchSongs = async (count: number, genres: string[] = ['all'], difficulty: Difficulty = 'medium'): Promise<Song[]> => {
  try {
    const termsToSearch = genres.length === 0 ? ['all'] : genres;

    // One list per selected genre — each genre gets an equal share of the game (see below)
    const perGenre: { songs: Song[]; unweighted: boolean }[] = [];
    for (const term of termsToSearch) {
      const collected: Song[] = [];
      perGenre.push({ songs: collected, unweighted: UNWEIGHTED_GENRES.includes(term) });
      try {
        if (term === 'all') {
          // Global top tracks chart — always live
          collected.push(...await fetchLiveTracks(`https://api.deezer.com/chart/0/tracks?limit=300`));
          continue;
        }

        // Prefer the pre-built pool with verified years
        const pool = await loadPool(term);
        if (pool && pool.length > 0) {
          const songs = pool.map(songFromPool);
          collected.push(...songs);
          continue;
        }

        if (GENRE_MAP[term] !== undefined) {
          // Genre chart (live)
          collected.push(...await fetchLiveTracks(`https://api.deezer.com/chart/${GENRE_MAP[term]}/tracks?limit=300`));
        } else if (PLAYLIST_MAP[term] !== undefined) {
          // No pool built yet → fall back to fetching the curated playlists live
          const lists = await Promise.all(PLAYLIST_MAP[term].map(async (pid) => {
            try {
              return await fetchLiveTracks(`https://api.deezer.com/playlist/${pid}/tracks?limit=300`);
            } catch (e) {
              console.error("Deezer playlist fetch failed for pid:", pid, e);
              return [];
            }
          }));
          lists.forEach(l => collected.push(...l));
        } else {
          // Fallback search
          collected.push(...await fetchLiveTracks(`https://api.deezer.com/search?q=${encodeURIComponent(term)}&limit=300`));
        }
      } catch (e) {
        console.error("Song fetch failed for term", term, e);
      }
    }

    // Filter audio plays and deduplicate across genres using normalized keys
    const uniqueKeys = new Set<string>();
    const filterAndDeduplicate = (songs: Song[]) => songs.filter(s => {
      if (isAudioPlay(s.title, s.artist)) return false;
      if (unavailableTrackIds.has(s.id)) return false;
      const key = songKey(s.title, s.artist);
      if (uniqueKeys.has(key)) return false;
      uniqueKeys.add(key);
      return true;
    });

    // A song in several selected genres counts for the genre selected first —
    // except "Für Kenner": it is about deep cuts, so shared songs always belong there
    // (drawn at random, popularity must not decide), whatever order the genres were picked in
    const dedupeOrder = [...perGenre].sort((a, b) => Number(b.unweighted) - Number(a.unweighted));
    const deduped = new Map(dedupeOrder.map(g => [g, filterAndDeduplicate(g.songs)]));
    const groups = perGenre
      .map(g => ({ songs: deduped.get(g)!, unweighted: g.unweighted }))
      .filter(g => g.songs.length > 0);
    const total = groups.reduce((n, g) => n + g.songs.length, 0);

    // Fallback: If we don't have enough tracks, fill up from Deezer global top charts
    if (total < count) {
      console.warn(`Song pool size (${total}) is less than requested count (${count}). Fetching fallback tracks from global charts...`);
      try {
        const fallback = filterAndDeduplicate(await fetchLiveTracks(`https://api.deezer.com/chart/0/tracks?limit=300`));
        if (fallback.length) groups.push({ songs: fallback, unweighted: false });
      } catch (e) {
        console.error("Failed to fetch fallback tracks from global charts:", e);
      }
    }

    // Equal share per genre, so small genres (Goth, NDW, …) don't drown in big pools (80s, Rock).
    // Smallest genres first: whatever a genre can't fill is passed on to the remaining ones.
    const chosen: Song[] = [];
    let left = count;
    const bySize = [...groups].sort((a, b) => a.songs.length - b.songs.length);
    bySize.forEach((group, i) => {
      const quota = Math.min(group.songs.length, Math.round(left / (bySize.length - i)));
      chosen.push(...drawFromGenre(group.songs, quota, difficulty, group.unweighted));
      left -= quota;
    });
    return shuffleArray(chosen);
  } catch (error) {
    console.error("Failed to fetch songs:", error);
    return [];
  }
};

// ── Preview handling ─────────────────────────────────────────────────────────

/** Track IDs Deezer reported as not playable during this session. */
const unavailableTrackIds = new Set<number>();

export const isTrackUnavailable = (id: number): boolean => unavailableTrackIds.has(id);

/**
 * Makes sure a song has a fresh, playable preview URL.
 * - Pool songs carry no preview URL → fetched from Deezer by track ID.
 * - Returns null if Deezer says the track is not playable (it is then skipped for the session).
 * - On network errors the song is returned unchanged (caller decides what to do).
 */
export const prepareSongForPlayback = async (song: Song): Promise<Song | null> => {
  if (song.previewUrl) return song;
  try {
    const data = await fetchDeezerJsonp(`https://api.deezer.com/track/${song.id}`);
    if (data?.readable === false || !data?.preview) {
      unavailableTrackIds.add(song.id);
      return null;
    }
    return { ...song, previewUrl: data.preview };
  } catch (e) {
    console.warn('Preview fetch failed for track', song.id, e);
    return song;
  }
};

/**
 * Refresh preview URLs for a list of songs by re-fetching each track from Deezer.
 * Deezer CDN preview URLs contain expiry tokens and become invalid after ~1-2 hours.
 * Failures are silently ignored — the original URL is kept as fallback.
 */
export const refreshPreviewUrls = async (songs: Song[]): Promise<Song[]> => {
  const refreshed = await Promise.all(
    songs.map(async (song) => {
      try {
        const data = await fetchDeezerJsonp(`https://api.deezer.com/track/${song.id}`);
        if (data?.preview) return { ...song, previewUrl: data.preview };
      } catch {
        // Keep original URL on failure
      }
      return song;
    })
  );
  return refreshed;
};
