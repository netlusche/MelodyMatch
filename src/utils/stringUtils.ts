export const normalizeString = (str: string) => {
  if (!str) return "";
  // NFC first: Deezer sometimes sends decomposed umlauts ("a" + "¨"), which would
  // otherwise give a different key than the same text typed normally
  return str.normalize('NFC').toLowerCase()
    .replace(/\(.*?\)/g, '') // remove anything in parentheses
    .replace(/\[.*?\]/g, '') // remove anything in brackets
    .replace(/\s-.*?$/g, '') // remove anything after a spaced hyphen
    .replace(/feat\..*|ft\..*/g, '') // remove featuring artists
    .replace(/[^a-z0-9]/g, '') // strip all remaining punctuation and whitespace
    .trim();
};

// ── Song title / year matching helpers ─────────────────────────────────────
// Shared by the app (src/services/api.ts) and the pool build script
// (scripts/build-pools.mjs). Keep this file free of imports so Node can load it directly.

export const getYearFromString = (dateStr: string): string | null => {
  if (!dateStr) return null;
  const parsed = new Date(dateStr).getFullYear();
  if (isNaN(parsed) || parsed < 1900 || parsed > new Date().getFullYear() + 2) {
    // Regex fallback to find any 4-digit year starting with 19 or 20
    const match = dateStr.match(/\b(19\d\d|20\d\d)\b/);
    return match ? match[1] : null;
  }
  return parsed.toString();
};

export const cleanSongTitle = (title: string): string => {
  if (!title) return "";
  let clean = title
    .replace(/\(.*?(remaster|live|edit|version|mono|stereo|anniversary|deluxe|mix|remix|re-?recorded|recorded).*?\)/gi, '')
    .replace(/\[.*?(remaster|live|edit|version|mono|stereo|anniversary|deluxe|mix|remix|re-?recorded|recorded).*?\]/gi, '')
    .replace(/\s+-\s+.*?(remaster|live|edit|version|mono|stereo|anniversary|deluxe|mix|remix|re-?recorded|recorded).*?$/gi, '')
    .trim();
  return clean || title;
};

export const cleanAndNormalizeTitle = (title: string): string => {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '') // remove punctuation except spaces
    .split(/\s+/)                // split into words
    .map(word => {
      // Remove trailing 's' to normalize plurals/possessives
      if (word.length > 2 && word.endsWith('s') && !word.endsWith('ss')) {
        return word.slice(0, -1);
      }
      return word;
    })
    .filter(Boolean)
    .join('');
};

export const generateTitleVariations = (title: string): string[] => {
  const cleanTitle = cleanSongTitle(title);
  const variations = new Set<string>();
  variations.add(cleanTitle);

  // 1. Straight vs Curly Apostrophes replacement
  if (cleanTitle.includes("'") || cleanTitle.includes("’")) {
    const straight = cleanTitle.replace(/’/g, "'");
    const curly = cleanTitle.replace(/'/g, "’");
    const stripped = cleanTitle.replace(/['’]/g, "");
    variations.add(straight);
    variations.add(curly);
    variations.add(stripped);
  }

  // 2. If there are words ending in 's' without apostrophe, try adding it
  const words = cleanTitle.split(/\s+/);
  let changed = false;
  const newWordsStraight = words.map(word => {
    if (word.length > 2 && word.endsWith('s') && !word.endsWith('ss') && !word.includes("'") && !word.includes("’")) {
      changed = true;
      return word.slice(0, -1) + "'s";
    }
    return word;
  });
  if (changed) {
    const withStraight = newWordsStraight.join(' ');
    variations.add(withStraight);
    variations.add(withStraight.replace(/'/g, "’"));
  }

  return Array.from(variations);
};

export const cleanQueryForYearSearch = (artist: string, title: string): string => {
  const cleanTitle = cleanSongTitle(title);
  // Strip featuring artist suffixes
  const cleanArtist = artist.replace(/\s+(feat|ft)\.?\s+.*$/gi, '').trim();

  return `${cleanArtist} ${cleanTitle}`;
};

export const cleanLuceneQuery = (str: string): string => {
  return str
    .replace(/[+\-&|!(){}\[\]^"~*?:\\\/]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
};

/**
 * Dedupe key for a song — identical in the app and in scripts/build-pools.mjs.
 * Pool files, year overrides and exclude lists are all keyed by this.
 */
export const songKey = (title: string, artist: string): string =>
  `${normalizeString(title)}-${normalizeString(artist)}`;

/** Strips "feat./ft." suffixes from an artist name. */
export const cleanArtistName = (artist: string): string =>
  artist.replace(/\s+(feat|ft)\.?\s+.*$/gi, '').trim();

/** Lucene query for the MusicBrainz recording search (artist + all title variations). */
export const buildMusicBrainzQuery = (title: string, artist: string): string => {
  const recordingClauses = generateTitleVariations(title)
    .map(v => `recording:"${cleanLuceneQuery(v)}"`)
    .join(' OR ');
  return `artist:"${cleanLuceneQuery(cleanArtistName(artist))}" AND (${recordingClauses})`;
};

/** Earliest plausible `first-release-date` year from MusicBrainz recordings, or null. */
export const earliestMusicBrainzYear = (recordings: any[]): number | null => {
  const maxYear = new Date().getFullYear() + 2;
  const years: number[] = [];
  (recordings || []).forEach((rec: any) => {
    const dateStr = rec['first-release-date'];
    if (dateStr && dateStr.length >= 4) {
      const y = parseInt(dateStr.substring(0, 4), 10);
      if (!isNaN(y) && y >= 1900 && y <= maxYear) years.push(y);
    }
  });
  return years.length > 0 ? Math.min(...years) : null;
};

/** Earliest release year among iTunes results whose track name matches the title, or null. */
/**
 * Splits an artist credit into its single artists, normalized for comparison:
 * "Muse feat. Ellie Goulding" → ["muse", "elliegoulding"], "The Cure" → ["cure"].
 * Separators: feat./ft./featuring, &, and, with, x, vs., comma, slash, plus.
 */
export const artistParts = (artist: string): string[] =>
  (artist || '')
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .split(/\s*(?:,|&|\+|\/|\bfeat\b\.?|\bft\b\.?|\bfeaturing\b|\band\b|\bwith\b|\bx\b|\bvs\b\.?)\s*/)
    .map(p => p.trim().replace(/^the\s+/, '').replace(/[^a-z0-9]/g, ''))
    .filter(Boolean);

/** True if the two credits share at least one artist (whole names, not substrings). */
export const artistsMatch = (a: string, b: string): boolean => {
  const partsA = new Set(artistParts(a));
  return artistParts(b).some(p => partsA.has(p));
};

/**
 * Earliest iTunes release year among results with the same title — and, if an artist is
 * given, the same artist (otherwise a same-titled song by someone else wins, e.g.
 * Aimee Mann's "Patient Zero" from 2017 for Taylor Swift's from 2026).
 */
export const earliestItunesYear = (results: any[], title: string, artist?: string): number | null => {
  const targetNorm = cleanAndNormalizeTitle(cleanSongTitle(title));
  const years: number[] = [];
  (results || []).forEach((r: any) => {
    if (r.trackName && r.releaseDate) {
      if (artist && !artistsMatch(artist, r.artistName || '')) return;
      if (cleanAndNormalizeTitle(cleanSongTitle(r.trackName)) === targetNorm) {
        const y = getYearFromString(r.releaseDate);
        if (y) years.push(parseInt(y, 10));
      }
    }
  });
  return years.length > 0 ? Math.min(...years) : null;
};
