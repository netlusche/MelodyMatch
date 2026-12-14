# 🎵 MelodyMatch

A fast-paced, interactive, modern **local multiplayer music quiz** built with React, Vite, and the Deezer & iTunes APIs. Pass the device, guess the song — no account, no backend, no setup required.

---

## ✨ Features

### 🎮 Gameplay
- **Landing Screen**: A branded splash screen greets new sessions with the MelodyMatch logo (softly pulsing), app title, tagline, a "Let's Play!" CTA, and a social share bar. Existing sessions from `localStorage` are restored directly to the active game phase.
- **Local Multiplayer**: Pass one device between players — each player gets their own turn to guess title, artist, and release year.
- **Tricky Year Options**: Wrong years range from the 1950s to today. In decade genres, 3 of the 4 year options come from the same decade — knowing it's an 80s song isn't enough.
- **Double-Click & Rapid-Tap Protection**: State transition buttons and answer grids are guarded against rapid consecutive taps, preventing accidental step skips or out-of-sync audio.

### 🎧 Music & Audio
- **Direct Music Previews**: Plays 30-second track snippets directly from the **Deezer API** via client-side JSONP (`output=jsonp`) — completely bypasses CORS restrictions without any proxy or backend.
- **Safari Autoplay Unlock**: Synchronously anchors the audio play promise to the user gesture (e.g., clicking "Begin Turn"), ensuring previews play instantly on iOS Safari. A dedicated error-type check (`NotAllowedError` vs. resource errors) prevents permanent audio lockout when preview URLs are broken or unavailable.

### 🗂️ Song Pool & Genre System
- **Fixed Song Pools from Curated Playlists**: Every genre and decade is built from multiple hand-picked playlists (`src/data/playlists.ts`). A local script snapshots them — complete, not just the first 300 tracks — into song pools (`src/data/pools/*.json`) with a verified original release year per song. Only **Charts** stays live. Genre coverage (pool sizes as of 0.8.2, ~17,500 songs in total; since 0.8.4–0.8.9 ~21,900 after filling in the big Rock & Pop legends — Beatles, Stones, Michael Jackson, Madonna, Prince, Whitney Houston, The Kinks —, Alternative, Grunge & Metal — Radiohead, Smashing Pumpkins, Pearl Jam, Metallica, Iron Maiden — and the 80s/90s/2000s stars — Roxette, Kylie, Spice Girls, Take That, Oasis, Nirvana, Taylor Swift, Rihanna, Dua Lipa, The Weeknd —, Hip-Hop, Soul & Electronic — 2Pac, Biggie, Eminem, JAY-Z, Outkast, Aretha Franklin, Marvin Gaye, Stevie Wonder, Daft Punk, The Prodigy — and the big German names — Grönemeyer, Westernhagen, Lindenberg, Nena, Falco, Die Ärzte, Die Toten Hosen, BAP, Rammstein, PUR, Fanta 4, Udo Jürgens, Roland Kaiser, Helene Fischer, Nina Hagen, Spliff —, and modern German pop, rock and rap from curated Spotify playlists — Casper, Kraftklub, Feine Sahne Fischfilet, Jennifer Rostock, Seeed, Wir sind Helden, Silbermond and more):
  - 🎸 **Rock** — 13 playlists, ~840 songs
  - 🎤 **Pop** — 10 playlists, ~560 songs
  - 🎛️ **Electronic** — 8 playlists, ~420 songs
  - 🎷 **R&B** — 10 playlists, ~500 songs
  - 🌀 **Alternative** — 16 playlists, ~1,520 songs (since 0.8.2 incl. 80s/00s/10s Alternative, Grunge and Modern Rock Essentials to balance the many 2020s trend playlists)
  - 🤘 **Heavy Metal** — 10 playlists, ~650 songs
  - 🎸 **Classic Rock** — 4 playlists, ~830 songs
  - 🎶 **Indie** — 7 playlists, ~390 songs (incl. Wet Leg, Brigitte Calls Me Baby)
  - 🖤 **New Wave / Post-Punk** (~360 songs), **Goth** (~350, incl. Post-Punk Essentials since 0.8.2), **K-Pop** (~340, +2000s/2010s hits, k-pop party, Best of 2020 since 0.8.2) — curated playlists
  - 🧐 **Für Kenner / For Connoisseurs** — 17 playlists, ~700 songs. A curation concept rather than a musical style: deep cuts and lesser-known album tracks from massively famous artists (Beatles, Led Zeppelin, Bowie, Queen, Prince, U2, R.E.M., The Cure, Depeche Mode, Madonna, and more) across Rock, Metal, Hip-Hop, New Wave, and Post-Punk — for players who know the artist but not necessarily every song.
  - 🎧 **Hip-Hop** — 10 playlists (East Coast, West Coast, '80s → 2020s Rap, Rap Bangers, GTA West Coast Classics, Skate Hip Hop), ~400 songs. Curated since 0.8.0 instead of the live Deezer chart.
  - 🎄 **X-Mas / Weihnachten** — 5 playlists (Christmas Hits, Classics, Pop, Weihnachten Hits, Weihnachten Rock Hits), ~320 songs. New in 0.8.0. During the Christmas season (1st Sunday of Advent to 6 January) it moves to the very front of the genre list, ahead of Charts, and wears a small Santa hat (since 0.8.1).
  - 🇩🇪 **NDW** (~225), **Schlager** (~370), **Deutschpop** (~230), **Deutschrock** (~290), **Deutscher Rap** (~300), **Ballermann**, **Partyhits** — curated German playlists, the small ones grown in 0.8.2 with 90er/00er Deutschrap, "Deutschland, deine Hits" 00er/10er and Einzelsongs (Nena, Trio, Rammstein, Die Toten Hosen, Westernhagen, Udo Lindenberg, Peter Fox, Nina Chuba, Casper, Marteria …)
  - 📅 **Decades** (50s → 2000+) — curated decade playlists. Since 0.8.0 every decade pool only contains songs whose verified release year lies inside the decade (50s ~310, 60s ~380, 70s ~2,100, 80s ~2,690, 90s ~500 from 14 playlists, 2000+ ~980 from 22 playlists); out-of-decade tracks from the playlists are held back automatically.
  - 📊 **Charts** — Deezer global top hits (live chart, intentionally uncurated)
- **Lazy Pool Loading**: Each genre's pool is its own small chunk, loaded only when the genre is selected.
- **Popularity-Weighted Draw**: Songs are drawn weighted by Deezer's popularity rank (weight = rank³), so rounds stay guessable even in large pools. On top, **10 % of every game is drawn completely at random** — real deep cuts show up now and then (80s: ~3 songs below 300k and ~1 rarity below 100k per 20-song game).
- **Goldstücke**: Favourite songs that are obscure on Deezer can be listed in `src/data/goldstuecke.txt` (one `Artist – Title` per line) — they are drawn like a big hit.
- **Einzelsongs**: Songs that no playlist contains can be added to a genre via `src/data/einzelsongs.txt` (`[genre]` sections, then `Artist – Title`). The next online run finds the original, playable version on Deezer and adds it; `pool-review.md` shows which track was taken.
- **Für Kenner is unweighted**: the deep-cuts genre ignores popularity on purpose (in every difficulty).
- **Difficulty (Easy / Medium / Hard)**: Chosen on the genre screen right above the Start button; Medium is the default and the last choice is remembered. During the game the **Selected Genres** dialog also shows the difficulty (since 0.8.3). Popularity is measured *within* each genre, so "easy Goth" still means well-known Goth.
  - **Easy** — only the best-known 25 % of each genre (at least 150 songs), weighted even more strongly (rank⁴), no random share. Mixed 80s/New Wave/Goth/NDW/Rock game: ~9 of 20 songs are big hits, practically none below 300k.
  - **Medium** — the draw described above (rank³ + 10 % at random): ~6 big hits, ~3 below 300k.
  - **Hard** — only lightly weighted (rank¹) plus 30 % at random: ~3 big hits, ~8 below 300k.
  - Single-genre games on Easy repeat ~3 of 20 songs from the previous game (Goth 3.1, Deutschpop 2.9, NDW 3.6); mixed games ~1. Since 0.8.2 the small pools were grown (K-Pop, Hip-Hop, Deutscher Rap, Deutschpop, Goth via 12 more Deezer playlists, NDW and Deutschrock via Einzelsongs).
- **Artist balance**: Big catalogues no longer crowd out everyone else — each song's draw weight is divided by (songs of its artist in the genre)^0.75. Before, Pink Floyd (48 songs) appeared in ~74 % of 70s games, Prince in ~81 % of *Für Kenner* games; now ~26 % and ~15 %. Hits stay just as likely (since 0.8.6).
- **Artist cap**: At most 2 songs by the same artist per game (1 in games with ≤ 10 turns), so superstars with many songs don't take over — e.g. Goth + New Wave games had 3+ songs by one artist in 38 % of games before, now 0 % (since 0.8.3).
- **Equal share per genre**: Every selected genre gets the same share of the game, so small genres (Goth, NDW) don't drown in big pools (80s, Rock). A genre that can't fill its share passes the rest on to the others. A song in several selected genres counts for the genre selected first.
- **Just-in-Time Previews**: Deezer preview links expire after ~1–2 hours, so pools store no audio URL. The preview of the next song is fetched while the *Pass the device* screen is shown (keeping iOS playback inside the tap gesture). Tracks that are no longer playable are skipped automatically.
- **Dynamic Pool Sizing & Fallback**: Pool size is calculated as `Math.max(100, players × rounds + 10)`. If the deduplicated result is still smaller, the app fills the gap from Deezer's global top chart automatically.
- **Hörspiel Filter**: German audio dramas (*Die drei ???*, *Bibi Blocksberg*, *TKKG*, etc.) are filtered out via a title/artist blacklist.

### 📅 Release Year Accuracy
- **Verified Years in the Pools**: The pool script determines each song's original release year once, from **MusicBrainz** (earliest `first-release-date`), **Deezer** and **iTunes**. If MusicBrainz reports a year *after* Deezer's own release date (= likely a wrong match), the earliest of the three wins. Suspicious songs get an iTunes second opinion and are listed in a review report.
- **Manual Corrections**: `src/data/year-corrections.txt` (`Artist – Title = 1982`) always wins (e.g. *Billie Jean* 1982, not a 1978 demo; *Der Kommissar* from a 2012 sampler → 1981). `src/data/excludes.txt` (`[genre]` + `Artist – Title`) removes songs that don't belong. Both are plain text since 0.8.2.
- **Rule of thumb**: Remasters, extended versions, radio edits and sampler re-releases get the year of the original. Remixes that became hits of their own keep their own year.
- **Live Fallback for Charts**: Charts songs aren't pooled, so their year is still looked up on-the-fly (MusicBrainz → iTunes via dev proxy / `proxy.php` / AllOrigins → Deezer metadata). The lookup starts while the device is passed on; if it is still too slow when the turn begins, the track's Deezer release date is used instead of the current year. iTunes results only count if the artist matches ("Muse feat. Ellie Goulding" matches Muse, a same-titled song by someone else doesn't).
- **Hand-Reviewed Hits**: All songs from Deezer popularity 600k up were checked by hand in December 2026 (201 corrections); open cases are listed in `scripts/review-2026-12.md`.

### ❤️ Liked Songs & Player
- **Save Songs**: Heart any song during a turn or on the results screen to add it to your persistent Liked Songs list (backed by `localStorage`). The list is capped at **20 songs** — a dismissible overlay appears when the limit is reached, with an expandable export section (Download .m3u, Download .csv, Clear List with confirmation).
- **Liked Songs Player Modal**: Open the **Player** modal from the setup screen to browse and replay your saved songs. Preview URLs are refreshed automatically when the section is expanded (Deezer CDN links expire after ~1–2 hours). If a URL has expired at play time, it is refreshed on-demand and retried automatically — no manual action needed. Features:
  - 🎡 Spinning vinyl turntable — idle vinyl disc placeholder, album cover fades in smoothly when a song plays.
  - Full song list with play, info, Deezer/iTunes links, and remove button.
  - TrackInfo modal stacks on top without closing the player.
- **Export Playlist**: Export your Liked Songs as `.m3u`, `.csv`, or a copyable text list for import into Spotify, Apple Music, or Deezer via Soundiiz / TuneMyMusic.

### 📊 Live Score Button
- A **Score** button is always visible at the bottom center of the screen during active gameplay (all phases except Setup and Genre Selection). Tapping it opens a live standings overlay showing all players sorted by score — the currently active player is highlighted with a colored border.

### 🏆 End Screen & Round Replay
- **Winner Screen**: Confetti animation, leaderboard, and full played-songs history with per-song points breakdown.
- **Play Again (Same Setup)**: The primary "Play Again" button on the winner screen fetches a fresh song pool with the same players and genres, then jumps directly to the first turn — no setup, no genre selection. Shows a loading spinner during fetch; reports an error inline if the fetch fails (button re-enabled for retry). The "Start over" button in the persistent footer bar resets everything and returns to the Landing Screen.
- **Social Share Bar**: Shown on both the Landing Screen and the Winner Screen — WhatsApp, Facebook, Telegram, Reddit, Native Share (`navigator.share()`, shown only when available), Copy Link. SVG icons, no external package.
- **Round Replay Player Modal**: Open the **Player** modal from the winner screen to relisten to all songs from the round. Same spinning turntable, same song info — including who played it and what points were scored.

### 📖 Song Information
- **Wikipedia Summaries**: Cascading search across Song → Album → Artist levels, in both the active game language and the other language as fallback. Disambiguation-aware to prevent wrong page matches.
- **Genius Lyrics Links**: Generates direct Genius.com links client-side with localized artist slug handling (including NDW-specific mismatch corrections).

### 🎨 Themes & Visuals
- **15 Visual Themes**: Default (MelodyMatch brand colors), Plain White, Plain Dark, Matrix, Vaporwave, Westeros, Sakura, LCARS, Frutiger Aero, Synthwave, Heavy Metal, Post-Punk, Rock Legends, Kraftwerk, Neon Party — each with a unique color palette and canvas animation.
- **Canvas Background Animations**: High-performance `<canvas>` loop with theme-specific effects (neon particles, Matrix code rain, fire embers, cherry blossoms, bubbles, scan lines, etc.). Automatically respects `prefers-reduced-motion`.
- **Custom Theme Dropdown**: Always renders downward to prevent clipping on mobile screens.

### 🌐 Localization
- Full **English** and **German** localization, including region-specific genre configurations and Wikipedia language fallback.

### 📱 PWA & Installation
- **Screen stays on**: The app uses the **Wake Lock API** to prevent the screen from dimming or locking during active gameplay (Pass Device, Quiz, and Turn Result screens). The lock is re-acquired automatically if the tab is backgrounded and brought back. Supported on iOS 16.4+ and Android Chrome 84+.
- **Installable as an app** on iOS and Android — no App Store required.
- **Update notification**: When a new version is deployed, a small toast offers "Update" / "Later". The app checks for updates on every return to the foreground (important for iOS, where installed apps rarely fully relaunch) and hourly. The toast only appears on the Landing, Setup, and Winner screens — never in the middle of a round.
- **Offline-capable app shell**: The full UI loads instantly from cache even without a network connection. Music previews and metadata still require internet.
- **Album art caching**: Deezer album covers are cached locally for 7 days for faster reloads.
- **Install on iOS**: Safari → Share → "Add to Home Screen"
- **Install on Android/Desktop**: Chrome address bar install button, or browser menu → "Install app"

---

## 🚀 Usage

### Local Development
```bash
npm install
npm run dev
```
Runs the Vite dev server at `http://localhost:5173` with a local proxy for iTunes year queries. Note: the Service Worker is **not active** in dev mode — use `vite preview` to test PWA functionality locally.

### Test PWA locally
```bash
npm run build
npx vite preview
```
Serves the production build at `http://localhost:4173` with Service Worker and manifest active. Use Chrome DevTools → Application to inspect Service Worker status and manifest.

### Production Build
```bash
npm run build
```
Outputs a static bundle to `dist/`. Because all Deezer fetches use client-side JSONP, **the app can be hosted on any static web server** — GitHub Pages, Netlify, Vercel, Strato, IONOS, cPanel — with zero backend required.

- On **PHP-enabled hosting** (e.g. Strato), the included `proxy.php` handles iTunes year queries server-side.
- On **Vercel / Netlify**, rewrite rules in `vercel.json` / `_redirects` are automatically active.
- On **purely static hosting**, the app falls back to AllOrigins CORS proxy and Deezer metadata — fully functional without any server config.
- **Social preview image**: `og:image` and `twitter:image` in `index.html` must be the **absolute** URL of `og-image.jpg` on your server (messenger crawlers ignore relative paths). The repo ships the placeholder `https://deinedomain.de/og-image.png` — replace it with e.g. `https://example.com/path/og-image.jpg` before deploying, otherwise WhatsApp & Co. show no image. `og-image.jpg` (~185 KB) is the compressed share image; WhatsApp often drops previews over ~300 KB.

### Maintaining the Song Pools
The pools are built **locally** (never by the app) with Node ≥ 23:
```bash
node scripts/build-pools.mjs              # full run — only new songs hit the APIs (years are cached)
node scripts/build-pools.mjs --only=xmas  # limit to some genres
node scripts/build-pools.mjs --offline    # no network: re-apply overrides/excludes in seconds
```
Workflow: edit `src/data/playlists.ts` → run the script → check `scripts/pool-review.md` (start page with summary, top open checks and links) → add corrections to `src/data/year-corrections.txt` / `src/data/excludes.txt` → `--offline` → build & release. Karaoke and sound-alike versions ("karaoke", "made popular by", "originally performed by" … in artist or title) are dropped automatically since 0.8.3; cover acts without such a marker go into `excludes.txt` by name. Songs that disappear from a playlist stay in the pool; songs Deezer no longer plays are removed and logged permanently in `scripts/data/removed-songs.json`.

**Reports** (regenerated on every run, never shipped in `dist/`):
- `scripts/pool-review.md` — start page: what changed in this run, genre table, decade audit, top 25 open checks
- `scripts/reports/genres/<genre>.md` — every song of a genre, sorted by popularity, with year source and notes (⭐ Goldstück, ✏️ override, ⚠️ to check, 👻 gone from playlist)
- `scripts/reports/added-songs.md` — songs new in the last online run with all year sources (check them before every release) · `years-to-check.md` — suspicious years · `genre-outliers.md` — songs whose artist mostly lives in other genres (e.g. an NDW band in Schlager) · `duplicates.md` — the same title twice in one genre (original + remix / re-release / other credit; since 0.8.3) · `held-back.md` — songs outside their decade (likely wrong years first) · `gone-from-playlists.md` — songs kept although their playlist dropped them · `removed-songs.md` — everything ever removed. A first full run takes many hours (MusicBrainz allows ~1 request/s); later runs only look up new songs.

---

## ⚖️ Disclaimers & API Terms

This application is a **non-commercial hobby project** developed solely for entertainment and educational purposes.

- 🚫 **No Commercial Intent**: No revenue, no ads, no user charges.
- 🔌 **API Utilization**: Music previews and metadata are fetched in real-time from the public APIs of **Deezer**, **iTunes (Apple)**, and **MusicBrainz**.
- ©️ **Ownership**: All audio snippets, artist names, track titles, and album artworks are the intellectual property of their respective owners. This project is not affiliated with or endorsed by Deezer, Apple, MusicBrainz, or any of their subsidiaries.

---

## 📄 License

Released under the [MIT License](LICENSE).
