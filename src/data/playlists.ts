/**
 * Source of truth for all curated genre/decade playlists.
 *
 * - The app itself does NOT fetch these playlists at runtime anymore (as long as a
 *   pool file exists). They are read by `scripts/build-pools.mjs`, which snapshots
 *   the tracks into `src/data/pools/<slug>.json` together with a verified release year.
 * - To add a playlist: add its Deezer ID here, run the script, review, release.
 *
 * Keep this file free of imports and non-erasable TypeScript syntax — it is
 * imported directly by Node (type stripping) from the build script.
 */

/** Genres that are always fetched live from a Deezer genre chart (never pooled). Currently none. */
export const GENRE_MAP: Record<string, number> = {};

export const PLAYLIST_MAP: Record<string, number[]> = {
  'rock': [11242423484, 752286631, 3126664682, 1419215845, 1057779131, 8621268482, 1728093421, 13693489781, 11335739484, 761604441, 11801167321, 14512114763, 2865616602], // Rock Super Hits, Rock Hits, Rock Road Trip, 2000s Rock, 2010s Rock, 80s Rock, 90s Rock, 2020s Rock, Modern Rock Essentials, Hard Rock Essentials, Rock Classics 60s-80s, 2025 Rock, Women of Rock
  'pop': [1036183001, 8326097522, 8282573142, 1479458365, 2228601362, 1282483245, 4888783264, 1977689462, 5311155022, 5339620562], // Pop Essentials, 00s Pop, 10s Pop, Happy Hits, Fresh Pop, Pop All Stars, Pop Rewind, 00s Party Hits, Top Hits 2012, Top Hits 2010
  'electronic': [3801761042, 1902101402, 4613753548, 6237312204, 13577379741, 10578670022, 8962764402, 14787069183], // Electronic Essentials, Electronic Hits, Dance Essentials, Dance Party Classics, House Party Classics, Techno Essentials, Trip-Hop Essentials, 90er Electronic Essentials
  'r&b': [1314725125, 1999466402, 2021626162, 3196481502, 4160013622, 5411628342, 1699545511, 5014738124, 8869955482, 3166040342], // R&B Essentials, R&B Hits, 2000s R&B, Chill R&B, Women of R&B, 2010s R&B, R&B Rewind, 90s R&B, Slow Jam Essentials, RnB Classics
  'alternative': [668126235, 5337198442, 7966514882, 1126774471, 1402845615, 760160361, 8971696142, 1306978785, 127260811, 13200273483, 14401046561, 1276784581, 5714797982, 6200785264, 1431800665, 11335739484], // Alternative Essentials, 90s Alternative, alt 50, Alt Pop, New Alternative, Indie Rock Now, Synth Pop Essentials, Hot New Rock, Alternative Attack, 2024 Alternative, 2025 Alternative, 80s Alternative, 00s Alternative, 10s Alternative, Grunge Essentials, Modern Rock Essentials (older songs to balance the 2020s)
  'heavy metal': [2655390504, 2004964442, 1045800791, 13693525421, 13238303063, 14512132543, 1376669717, 1367442165, 1294679255, 1471284255], // Metal Essentials, 2000s Metal, 2010s Metal, 2020s Metal, 2024 Metal, 2025 Metal, Metalcore, Nu Metal Essentials, 80s Metal, 90s Metal
  'indie': [9372936102, 754725481, 8716319082, 10452440062, 2558779444, 735488796, 15915424423], // The Indie Café, crush <3, Indie Rock Essentials, Indie rock essentials, Indie Party, Indie Supreme, Indie Hits (user playlist — only source for Brigitte Calls Me Baby)
  'classic rock': [6046721604, 14233924321, 1306931615, 1405240385], // Rock Klassiker, Classic Rock Greatest Hits 1, Rock Essentials, 70s Rock
  'schlager': [8699026122, 2813303064, 1917690502, 11354266504, 12462638963], // Schlager Super Hits, Karneval Schlager Party, Schlagerparty, Schlager Sommer, Schlager Queens
  'ndw': [6758361584, 1230675621, 2734068964, 8937349862, 1106363531, 15022157843, 15344382803], // Neue Deutsche Welle, NDW Hits, Neue Deutsche Welle - NDW, NDW- Neue Deutsche Welle, ULTIMATE 80s NDW, NDW SaMu, 80er NDW
  'deutschpop': [11242422704, 10226082322, 8668716682, 10396822102, 10396828062], // Deutschpop Super Hits, Happy Deutschpop, Deutschpop Hits von heute, Deutschland, deine Hits - 00er / 10er (0.8.2)
  'deutschrock': [1956739222, 10738361282, 10396822102], // Deutschrock Essentials, Hits des Ostens (0.8.9, replaces the scene-band user playlist 6030118144), Deutschland 00er — plus Einzelsongs from the user's Spotify playlists
  'deutscher rap': [10578289242, 146820791, 11533942424, 1269072561, 11622388144], // Deutschrap Super Hits, Deutschrap Hits, Deutschrap Essentials, 90er Deutschrap, 00er Deutschrap (0.8.2)
  'ballermann': [10328601542, 9486947662, 4789726188, 7712049342], // Endlich wieder Malle, Après Ski Hits, Ballermann Hits Best Of, Ballermann (Markus Becker)
  'partyhits': [2097558104, 740966875, 11203091824, 8699026122, 1917690502, 10328601542], // Party Hits, Club Party Hits, Dance Hits, Schlager Super Hits, Schlagerparty, Endlich wieder Malle
  'new wave': [8515679522, 8700369282, 3291146382, 10082108122, 4055216422], // New Wave Essentials, Post-Punk Essentials, New Wave classics, New Wave - Dark Gothic post punk, 80s Oldschool Indie. New Wave & Post-Punk Classics
  'goth': [7615314822, 12920343183, 1511408641, 13593501061, 6727724224, 8700369282], // Essential Goth & Post-Punk, Gothic rock/Darkwave/Post-punk, Gothic Rock Top Tracks, Goth Essentials: Baby Bat Edition, Gothic Rock Playlist (Dark Wave/Post-punk/Deathrock), Post-Punk Essentials (0.8.2)
  'k-pop': [873660353, 4096400722, 12244134951, 10738561582, 11012274682, 7483261404, 9001527742, 9001299402, 7482846624, 8425646222], // K-Pop Essentials, Top K-Pop, Fresh K-Pop, K-Pop 2nd Generation, K-Pop 3rd Generation, Women of K-Pop, 2010s K-Pop Hits, 2000s K-Pop Hits, k-pop party!, Best of K-Pop 2020 (0.8.2)
  'hip-hop': [1976915302, 2979302822, 1724212365, 4676818664, 7662551722, 12547421383, 1996494362, 5172233424, 12052031251, 10229222482], // East Coast Essentials, West Coast Essentials, '90s Rap, 2000s Rap, '10s Rap, 2020s Rap, Rap Bangers, 80's Rap, GTA West Coast Classics, Skate Hip Hop (0.8.2)
  'xmas': [8454338222, 3773404202, 3833591862, 1055602641, 12024982931], // Christmas Hits, Christmas Classics, Christmas Pop, Weihnachten Hits, Weihnachten Rock Hits
  'für kenner': [7875469222, 7981359362, 7875539102, 7875467342, 7875544882, 14663194001, 10751473082, 12754566241, 14482486843, 12754554161, 12754478601, 12754594941, 12754576441, 164030071, 8702537662, 11054623262, 15339520123], // Classic Rock/Metal/Hip-Hop/New Wave Deep Cuts, Hidden Gems of Rock, Post-Punk Deep Cuts, The Cure/Depeche Mode/Smiths/New Order/Bowie/U2/R.E.M./Queen/Prince/Elton John/Madonna Deep Cuts

  // Decades
  '50s': [735402575, 4020144442, 9010212882, 5958115324], // 50s Rock 'n' Roll, Billboard 50s, 50's Blues, 50's Jazz
  '60s': [620264073, 1437011185, 8962730322, 14597757781, 3566625202, 9002635962, 8462280522], // 60s Hits, 60s Rock, 60s Pop, 60s Ballads, 60er, 60s Happy Hits, 60s Soul
  '70s': [1470022445, 8877326262, 5605928862, 57280214, 1319793647, 8496467462, 8403499142], // 70s Hits, 70s Happy Hits, 70er Jahre, 1970s, 70s Hits Top 100, 70s Party Hits, 70s Ballads
  '80s': [867825522, 1913763402, 11384036324, 6208592984, 8512471762, 8873745702, 8403360702], // 80s Hits, 80s Party Hits, 80's Essentials, 1980s, 80s Pop, 80s Happy Hits, 80s Ballads
  '90s': [878989033, 3829647662, 8873744282, 8403350722, 2322259622, 8311123682, 8027597282, 1283602355, // 90s Hits, 90er Party Hits, 90s Happy Hits, 90s Ballads, 90s Party Hits, 90s Pop, 90s Pop Rock, Zeitreise 90er
    1728093421, 14787069183, 5014738124, 5337198442, 1471284255, 1724212365], // + 90s Rock, 90er Electronic Essentials, 90s R&B, 90s Alternative, 90s Metal, '90s Rap (shared with their genres)
  '2000+': [248297032, 1977689462, 8777319042, 8951600962, 715215865, 14917741483, 9100953002, 8074581462, 13650084141, // 00s Hits, 00s Party Hits, 00s Ballads, 00s Acoustic Hits, 10s Party Hits, 10s Hits, 10s Ballads, 2010s Pop Rock, 20s Hits
    1419215845, 1057779131, 13693489781, // + 2000s Rock, 2010s Rock, 2020s Rock
    8326097522, 8282573142, 2021626162, 5411628342, // + 00s Pop, 10s Pop, 2000s R&B, 2010s R&B
    2004964442, 1045800791, 13693525421, // + 2000s Metal, 2010s Metal, 2020s Metal
    4676818664, 7662551722, 12547421383], // + 2000s Rap, '10s Rap, 2020s Rap (all shared with their genres)
};

/** Expected year range per decade genre — used by the build script to flag outliers. */
export const DECADE_RANGES: Record<string, [number, number]> = {
  '50s': [1950, 1959],
  '60s': [1960, 1969],
  '70s': [1970, 1979],
  '80s': [1980, 1989],
  '90s': [1990, 1999],
  '2000+': [2000, 2100],
};

/** File-name-safe slug for a genre id, e.g. 'für kenner' → 'fuer-kenner', 'r&b' → 'r-and-b'. */
export const poolSlug = (genreId: string): string =>
  genreId
    .toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/&/g, '-and-')
    .replace(/\+/g, '-plus')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
