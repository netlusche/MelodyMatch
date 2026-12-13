import React, { useEffect, useRef, useState } from 'react';
import { useGame } from '../state/GameContext';
import { translations } from '../i18n/translations';
import { Smartphone, Play, Loader2 } from 'lucide-react';
import { normalizeString, artistsMatch } from '../utils/stringUtils';
import { audioManager } from '../services/audio';
import { fetchTrackYear, fetchDeezerReleaseYear, prepareSongForPlayback, isTrackUnavailable } from '../services/api';
import { Song } from '../types';

export const PassDeviceScreen: React.FC = () => {
  const { state, dispatch } = useGame();
  const t = translations[state.lang as keyof typeof translations] || translations.en;
  const currentPlayer = state.players[state.currentPlayerIndex];
  const [isBeginning, setIsBeginning] = useState(false);
  // Song picked and made playable while the device is being passed on.
  // Pool songs carry no preview URL, so it is fetched here in advance: the audio
  // must start synchronously inside the "Begin Turn" tap for iOS Safari.
  const [preparedSong, setPreparedSong] = useState<Song | null>(null);
  // Year lookup for live songs (Charts) started while the device is passed on,
  // so it has much more time than the 4 s after "Begin Turn".
  const yearLookup = useRef<{ id: number; promise: Promise<string> } | null>(null);

  const startYearLookup = (song: Song): Promise<string> => {
    if (yearLookup.current?.id === song.id) return yearLookup.current.promise;
    const promise = fetchTrackYear(song.id, song.title, song.artist);
    yearLookup.current = { id: song.id, promise };
    return promise;
  };

  const pickRandomSong = (exclude: Set<number>): Song | null => {
    const playedKeys = new Set(
      state.history.map((h) => `${normalizeString(h.song.title)}-${normalizeString(h.song.artist)}`)
    );
    const usable = state.songPool.filter((s) => !exclude.has(s.id) && !isTrackUnavailable(s.id));
    const availablePool = usable.filter((s) => {
      const isPlayedId = state.history.some((h) => h.song.id === s.id);
      const songKey = `${normalizeString(s.title)}-${normalizeString(s.artist)}`;
      return !isPlayedId && !playedKeys.has(songKey);
    });
    // Artist cap: at most 2 songs per artist per game (1 in short games), so superstars
    // with many songs (Queen, ABBA, The Cure …) don't dominate. Relaxed if nothing else is left.
    const limit = state.players.length * state.totalRounds <= 10 ? 1 : 2;
    const playedArtists = state.history.map((h) => h.song.artist);
    const underCap = availablePool.filter(
      (s) => playedArtists.filter((a) => artistsMatch(a, s.artist)).length < limit
    );
    const poolToUse = underCap.length > 0 ? underCap : availablePool.length > 0 ? availablePool : usable;
    return poolToUse.length > 0 ? poolToUse[Math.floor(Math.random() * poolToUse.length)] : null;
  };

  /** Picks songs until one is playable (max. 5 attempts). */
  const pickPlayableSong = async (): Promise<Song | null> => {
    const tried = new Set<number>();
    for (let attempt = 0; attempt < 5; attempt++) {
      const candidate = pickRandomSong(tried);
      if (!candidate) return null;
      tried.add(candidate.id);
      const ready = await prepareSongForPlayback(candidate);
      if (ready) return ready;
    }
    return null;
  };

  useEffect(() => {
    let cancelled = false;
    pickPlayableSong().then((song) => {
      if (cancelled || !song) return;
      setPreparedSong(song);
      if (!song.year) startYearLookup(song);
    });
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.currentRound, state.currentPlayerIndex]);

  const handleBeginTurn = () => {
    if (isBeginning) return;
    setIsBeginning(true);

    const demoSong: Song = { id: 1, title: 'Demo Song', artist: 'Demo Artist', year: '2023', previewUrl: '', artworkUrl: '' };

    // Normally the song is already prepared. If not (very fast tap / slow network),
    // pick one now and prepare it asynchronously — audio then starts once the quiz shows.
    let songPromise: Promise<Song>;
    if (preparedSong?.previewUrl) {
      // Play the song immediately and synchronously inside the user gesture handler
      // to preserve the gesture token for iOS Safari.
      audioManager.playSong(preparedSong.previewUrl).catch(err => {
        console.warn("Autoplay initiation failed on user gesture:", err);
      });
      songPromise = Promise.resolve(preparedSong);
    } else {
      songPromise = pickPlayableSong().then((s) => s || pickRandomSong(new Set()) || demoSong);
    }

    // 1. Minimum delay for the loading animation
    const delayPromise = new Promise(resolve => setTimeout(resolve, 4000));

    // 2. Resolve the release year: pooled songs already carry a verified year,
    //    live songs (Charts) are looked up from the moment the song is prepared; if that takes
    //    longer than 4 s after the tap, the Deezer release date is used instead
    const yearPromise: Promise<string> = songPromise.then((song) => {
      if (song.year) return song.year;
      if (!song.id || song.id === 1) return '2023';
      const timeoutPromise = new Promise<string>((_, reject) =>
        setTimeout(() => reject(new Error("Year fetch timeout")), 4000)
      );
      // Too slow: Deezer's release date of the track is a much better guess than "this year"
      return Promise.race([startYearLookup(song), timeoutPromise])
        .catch(() => fetchDeezerReleaseYear(song.id))
        .then((year) => year || new Date().getFullYear().toString());
    });

    // 3. Wait for the delay, the song and its year
    Promise.all([delayPromise, songPromise, yearPromise]).then(([_, song, year]) => {
      dispatch({
        type: 'BEGIN_TURN',
        payload: { song: { ...song, year } }
      });
    });
  };

  if (!currentPlayer) return null;

  if (isBeginning) {
    const getLoadingText = () => {
      const isDe = state.lang === 'de';
      switch (state.theme) {
        case 'matrix':
          return isDe ? 'Simulation wird initialisiert...' : 'Initializing simulation...';
        case 'sakura':
          return isDe ? 'Blütenblätter werden gesammelt...' : 'Gathering cherry blossoms...';
        case 'westeros':
          return isDe ? 'Funken werden entzündet...' : 'Igniting flames...';
        case 'vaporwave':
          return isDe ? 'Wellen werden synthetisiert...' : 'Synthesizing wave...';
        case 'default':
        default:
          return isDe ? 'Party-Tracks werden geladen...' : 'Loading party tracks...';
      }
    };

    return (
      <div className="screen center-content fade-in" style={{ justifyContent: 'center', minHeight: '80vh' }}>
        <div className="music-player-ui primary-glow" style={{ padding: '2rem', borderRadius: '50%', background: 'var(--card)', display: 'inline-flex', marginBottom: '1.5rem' }}>
          <Loader2 size={64} className="loading-spinner" />
        </div>
        <h2 className="title-gradient text-center" style={{ fontSize: '1.4rem', fontWeight: 800, margin: 0, paddingInline: '1rem' }}>
          {getLoadingText()}
        </h2>
      </div>
    );
  }

  return (
    <div className="screen center-content fade-in">
      <div className="text-muted text-center font-bold glow-text w-full" style={{ fontSize: '1.2rem', marginBottom: '0.5rem', marginTop: '-1rem' }}>
        {t.round} {state.currentRound} / {state.totalRounds}
      </div>
      <div className="icon-container primary-glow mb-4">
        <Smartphone size={80} className="icon active-bounce" />
      </div>
      <h2 className="subtitle">{t.passTo}</h2>
      <h1 className="title-gradient gigantic text-center">{currentPlayer.name}</h1>
      
      <div className="mt-8 w-full max-w-sm">
        <button 
          className="option-button primary large w-full pulse-animation" 
          onClick={handleBeginTurn}
          disabled={isBeginning}
        >
          <Play fill="currentColor" size={24} />
          <span>{t.beginTurn}</span>
        </button>
      </div>
    </div>
  );
};
