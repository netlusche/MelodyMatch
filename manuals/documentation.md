# MelodyMatch — System Documentation

## Table of Contents

1. [Overview](#1-overview)
2. [Tech Stack & Project Structure](#2-tech-stack--project-structure)
3. [State Management](#3-state-management)
4. [Game Flow](#4-game-flow)
5. [Audio System](#5-audio-system)
6. [Song Pool & Genre System](#6-song-pool--genre-system)
7. [Release Year Lookup](#7-release-year-lookup)
8. [Song Info: Wikipedia & Genius](#8-song-info-wikipedia--genius)
9. [Liked Songs & Player Modals](#9-liked-songs--player-modals)
10. [UI Components](#10-ui-components)
11. [Themes & Canvas Animations](#11-themes--canvas-animations)
12. [Localization](#12-localization)
13. [PWA](#13-pwa)
14. [Build & Deployment](#14-build--deployment)
15. [Known Design Decisions & Constraints](#15-known-design-decisions--constraints)

---

## 1. Overview

MelodyMatch is a **local multiplayer music quiz** — one device, passed between players. No account required, no backend. Players guess the title, artist, and release year of 30-second song previews fetched live from Deezer. The app is installable as a PWA on iOS and Android directly from the browser.

The application is a pure **static single-page app**: all API calls are made directly from the browser using JSONP (Deezer) or public REST endpoints (MusicBrainz, Wikipedia). The only optional server-side component is a thin PHP proxy for iTunes year lookups on PHP-enabled hosting.

---

## 2. Tech Stack & Project Structure

| Layer | Technology |
|---|---|
| Framework | React 18 + TypeScript |
| Build tool | Vite 5 |
| Styling | Pure CSS (`src/styles.css`) — no CSS framework |
| Icons | lucide-react |
| Confetti | canvas-confetti |
| State | React `useReducer` + Context |
| Persistence | `localStorage` |
| APIs | Deezer (JSONP), MusicBrainz, iTunes, Wikipedia, Genius (URL only) |
| PWA | vite-plugin-pwa + Workbox |

### Directory Structure

```
src/
├── App.tsx                    # Root component, phase router
├── main.tsx                   # React entry point
├── styles.css                 # Global styles, themes, animations
├── pwa.d.ts                   # Type reference for virtual:pwa-register/react
├── vite-env.d.ts              # Vite client types (import.meta.glob)
├── data/
│   ├── playlists.ts           # PLAYLIST_MAP, GENRE_MAP, DECADE_RANGES, poolSlug (import-free, shared with the script)
│   ├── pools/*.json           # Generated song pools, one per genre (do not edit — re-run the script)
│   ├── year-corrections.txt   # Manual year corrections, "Artist – Title = Year" (always win, = reviewed)
│   ├── goldstuecke.txt        # Favourite songs ("Artist – Title" per line), drawn like a big hit
│   ├── einzelsongs.txt        # Songs added to a genre although no playlist has them ([genre] + "Artist – Title")
│   └── excludes.txt           # Songs removed from all pools ([*]) or a single genre ([genre] + "Artist – Title")
├── types/
│   └── index.ts               # Shared TypeScript types (Song, Player, GameState, ...)
├── state/
│   ├── GameContext.tsx         # Context provider, localStorage sync
│   └── gameReducer.ts         # Pure reducer + initialState + GameAction types
├── services/
│   ├── api.ts                  # Deezer JSONP, pool loading, weighted draw, preview prefetch, live year lookup
│   ├── audio.ts                # AudioManager singleton (iOS unlock, playback)
│   └── infoService.ts          # Wikipedia cascade, Genius URL generation
├── components/
│   ├── BackgroundEffects.tsx   # Canvas animation loop (theme-specific)
│   ├── SetupScreen.tsx         # Player setup, genre selection entry, liked songs
│   ├── GenreScreen.tsx         # Genre/decade multi-select, difficulty, Christmas season
│   ├── PassDeviceScreen.tsx    # Pass-the-device interstitial, year pre-fetch
│   ├── QuizScreen.tsx          # Active quiz: audio playback, answer grid
│   ├── TurnResultScreen.tsx    # Per-turn score summary
│   ├── FinalResultsScreen.tsx  # Winner screen, full round history
│   ├── FavoritesModal.tsx      # Liked Songs player modal
│   ├── RoundReplayModal.tsx    # Round Replay player modal
│   ├── TrackInfoModal.tsx      # Wikipedia summary + Genius link modal
│   ├── PlaylistExportModal.tsx # Export liked songs as .m3u / .csv / text
│   ├── LikedSongsFullOverlay.tsx # Overlay shown when 20-song limit is reached
│   └── UpdatePrompt.tsx        # PWA update toast (shown outside active rounds)
├── hooks/
│   └── useWakeLock.ts          # Screen Wake Lock hook (prevents screen dimming during game)
├── i18n/
│   └── translations.ts         # EN + DE translation strings
└── utils/
    ├── arrayUtils.ts            # Fisher-Yates shuffle, weightedSample (Efraimidis–Spirakis)
    ├── confettiColors.ts        # Per-theme confetti color sets
    ├── favorites.ts             # localStorage read/write for liked songs (incl. clearFavorites)
    └── stringUtils.ts           # songKey, title cleaning, MusicBrainz/iTunes year helpers (import-free, shared with the script)

scripts/
├── build-pools.mjs              # Local pool builder (Node ≥ 23, imports the .ts files above directly)
├── pool-review.md               # Generated start page after every run (summary, genre table, top open checks)
├── reports/                     # Generated detail reports (rewritten on every run, also --offline)
│   ├── genres/<slug>.md         # All songs of a genre by popularity (year, rank, year source, notes)
│   ├── years-to-check.md        # No MB match + sources disagree, MB later than Deezer, pre-1950
│   ├── held-back.md             # Songs outside their decade — "likely wrong year" section first
│   ├── gone-from-playlists.md   # Kept songs no longer in any playlist of their genre
│   └── removed-songs.md         # Readable view of removed-songs.json
└── data/
    ├── year-cache.json          # Looked-up years per song key (makes re-runs incremental)
    ├── held-back.json           # Songs outside their decade, kept out of the decade pools
    ├── gone.json                # Songs gone from their playlists, with the date first noticed
    └── removed-songs.json       # Permanent, append-only log of removed songs (date, genre, reason)
```

---

## 3. State Management

### GameState

Defined in `src/types/index.ts`. The full state shape:

```typescript
interface GameState {
  lang: Language;               // 'en' | 'de'
  theme: Theme;                 // one of 15 theme keys
  players: Player[];
  currentPlayerIndex: number;
  currentRound: number;
  totalRounds: number;
  phase: GamePhase;             // 'LANDING' | 'SETUP' | 'GENRE_SELECTION' | 'PASS_DEVICE' | 'QUIZ' | 'TURN_RESULT' | 'FINAL_RESULTS'
  songPool: Song[];
  currentSong: Song | null;
  currentStep: QuestionStep;    // 'TITLE' | 'ARTIST' | 'YEAR'
  turnPoints: number;
  turnResults: { title: number; artist: number; year: number };
  history: PlayedSong[];
  genres: string[];
}
```

### Reducer

`src/state/gameReducer.ts` — a pure function with no side effects. Notable actions:

| Action | Trigger |
|---|---|
| `GO_TO_SETUP` | "Let's Play!" clicked on Landing Screen → `SETUP` |
| `CONTINUE_TO_GENRES` | Player setup confirmed |
| `START_GAME` | Genres confirmed, pool fetch begins |
| `SET_SONG_POOL` | Pool fetch completed |
| `BEGIN_TURN` | Player clicks "Begin Turn" (anchors audio unlock) |
| `ANSWER_STEP` | Player selects an answer |
| `NEXT_STEP` | Advance TITLE → ARTIST → YEAR |
| `END_TURN` | Turn completed, score added to history |
| `NEXT_TURN` | Advance to next player/round |
| `UPDATE_SONG_YEAR` | Year lookup result arrives asynchronously |
| `PLAY_AGAIN` | Keep players, go back to `SETUP` (change settings) |
| `PLAY_AGAIN_SAME` | Fresh pool fetched async; keep players + genres; go to `PASS_DEVICE` |
| `RESET_GAME` | Full reset to `initialState` → `LANDING` (keeps theme) |
| `SET_THEME` | Theme changed from dropdown |

### Context & localStorage Sync

`src/state/GameContext.tsx` wraps the reducer in a React Context. State is persisted to `localStorage` via a debounced `useEffect` (300ms delay) to avoid blocking the main thread on rapid state transitions:

```typescript
useEffect(() => {
  const timer = setTimeout(() => saveGameState(state), 300);
  return () => clearTimeout(timer);
}, [state]);
```

On mount, the stored state is rehydrated. This allows the game to survive accidental page refreshes mid-round.

---

## 4. Game Flow

```
LANDING → SETUP → GENRE_SELECTION → PASS_DEVICE → QUIZ → TURN_RESULT → [next player...]
                                                                        → FINAL_RESULTS
                                                                             │
                                        ┌────────── PLAY_AGAIN_SAME ────────┘
                                        │           (fresh pool, same players/genres)
                                        └──────────► PASS_DEVICE
                                        RESET_GAME ──────────────────────► LANDING
```

- **LANDING**: Splash screen shown on fresh sessions and after `RESET_GAME`. Logo, title, tagline, "Let's Play!" button, Social Share Bar. Existing `localStorage` sessions bypass this screen (state rehydration overrides `initialState`).
- **SETUP**: Players add their names, set round count and language. Liked Songs are displayed here.
- **GENRE_SELECTION**: One or more genres/decades are selected. Confirming triggers `fetchSongs()` in the background.
- **PASS_DEVICE**: Device is passed to the active player. Year pre-fetch (`fetchTrackYear`) runs asynchronously during this screen.
- **QUIZ**: Audio plays. Three sequential steps (TITLE, ARTIST, YEAR) with multiple-choice grids and a 30-second timer.
- **TURN_RESULT**: Score breakdown for the completed turn.
- **FINAL_RESULTS**: Leaderboard, full played-songs history, Round Replay Player modal. Primary button: "Play Again" → fetches new pool async → `PLAY_AGAIN_SAME`. "Start over" in the persistent footer bar → `RESET_GAME` → `LANDING`.

---

## 5. Audio System

`src/services/audio.ts` — singleton `AudioManager` class, exported as `audioManager`.

### iOS Safari Autoplay Problem

iOS Safari blocks `audio.play()` unless it is called **synchronously within a user gesture** (tap/click). If the play promise is not anchored to the gesture, it rejects with `NotAllowedError`.

### Solution: Silent WAV + Gesture Anchoring

When any user interaction is detected (touch, click, keydown), `AudioManager` plays a 1-byte silent WAV data URI. This "unlocks" the audio element and sets `isUnlocked = true`. From that point, `playSong()` calls succeed without requiring a new gesture.

`BEGIN_TURN` dispatches immediately on the "Begin Turn" button click — the audio play call sits inside that synchronous gesture handler, ensuring it is always anchored.

### NotAllowedError vs. Resource Errors

A critical distinction in `playSong()`:

```typescript
return audio.play().catch(err => {
  if (err.name === 'NotAllowedError') {
    // Autoplay policy block — re-register unlock listeners
    this.isUnlocked = false;
    this.registerUnlockListeners();
  } else {
    // Broken URL or network error — do NOT reset unlock state
    console.warn("Playback failed (resource/network error):", err);
  }
  throw err;
});
```

Before this fix, any failed `play()` call — including a broken preview URL — would reset `isUnlocked = false`, permanently locking audio until the next user gesture. The error type check prevents this deadlock.

---

## 6. Song Pool & Genre System

See **[api.md — Section 1](api.md#1-initial-song-pool-fetch)** for the full reference, including GENRE_MAP, PLAYLIST_MAP tables, JSONP fetcher, deduplication, Fisher-Yates shuffle, and Hörspiel filtering.

**Summary (since 0.8.0):**

- **Source of truth**: `src/data/playlists.ts` — `PLAYLIST_MAP` maps every genre/decade key (incl. `hip-hop` and the new `xmas`) to Deezer playlist IDs. `GENRE_MAP` (live genre charts) is empty but still supported.
- **Fixed pools**: `scripts/build-pools.mjs` snapshots all playlists completely (paginated, no 300-track cap) into `src/data/pools/<slug>.json`. Entry: `{ id, title, artist, album, cover, rank, year }`. The app loads them lazily via `import.meta.glob` — one chunk per genre.
- **Order in `fetchSongs`**: `all` (Charts) → live global chart; otherwise pool if present → `GENRE_MAP` live chart → live playlist fallback → search.
- **Weighted draw (difficulty medium)**: After dedupe (`songKey`), 90 % of each genre's share is drawn with `weightedSample(songs, n, rank³)` and 10 % (`surprise` in `DIFFICULTY_SETTINGS`) completely at random from the rest; the turn itself then picks uniformly from it. Measured (20-song game): 80s round median rank ≈ 710k (≈ 270k if drawn uniformly), ~2.8 songs below 300k and ~0.7 below 100k per game. Songs without rank count as 300k (`DEFAULT_RANK`).
- **Goldstücke**: Entries of `src/data/goldstuecke.txt` get `gold: true` in the pool and are weighted like rank 700k (`GOLD_RANK`). Unmatched lines are reported in `pool-review.md` (0.8.0: 46 of 46 found).
- **Einzelsongs** (since 0.8.2): `src/data/einzelsongs.txt`, sections `[genre id]` with `Artist – Title` lines. Online runs look each line up once via Deezer search (`artist:"…" track:"…"`, plain search as fallback), keep only hits by the same artist that are readable and have a preview, skip live/demo/acoustic/remix/cover versions unless the title asks for one, prefer an exact `songKey` match, then the highest rank. Results are cached in `scripts/data/einzelsongs.json` (misses are retried on the next online run). Found songs join the genre like playlist songs (year lookup, decade hold-back, excludes apply) and are never reported as gone. `pool-review.md` has an Einzelsongs table with the exact Deezer track.
- **Year review by hand** (Dec 2026): all unreviewed songs ≥ 600k (2,487) were checked and written to the year corrections (201 corrected, rest confirmed); open cases are in `scripts/review-2026-12.md`. Lesson: MusicBrainz' earliest year is often a demo, leak or promo one year early, or a wrong recording (White Wedding 2008, Purple Rain 1987) — no automatic rule separates these from iTunes mismatches (same-title songs, cover originals), so popular songs are reviewed by hand.
- **Für Kenner content rule** (0.8.3): songs that almost everyone in Germany knows (e.g. The Cure – Lovesong, U2 – Pride, Bowie – Dancing in the Street; 14 songs) are excluded from Für Kenner via `excludes.txt` and stay in their other genres. Lesser-known singles by famous artists (late Madonna, Prince, most Smiths singles) deliberately stay — knowing the artist but not the song is the point of the genre.
- **Unweighted genres**: `UNWEIGHTED_GENRES = ['für kenner']` — drawn completely at random in every difficulty (`drawFromGenre(…, unweighted = true)`).
- **Pool sizes (0.8.0)**: 16,811 songs in 27 pools — e.g. 80s 2,640, 70s 2,098, Alternative 1,282, 2000+ 977, 90s 479, Indie 389, Goth 307, NDW 215, Deutschpop 172. Current numbers: genre table in `scripts/pool-review.md`.
- **Artist damping** (0.8.6): `ARTIST_DAMPING = 0.75` in `api.ts` — in `drawFromGenre` every song's weight is divided by `n^0.75`, where `n` = songs of the same artist among the genre's candidates (also in unweighted genres like Für Kenner: weight `1/n^0.75` instead of uniform). An artist's total chance then grows with roughly `n^0.25` instead of `n`. Simulated (`simulate-draw.mjs --alpha=…`, medium, 20 songs; "share of games the artist appears in"):

  | | α = 0 (before) | 0.5 | **0.75** | 1.0 |
  |---|---|---|---|---|
  | 70s: top artist | Pink Floyd 74 % | Pink Floyd 39 % | **Queen 27 %** | Lynyrd Skynyrd 25 % |
  | 80s: top artist | Michael Jackson 55 % | MJ 39 % | **MJ 31 %** | Wham! 24 % |
  | Für Kenner: top artist | Prince 81 % | Madonna 32 % | **Prince 15 %** | Mobb Deep 10 % |
  | 80s songs > 700k per game | 9.5 | 9.9 | **10.1** | 10.0 |
  | 80s repeats vs previous game | 0.6 | 0.8 | **1.0** | 1.2 |

  0.75 removes the catalogue advantage while big stars still come up more often than one-hit wonders (at 1.0 those take over). Counting an artist across all selected genres (`--global`) made no real difference, so the count is per genre. The per-game cap below stays as a second safety net.
- **Artist cap** (0.8.3): `pickRandomSong` in `PassDeviceScreen.tsx` skips songs whose artist (compared with `artistsMatch`) already has 2 songs in this game's history — 1 if players × rounds ≤ 10. Relaxed when nothing else is left. Simulated (`simulate-draw.mjs`, `--no-cap` for comparison): Goth + New Wave, medium, 20 songs — games with 3+ songs by one artist 38 % → 0 %; 70s + Classic Rock + Rock 11 % → 0 %.
- **Equal share per genre**: `fetchSongs` keeps one list per selected genre (dedupe: the genre selected first wins), then fills the pool smallest genre first with `quota = round(left / genresLeft)`; whatever a genre can't fill is passed on. The chart fallback (pool too small) is added as an extra group.
- **Difficulty** (`GameState.difficulty`, `'easy' | 'medium' | 'hard'`, default `medium`): set via a segmented control above the Start button in `GenreScreen`, passed to `fetchSongs(count, genres, difficulty)` (also for "Play again with same settings"), kept across `RESET_GAME`. Shown during the game in the "Selected Genres" dialog (`App.tsx`, `.selected-difficulty`; old saved states without a difficulty show Medium). `DIFFICULTY_SETTINGS` in `api.ts`:

  | | topShare / minTop | power | surprise |
  |---|---|---|---|
  | easy | 0.25 / 150 (and ≥ quota) | 4 | 0 |
  | medium | 1 | 3 | 0.1 |
  | hard | 1 | 1 | 0.3 |

  `topShare` keeps only the best-known part of a genre (sorted by effective rank: Goldstücke ≥ 700k, missing rank = 300k), so popularity is relative to the genre. Simulated mixed game (80s, New Wave, Goth, NDW, Rock; 20 songs): >700k easy 9.0 / medium 6.1 / hard 3.1; <300k 0.7 / 2.8 / 7.7; repeats vs. previous game 1.0 / 0.6 / 0.3. Single-genre games on easy repeat about 3 of 20 (Goth 3.1, Deutschpop 2.9, NDW 3.6 with `minTop` 150; it was ~4 with 100, because below ~400 songs easy always used the same 100). Check with `node scripts/simulate-draw.mjs '["goth"]'`.
- **Decade purity**: For keys in `DECADE_RANGES`, the script holds back songs whose year is outside the decade (`scripts/data/held-back.json`). They return automatically when an override moves them inside.
- **Previews**: Pool songs have `previewUrl: ''`. `PassDeviceScreen` prefetches the next song via `prepareSongForPlayback()` (`/track/{id}`); unplayable tracks are remembered in `unavailableTrackIds` and skipped.
- Pool size: `Math.max(100, players × rounds + 10)`. If the deduplicated result is smaller, the global top chart fills the gap.

### Pool Maintenance Workflow

1. Edit playlists in `src/data/playlists.ts`.
2. `node scripts/build-pools.mjs` (`--only=a,b` for some genres). Years come from `scripts/data/year-cache.json`; only new songs are looked up (MusicBrainz ~1 req/s with frequent 503s → ~3 s/song; iTunes ~20 req/min). Ctrl+C saves the cache; re-running continues.
3. Open `scripts/pool-review.md` (start page) and the detail reports in `scripts/reports/`: years to check (no MusicBrainz match where iTunes and Deezer disagree, MusicBrainz later than Deezer, MusicBrainz more than 2 years earlier than both Deezer and iTunes, before 1950) and held-back songs — all sorted by Deezer rank. A held-back song counts as *likely wrong year* if any source puts it inside the decade. Songs with an override count as reviewed and disappear from the checks.
4. Corrections: `Artist – Title = Year` in `src/data/year-corrections.txt`; unwanted songs as `Artist – Title` under `[*]` or `[genre]` in `src/data/excludes.txt`. Matching uses the same song key as everywhere (case, umlauts, punctuation and remaster/live suffixes don't matter; since 0.8.3 `normalizeString` applies Unicode NFC first, so decomposed umlauts from Deezer give the same key as typed ones). An en/em dash separates artist and title before a hyphen does, so artists with " - " in their name work. Unparseable lines and conflicting years for the same song are listed in `pool-review.md` ("This run") and in the console; for duplicates the later line wins. Until 0.8.1 these were JSON files keyed by song key (`year-overrides.json`, `pool-exclude.json`); they were converted 1:1 (pools identical before/after).
5. `node scripts/build-pools.mjs --offline` rewrites the pools without network.

**Genre outliers** (`scripts/reports/genre-outliers.md`, since 0.8.2): a song is listed if its artist has ≥ 3 songs across the style genres, at most 25 % in this genre, and another genre has ≥ 50 % (context genres — decades, Für Kenner, X-Mas, Partyhits, Ballermann — are skipped). Wrong ones go under `[genre]` into `excludes.txt`; cross-genre hits that fit (Eminem in Pop, Apache 207 in Deutschpop) simply stay listed. First review Dec 2026: 38 excludes, mainly NDW classics out of Schlager and rap out of Deutschpop/Deutschrock.

**Artist coverage** (since 0.8.3): famous artists are checked block by block (0.8.4 Rock & Pop legends, 0.8.5 Alternative/Indie/Grunge + Metal, 0.8.6 80s/90s + 2000s–today, 0.8.7 Hip-Hop/R&B/Soul + Electronic, 0.8.8/0.8.9 German artists). Per artist: list songs per genre, add missing hits as Einzelsongs — hits into the style genres (Pop/Rock/Classic Rock/R&B …) and their decade, fan songs into the decade and Für Kenner — then review the new songs' years. The per-game artist cap keeps big catalogues (Elvis, Beatles) from dominating. Block 1 (0.8.4): ~520 Einzelsong lines for 29 artists, 436 songs found (only Rolling Stones – Undercover of the Night is missing on Deezer), 36 years corrected. Block 2 (0.8.5, Alternative/Indie/Grunge + Metal, 36 artists): ~770 lines, 502 songs found (only Metallica – No Leaf Clover is live-only on Deezer), 65 years corrected — e.g. Black Sabbath had 58 songs only in the 70s pool and none in Heavy Metal; Placebo, Björk, Slayer, Soundgarden were almost missing. Block 3 (0.8.6, 80s/90s + 2000s–today, 33 artists): ~1,100 lines, 557 songs found (only Tears for Fears – Laid So Low is missing on Deezer; Nirvana – Lake of Fire exists only live and was dropped), 57 years corrected — e.g. Robbie Williams had only Angels, Take That one song, Oasis no Wonderwall, Taylor Swift no Love Story/Blank Space; RHCP's 90s hits were missing while the 80s pool held 27 deep cuts. Pools now: 2000+ 1,434, 90s 859, Pop 807, R&B 542, Für Kenner 1,196; 20,163 songs in total. Christmas songs: classics (Last Christmas, All I Want for Christmas Is You, Happy Xmas) may stay in their decade/Pop; small new Christmas songs are excluded there and stay only in X-Mas. Block 4 (0.8.7, Hip-Hop/R&B/Soul + Electronic, 25 artists): 474 songs found, 25 years corrected. Hip-hop and electronic songs were picked by script from each artist's Deezer top tracks (top N → Hip-Hop/Electronic, next ranks → Für Kenner; decades added in a second pass from the verified years), soul/R&B singers by hand. Reason: typing hundreds of explicit rap titles by hand kept tripping an automatic content filter in the assistant session. Auto-pick outliers (Christmas songs, Collision Course/Alive mashups, remakes) were excluded per genre. Pools now: Hip-Hop 465, Electronic 480, R&B 572, 90s 996, 2000+ 1,613, Für Kenner 1,411; 20,923 songs in total. Block 5 (0.8.8, Deutsche Größen A, 16 artists): ~480 hand-picked lines (explicit titles left out), 185 songs found, 28 years corrected. PUR had no song at all (Deezer artist name is "Pur"), Westernhagen 2 (listed as "Westernhagen"), BAP 2, Maffay and Udo Jürgens 3. Live-only on Deezer: Nena – Liebe ist / Willst du mit mir gehn, Udo Lindenberg – Sonderzug nach Pankow (studio version stays in NDW). Addendum: Nina Hagen (Deezer credits the Nina Hagen Band albums to "Nina Hagen") and Spliff, 12 songs. Frei.Wild excluded everywhere (13 songs; politically controversial like Böhse Onkelz, user decision). Pools now: Deutschrock 330, Deutschpop 258, Schlager 387, Für Kenner 1,492; 21,292 songs in total. Block 6 (0.8.9, Deutsche Größen B + modern German music): based on the user's own Spotify playlists "Deutschkurs – Alternativ und modern" (431 songs) and "Mambo – 80er Deutschrock" (37). Spotify has no connection to the pipeline, so the track lists were read once from the public playlist pages and turned into Einzelsongs; each artist was mapped by hand to Deutschrock / Deutschpop / Deutscher Rap / NDW (crossover bands in two genres), live/acoustic versions and non-German acts skipped. Plus 41 hand-picked hits of well-known artists missing from the playlists (Seeed, Wir sind Helden, Juli, Kraftklub, Rosenstolz, Sportfreunde Stiller …); decades added for songs with Deezer rank ≥ 400k. 360 years reviewed, 5 corrected. The Spotify editorial playlist "Deutscher Indie" was not used — its artists are very small on Deezer (< 30k fans). Deutschrock: the scene-band user playlist 6030118144 was replaced by the Deezer editorial "Hits des Ostens" (Puhdys, Karat, Silly, City); Rammstein's share of Deutschrock-only games dropped from ~85 % to ~73 %. Pools now: Deutschrock 550, Deutschpop 427, Deutscher Rap 366, NDW 228, 2000+ 1,789; 21,921 songs in total. Known issue: in Deutschrock alone Rammstein appears in ~85 % of games (already 81 % before this block) — the pool is dominated by small scene bands with low Deezer popularity, so the one very popular band wins the popularity weighting.

**Possible duplicates** (`scripts/reports/duplicates.md`, since 0.8.3): titles that occur more than once in one genre (normalized title, a trailing year like "2010" ignored), groups with a shared artist first — typically original + remix or re-release (Cordula Grün / Cordula Grün 2020). Keep the better-known version, exclude the rest under `[genre]`. Same-titled songs by unrelated artists are listed as "different songs?" (cover standards in X-Mas are expected). First review Dec 2026: 9 same-artist duplicates, plus covers in Schlager/Partyhits/Ballermann (generic compilation acts like "Oktoberfest", weak covers, the lesser-known of two Malle versions).

**Before every release** run steps 2–5: the online run picks up new songs from all playlists, `scripts/reports/added-songs.md` lists them (most popular first, with MusicBrainz/iTunes/Deezer years and ⭐ ✏️ ⚠️ ⏸ notes). The list is stored in `scripts/data/last-added.json`, so the `--offline` run after the corrections still shows it — now with ✏️ on the reviewed songs. An online run with no new songs empties it.

Songs whose MusicBrainz year is more than 2 years before Deezer's always get an iTunes second opinion (catches wrongly dated recordings like New Order – Krafty: MB 1994, real 2005).

Run rules: karaoke / sound-alike version (artist matches `karaoke|sound-alike|backing tracks`, title matches `karaoke|made popular by|originally performed by|in the style of|backing version`) → removed with reason `karaoke` (since 0.8.3; deliberately narrow so real names like Stray Kids or Les Humphries Singers survive); song gone from its playlist → kept (listed in the review); not playable on Deezer (in no playlist version) → removed and appended to `scripts/data/removed-songs.json`; excluded → removed; override → wins and counts as reviewed. Year rule: remaster/extended/edit/sampler → original year; remixes that became their own hit → their own year.

---

## 7. Release Year Lookup

See **[api.md — Section 2](api.md#2-on-the-fly-year-lookup)** for the full cascade logic.

**Pool songs** already carry their verified year (see [Section 6](#6-song-pool--genre-system)); no lookup happens in the app.

**Live songs (Charts)**: MusicBrainz (earliest `first-release-date` across 100 results) → iTunes (via proxy cascade, minimum year across candidates with the same title **and a matching artist** — `artistsMatch` splits credits at feat./ft./&/and/with/x/vs./comma/slash and needs one whole name in common, so same-titled songs by other artists no longer win) → Deezer track metadata. Since 0.8.2 the lookup starts as soon as the song is prepared in `PASS_DEVICE` (while the device is passed on); if it isn't done 4 s after "Begin Turn", the Deezer release date of the track is used (`fetchDeezerReleaseYear`), the current year only if even that fails. The helpers are shared with the pool script via `src/utils/stringUtils.ts` (the script's iTunes second opinion uses the same artist check; cached iTunes years from before 0.8.2 are not recomputed).

---

## 8. Song Info: Wikipedia & Genius

See **[api.md — Section 3](api.md#3-song-background--genius-lookup)** for the full Wikipedia cascade logic and Genius slug generation details.

### Wikipedia In-Memory Cache

`src/services/infoService.ts` maintains a module-level `Map<string, WikiResult>` keyed by `title|artist|lang`. Opening Song Info for the same song a second time (e.g. in both FavoritesModal and FinalResultsScreen) returns immediately from cache — no network requests.

```typescript
const cacheKey = `${cTitle}|${cArtist}|${lang}`;
if (wikiCache.has(cacheKey)) return wikiCache.get(cacheKey)!;
```

Only successful results are cached. A network failure or `null` result is not stored, so a subsequent open will retry.

### Genius URL Generation

Slugs are constructed deterministically client-side: lowercase, `&` → `and`, punctuation stripped, spaces/slashes → `-`. Special cases handled via a small hardcoded mapping in `cleanArtistForGenius`:

| Deezer name | Genius slug name | Reason |
|---|---|---|
| `Clowns & Helden` | `Clowns und Helden` | Deezer/Genius spelling mismatch |
| `Die Doraus & Die Marinas` | `Die Doraus & Die Marinas` | Canonical Genius spelling |
| `Spliff` | `Spliff (DEU)` | Disambiguation on Genius |
| `DÖF` / `Doef` | `DÖF (AUT)` | Disambiguation on Genius |
| `R.E.M.` / `rem` | `R-E-M` | Dots stripped → slug `r-e-m-song-lyrics` |

> **Warning:** These mappings are intentional exceptions for known NDW/classic artists. Do not use this pattern as a general solution for metadata discrepancies — the list is not designed to scale.

### isMounted Guard

`TrackInfoModal` sets a local `isMounted` flag in its `useEffect` cleanup. This prevents stale `setState` calls if the modal is closed before the Wikipedia fetch resolves.

---

## 9. Liked Songs & Player Modals

### Persistence

Liked songs are stored in `localStorage` via `src/utils/favorites.ts` (`addFavorite`, `removeFavorite`, `getFavorites`). They persist across sessions and game resets.

### 20-Song Limit

The Liked Songs list is capped at **20 songs**. `addFavorite()` returns `{ success: boolean; full: boolean }`. When `full: true`, no song is added and the caller is expected to show `<LikedSongsFullOverlay>` — a dismissible overlay triggered from `TurnResultScreen`, `FinalResultsScreen`, and `RoundReplayModal`. The overlay shows the limit message and an expandable "Export list and start over?" section with three inline actions: Download .m3u, Download .csv, and Clear List. Clear List requires a confirmation step (Cancel / Yes, delete list) before wiping `localStorage`. The limit constant `FAVORITES_LIMIT = 20` is exported from `favorites.ts`.

### Preview URL Refresh

Deezer CDN preview URLs expire after ~1–2 hours. Songs stored in `localStorage` fail to play after some time — most visibly on iOS Safari.

- **App.tsx (QUIZ phase)**: If `playSong` fails with a resource/network error (not an autoplay policy block), the URL is refreshed on-demand via `refreshPreviewUrls` and playback is retried immediately. This handles expired CDN URLs mid-game without causing double-play on normal turns.
- **SetupScreen (Liked Songs list)**: Preview URLs are refreshed eagerly when the section is expanded or the Player modal is opened. A loading spinner appears during refresh. If a URL still fails at play time, the same on-demand fallback retry applies.
- **FinalResultsScreen (Played Songs list)**: Same on-demand fallback retry as App.tsx — if a play button tap fails due to an expired URL, the URL is refreshed and playback retried automatically.
- **RoundReplayModal**: Calls `refreshPreviewUrls()` on mount for all songs in round history.

See [api.md — Section 3](api.md#3-preview-url-refresh) for details on the underlying mechanism.

### FavoritesModal (`src/components/FavoritesModal.tsx`)

Opened via the **Player** button on the Setup screen (visible as soon as ≥1 song is liked). Features:

- Spinning vinyl turntable at the top: idle disc placeholder, album cover fades in smoothly (`favCoverFadeIn` keyframe) when a song is selected from the list.
- Full list with play/pause, info (opens `TrackInfoModal` stacked on top — does **not** close the Player modal), remove button.
- Export Playlist button (opens `PlaylistExportModal`).

### RoundReplayModal (`src/components/RoundReplayModal.tsx`)

Opened via the **Player** button on the Final Results screen. Same turntable design. Shows all songs from the completed round with `playedBy` player name and points breakdown per song. Heart/fav toggle instead of delete button.

### Modal Stacking

Both player modals render `TrackInfoModal` internally when a song's info icon is clicked — the info modal stacks on top of the player modal without closing it. This avoids the earlier bug where opening Song Info from SetupScreen would close the Player modal first.

---

## 10. UI Components

### Screen Components

| Component | Phase | Description |
|---|---|---|
| `LandingScreen` | LANDING | Splash: logo, title, tagline, CTA, Social Share Bar |
| `SetupScreen` | SETUP | Player names, round count, language, liked songs list |
| `GenreScreen` | GENRE_SELECTION | Multi-select genre/decade tiles, difficulty control. Christmas season (`isChristmasSeason`: 1st Sunday of Advent → 6 January, device date; `?xmas=1`/`?xmas=0` forces it): X-Mas moves to the front (before Charts) and gets the inline-SVG `SantaHat` (`.genre-xmas-season`, `.santa-hat` in `styles.css`) |
| `PassDeviceScreen` | PASS_DEVICE | Pass-the-device interstitial, year lookup runs here |
| `QuizScreen` | QUIZ | Audio playback, answer grid, timer, blur mode |
| `TurnResultScreen` | TURN_RESULT | Per-turn score breakdown |
| `FinalResultsScreen` | FINAL_RESULTS | Leaderboard, history, confetti, Play Again / New Game |
| `ShareBar` | LANDING + FINAL_RESULTS | Social share buttons (WA/FB/TG/Reddit/Native/Copy) |
| `AppFooter` | LANDING + SETUP + FINAL_RESULTS | API credits + version number (shared component) |

`App.tsx` routes between screens based on `state.phase`.

### Answer Grid & Blur Mode

`QuizScreen` renders a multiple-choice grid with 4 options. In TITLE and ARTIST steps, answer text is blurred until the player actively reveals them (to prevent accidental spoilers when passing the device). In YEAR step, answers are never blurred.

**Year options** (`getOptions` / `pickYears`): 3 wrong years, drawn from 1950 (or 10 years before the correct year, if earlier) up to the current year, at least 3 years apart. If the song's year falls inside a selected decade genre (`DECADE_RANGES`), 2 of the 3 wrong years come from that same decade (at least 2 years apart), so 3 of 4 options share the decade and the decade alone doesn't give the answer away.

### Fixed Bottom Navigation

Three persistent buttons are fixed to the bottom of the screen during active gameplay (all phases except `SETUP` and `GENRE_SELECTION`), implemented directly in `App.tsx`:

| Button | Position | Action |
|---|---|---|
| **Selected Genres** | Bottom left | Opens genre/decade chip overlay |
| **Score** | Bottom center | Opens live standings overlay — players sorted by score, active player highlighted |
| **Start over** | Bottom right | Opens restart confirmation dialog |

The Score overlay sorts `state.players` by score descending on each render. The active player (`state.players[state.currentPlayerIndex]`) is highlighted with a `var(--primary)` border.

### Double-Tap Protection

State transition buttons (Begin Turn, Submit Answer) use a local `isTransitioning` boolean set to `true` on first click. Subsequent clicks within the same render cycle are ignored, preventing double-dispatch on rapid taps.

---

## 11. Themes & Canvas Animations

### Theme System

14 themes are defined as CSS class names applied to `document.body`. Each theme sets a collection of CSS custom properties:

```css
body.theme-sakura {
  --bg: #fff0f5;
  --primary: #e75480;
  --card: #fff5f8;
  /* ... */
}
```

Themes are persisted in `GameState.theme` and survive page reloads.

### Canvas Background (`src/components/BackgroundEffects.tsx`)

A full-screen `<canvas>` element is rendered behind all UI. Each theme has its own `requestAnimationFrame` draw loop:

| Theme | Effect |
|---|---|
| `default` | Neon floating particles |
| `matrix` | Green falling code characters |
| `kraftwerk` | Animated bar graph equalizer |
| `sakura` | Falling cherry blossoms |
| `frutiger_aero` | Rising bubble particles |
| `post_punk` | Animated scan lines |
| `heavy_metal` | Fire ember particles |
| `synthwave` | Grid perspective lines |
| *(others)* | Subtle particle or static effects |

**Performance notes:**
- `Date.now()` for time-based animations is called once per frame before the draw loop, not inside per-element iterations.
- All loops check `window.matchMedia('(prefers-reduced-motion: reduce)')` and skip animation if set.
- The resize listener uses a function reference defined inside `useEffect`, so cleanup always removes the correct handler — no memory leak on theme switch.

---

## 12. Localization

`src/i18n/translations.ts` exports a `translations` object with `en` and `de` keys. Every UI string is looked up via `t[key]`, where `t = translations[state.lang]`.

Language is set once during player setup and stored in `GameState.lang`. Changing language mid-game is not supported (it would require pool re-fetch).

**Wikipedia language fallback:** When fetching song info, the active game language is tried first (`de.wikipedia.org` for German, `en.wikipedia.org` for English). If no result is found, the other language is tried automatically. This ensures German NDW artists — which often have German-only Wikipedia pages — still return summaries when the game is played in English.

---

## 13. PWA

MelodyMatch is a fully installable Progressive Web App, implemented with `vite-plugin-pwa` and Workbox.

### Manifest

`dist/manifest.webmanifest` is auto-generated from `vite.config.ts`. Key settings:

| Field | Value |
|---|---|
| `name` | MelodyMatch |
| `display` | `standalone` (no browser chrome when installed) |
| `orientation` | `portrait` |
| `theme_color` | `#ae35ff` (Purple — matches Default theme) |
| `background_color` | `#0f0f1a` (matches default dark background) |
| `start_url` | `.` |

### Social Preview (Open Graph)

`index.html` carries `og:*` and `twitter:*` meta tags. `og:image` / `twitter:image` must be absolute URLs; the repository keeps the placeholder `https://deinedomain.de/og-image.png`, which has to be replaced with the real URL of `og-image.jpg` on the server after deploying. `public/og-image.jpg` (1024×1024, ~185 KB, white background) is the share image since 0.8.2 — the original `og-image.png` (1.2 MB, transparent) is too large for WhatsApp previews and is only the source for the icons below. Descriptions say "using preview snippets from Deezer". After fixing the URL, test with a fresh link (`?v=2`) because messengers cache previews.

### Icons

Three icon files in `public/` (and `dist/` after build), all derived from `og-image.png`:

| File | Size | Purpose |
|---|---|---|
| `pwa-192.png` | 192×192 | Standard Android home screen icon |
| `pwa-512.png` | 512×512 | Splash screen, high-res displays |
| `pwa-maskable-512.png` | 512×512 | Android adaptive icon (safe-area masked) |

### Caching Strategy (Workbox)

| Resource | Strategy | Details |
|---|---|---|
| App shell (JS, CSS, HTML, fonts) | Precache | All assets cached at install time, served offline |
| Deezer album artwork (`e-cdns-images.dzcdn.net`) | `CacheFirst` | Max 100 entries, 7-day expiry |
| Deezer API / audio previews | No cache | Dynamic JSONP, external domain |
| Wikipedia / MusicBrainz / iTunes | No cache | Dynamic, already covered by in-memory cache |

### Update Notification

The Service Worker is registered with `registerType: 'prompt'` — a new version is downloaded in the background but **not activated** until the user confirms it.

`src/components/UpdatePrompt.tsx` (mounted once in `App.tsx`) uses the `useRegisterSW` hook from `virtual:pwa-register/react` (types referenced in `src/pwa.d.ts`):

- **Update checks**: `registration.update()` runs whenever the app returns to the foreground (`visibilitychange`) and additionally every hour. The resume check matters on iOS, where installed web apps usually resume from the background instead of relaunching, so a plain page-load check would rarely fire.
- **Phase guard**: The toast is only shown in `LANDING`, `SETUP`, and `FINAL_RESULTS`. An update found mid-round is held back until the round is over — the game is never interrupted.
- **Actions**: "Update" calls `updateServiceWorker(true)` (activates the waiting SW and reloads the page; game state survives via `localStorage`). "Later" hides the toast for the rest of the session; it reappears on the next app launch.
- **Styling**: `.update-toast` in `styles.css`, built from theme variables (`--card`, `--primary`, `--border-hover`) so it fits every theme. Respects `prefers-reduced-motion`.

**Testing the update flow** (not possible with `npm run dev`):
1. `npm run build && npx vite preview`, open the app.
2. Change something visible, run `npm run build` again (preview keeps serving `dist/`).
3. Switch to another tab and back (or wait for the hourly check) → the toast appears on Landing/Setup/Final Results.

### Screen Wake Lock

`src/hooks/useWakeLock.ts` — a React hook that prevents the device screen from dimming or locking during active gameplay.

```typescript
useWakeLock(active: boolean)
```

- Calls `navigator.wakeLock.request('screen')` when `active` is `true`.
- Automatically re-requests the lock after the page becomes visible again (the Wake Lock API releases the lock automatically when the tab is backgrounded or the screen turns off).
- Silently ignores errors when the API is unsupported (older iOS, some Android WebViews).
- Active during phases: `PASS_DEVICE`, `QUIZ`, `TURN_RESULT`. Released on `SETUP`, `GENRE_SELECTION`, and `FINAL_RESULTS`.

Supported since iOS 16.4 (Safari) and Chrome 84 (Android/Desktop).

### Installation

- **iOS**: Safari → Share → "Add to Home Screen"
- **Android / Desktop Chrome**: Install button in the address bar, or browser menu → "Install app"

The Service Worker is **not active in development** (`npm run dev`). To test PWA functionality locally, use the production build:

```bash
npm run build && npx vite preview
```

---

## 14. Build & Deployment


### Development

```bash
npm install
npm run dev        # Vite dev server at http://localhost:5173
```

The Vite dev server includes a proxy rule that forwards `/api-itunes/*` to the iTunes Search API, bypassing CORS for year lookups during development.

### Production Build

```bash
npm run build      # TypeScript check + Vite bundle → dist/
```

The output in `dist/` is a fully static bundle. No server required for core functionality — Deezer fetches use client-side JSONP which bypasses CORS entirely.

### Proxy Strategy for iTunes Year Lookups

iTunes does not support JSONP, so year lookups require one of three proxy paths:

| Environment | Proxy method |
|---|---|
| Local dev | Vite `/api-itunes` proxy rule in `vite.config.ts` |
| PHP hosting (e.g. Strato) | `proxy.php` bundled in `dist/` |
| Vercel / Netlify | Rewrite rules in `vercel.json` / `_redirects` |
| Purely static hosting | AllOrigins CORS proxy (`api.allorigins.win`) |

The fallback chain is tried in order until one succeeds. If all proxies fail, MusicBrainz or Deezer metadata covers the year lookup.

### Versioning

Semantic versioning without `v` prefix (e.g. `0.5.0`, not `v0.5.0`), matching the existing git tag convention. Version is set in `package.json` and surfaced in the bundle. **Always confirm with the project owner before bumping the version number.**

---

## 15. Known Design Decisions & Constraints

### No Backend

All data flows directly from browser to public APIs. This is intentional: the app can be deployed to any static host with zero configuration. The trade-off is that sensitive operations (API keys, server-side caching) are not possible.

### JSONP for Deezer

Deezer's public API does not include CORS headers for browser requests. Rather than routing all Deezer calls through a proxy, the app uses client-side JSONP (`output=jsonp&callback=...`) by dynamically injecting `<script>` tags. This is the standard pattern for Deezer's public API and avoids any backend dependency for the core music data.

### Genius Links are Best-Effort

Genius URLs are generated deterministically from artist/title slugs without an API call. This works for the vast majority of tracks but can fail for artists with unusual punctuation in their names. There is no way to verify the URL client-side without a Genius API key. A small hardcoded exception map handles the most important known mismatches (see [Section 8](#8-song-info-wikipedia--genius)).

### Song.year is a String

`Song.year` is typed as `string` (not `number`) throughout the codebase. This is intentional: year values sometimes arrive as partial date strings (e.g. `"1975-01-01"`) and are normalized later. Comparisons and display both work with the string representation.

### history Array Contains Legacy Shapes

`GameState.history` may contain both the new `PlayedSong` shape (`{ song, player, results }`) and legacy direct `Song` objects from earlier versions loaded from `localStorage`. Components that render history use a runtime guard:

```typescript
const song = (entry as any).song ? (entry as any).song : entry;
```

This ensures backwards compatibility with saved games from before the history schema was updated.
