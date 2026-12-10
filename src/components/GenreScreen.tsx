import React, { useState } from 'react';
import { useGame } from '../state/GameContext';
import { translations } from '../i18n/translations';
import { fetchSongs } from '../services/api';
import { Music, Play, Loader2, Gauge } from 'lucide-react';
import { Difficulty } from '../types';

const DIFFICULTIES: Difficulty[] = ['easy', 'medium', 'hard'];

/**
 * Christmas season: first Sunday of Advent up to and including Epiphany (6 January).
 * During the season X-Mas moves to the front and wears a Santa hat.
 * `?xmas=1` / `?xmas=0` forces it on/off for testing.
 */
const isChristmasSeason = (now = new Date()): boolean => {
  const force = new URLSearchParams(window.location.search).get('xmas');
  if (force === '1') return true;
  if (force === '0') return false;
  const year = now.getFullYear();
  const day = new Date(year, now.getMonth(), now.getDate());
  if (day <= new Date(year, 0, 6)) return true; // 1–6 January
  // 4th Advent = last Sunday on or before 24 December, 1st Advent three weeks earlier
  const christmasEve = new Date(year, 11, 24);
  const firstAdvent = new Date(year, 11, 24 - christmasEve.getDay() - 21);
  return day >= firstAdvent;
};

/** Small decorative Santa hat that sits on the button's top-left corner. */
const SantaHat: React.FC = () => (
  <svg className="santa-hat" viewBox="0 0 40 32" width="30" height="24" aria-hidden="true" focusable="false">
    <path d="M6 24 C 8 12, 18 3, 30 5 C 34 6, 36 10, 35 14 C 31 11, 26 12, 24 16 L 26 24 Z" fill="#d42a2a" />
    <path d="M18 6 C 24 3, 31 4, 34 9" fill="none" stroke="#ff6b6b" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
    <rect x="3" y="21" width="26" height="7" rx="3.5" fill="#fafafa" />
    <circle cx="35" cy="15" r="4" fill="#fafafa" />
  </svg>
);

export const GenreScreen: React.FC = () => {
  const { state, dispatch } = useGame();
  const t = translations[state.lang as keyof typeof translations] || translations.en;
  
  const DECADE_GENRES = [
    { id: '50s', label: { en: '50s', de: '50er' } },
    { id: '60s', label: { en: '60s', de: '60er' } },
    { id: '70s', label: { en: '70s', de: '70er' } },
    { id: '80s', label: { en: '80s', de: '80er' } },
    { id: '90s', label: { en: '90s', de: '90er' } },
    { id: '2000+', label: { en: '2000+', de: '2000+' } }
  ];

  const BASE_GENRES = [
    { id: 'pop', label: 'Pop' },
    { id: 'rock', label: 'Rock' },
    { id: 'indie', label: 'Indie' },
    { id: 'new wave', label: 'New Wave / Post-Punk' },
    { id: 'goth', label: 'Goth' },
    { id: 'k-pop', label: 'K-Pop' },
    { id: 'hip-hop', label: 'Hip-Hop' },
    { id: 'electronic', label: 'Electronic' },
    { id: 'r&b', label: 'R&B' },
    { id: 'alternative', label: 'Alternative' },
    { id: 'classic rock', label: 'Classic Rock' },
    { id: 'heavy metal', label: 'Heavy Metal' }
  ];

  const DE_EXTRAS = [
    { id: 'schlager', translationKey: 'genre_schlager' },
    { id: 'ndw', translationKey: 'genre_ndw' },
    { id: 'deutschpop', translationKey: 'genre_deutschpop' },
    { id: 'deutschrock', translationKey: 'genre_deutschrock' },
    { id: 'deutscher rap', translationKey: 'genre_deutscher_rap' },
    { id: 'ballermann', translationKey: 'genre_ballermann' },
    { id: 'partyhits', translationKey: 'genre_partyhits' },
    { id: 'xmas', translationKey: 'genre_xmas' },
    { id: 'für kenner', translationKey: 'genre_fuer_kenner' }
  ];

  const availableDecades = DECADE_GENRES.map(d => ({
    id: d.id,
    label: state.lang === 'de' ? d.label.de : d.label.en
  }));

  const christmasSeason = isChristmasSeason();
  const allGenres = [
    { id: 'all', label: 'Charts' },
    ...BASE_GENRES,
    ...DE_EXTRAS.map(g => ({
      id: g.id,
      label: (t as any)[g.translationKey] || g.id
    }))
  ];
  // In the Christmas season X-Mas comes first, even before Charts
  const availableGenres = christmasSeason
    ? [...allGenres.filter(g => g.id === 'xmas'), ...allGenres.filter(g => g.id !== 'xmas')]
    : allGenres;

  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [difficulty, setDifficulty] = useState<Difficulty>(state.difficulty ?? 'medium');
  const [isLoading, setIsLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(false);

  const handleGenreToggle = (id: string) => {
    let newSelection = [...selectedGenres];
    if (newSelection.includes(id)) {
      newSelection = newSelection.filter(g => g !== id);
    } else {
      newSelection.push(id);
    }
    setSelectedGenres(newSelection);
  };

  const handleStart = async () => {
    if (selectedGenres.length === 0) {
      setShowAlert(true);
      return;
    }
    setIsLoading(true);
    // Size the song pool dynamically based on game configuration, with a safe buffer and a minimum of 100 songs
    const neededSongsCount = Math.max(100, state.players.length * state.totalRounds + 10);
    const fetchedSongs = await fetchSongs(neededSongsCount, selectedGenres, difficulty);
    
    if (fetchedSongs.length > 0) {
      dispatch({ type: 'SET_SONG_POOL', payload: { songs: fetchedSongs } });
    }
    
    dispatch({
      type: 'START_GAME',
      payload: { genres: selectedGenres, difficulty }
    });
    setIsLoading(false);
  };

  return (
    <div className="screen setup-screen fade-in">
      <h1 className="title-gradient gigantic text-center mb-2">{t.setupGenres}</h1>
      
      <div className="setup-section w-full max-w-sm mt-2" style={{ maxHeight: 'calc(100vh - 330px)', overflowY: 'auto', paddingRight: '0.25rem' }}>
        <p className="text-muted mb-3" style={{ fontSize: '0.85rem', marginTop: '-0.25rem', lineHeight: '1.2' }}>{t.genreHelper}</p>

        <h2 className="section-title flex justify-between w-full" style={{ marginBottom: '0.5rem', fontSize: '1.05rem', borderBottom: '1px solid var(--border)' }}>
          <span><Music className="icon" size={18} /> {state.lang === 'de' ? 'Jahrzehnte' : 'Decades'}</span>
        </h2>
        <div className="options-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: '0.5rem', marginBottom: '1.5rem' }}>
          {availableDecades.map(d => (
            <button 
              key={d.id}
              className={`option-button ${selectedGenres.includes(d.id) ? 'active' : 'outline'}`}
              style={{ padding: '0.5rem', minHeight: '44px', fontSize: '0.9rem' }}
              onClick={() => handleGenreToggle(d.id)}
            >
              {d.label}
            </button>
          ))}
        </div>

        <h2 className="section-title flex justify-between w-full" style={{ marginBottom: '0.5rem', fontSize: '1.05rem', borderBottom: '1px solid var(--border)' }}>
          <span><Music className="icon" size={18} /> {state.lang === 'de' ? 'Musik-Genres' : 'Music Genres'}</span>
        </h2>
        <div className="options-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: '0.5rem' }}>
          {availableGenres.map(g => (
            <button
              key={g.id}
              className={`option-button ${selectedGenres.includes(g.id) ? 'active' : 'outline'} ${g.id === 'für kenner' ? 'genre-kenner' : ''} ${christmasSeason && g.id === 'xmas' ? 'genre-xmas-season' : ''}`}
              style={{ padding: '0.5rem', minHeight: '44px', fontSize: '0.9rem' }}
              onClick={() => handleGenreToggle(g.id)}
            >
              {christmasSeason && g.id === 'xmas' && <SantaHat />}
              {g.label}
            </button>
          ))}
        </div>
      </div>

      <div className="w-full max-w-sm mt-4">
        <h2 className="section-title" style={{ marginBottom: '0.5rem', fontSize: '1.05rem' }}>
          <Gauge className="icon" size={18} /> {t.difficulty}
        </h2>
        <div className="options-grid" role="radiogroup" aria-label={t.difficulty} style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem', marginBottom: '1rem' }}>
          {DIFFICULTIES.map(d => (
            <button
              key={d}
              role="radio"
              aria-checked={difficulty === d}
              className={`option-button ${difficulty === d ? 'active' : 'outline'}`}
              style={{ padding: '0.5rem', minHeight: '44px', fontSize: '0.9rem' }}
              onClick={() => setDifficulty(d)}
            >
              {t[`difficulty_${d}` as const]}
            </button>
          ))}
        </div>
        <button 
          className={`option-button primary large w-full ${selectedGenres.length === 0 ? 'visually-disabled' : ''}`} 
          onClick={handleStart} 
          disabled={isLoading}
        >
          {isLoading ? (
            <Loader2 className="icon" size={20} style={{ animation: 'spin 2s linear infinite' }} />
          ) : (
            <Play className="icon" size={20} />
          )} 
          <span style={{ marginLeft: '0.5rem' }}>{isLoading ? 'Loading...' : t.start}</span>
        </button>
      </div>

      {showAlert && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.75)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2000,
          padding: '1.5rem',
          animation: 'fadeIn 0.2s ease-out'
        }}>
          <div style={{
            background: 'var(--card)',
            border: '2px solid var(--border-hover)',
            borderRadius: '16px',
            padding: '1.5rem',
            maxWidth: '320px',
            width: '100%',
            textAlign: 'center',
            boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
            animation: 'scaleIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
          }}>
            <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--danger)', fontSize: '1.25rem', fontWeight: 800 }}>
              {state.lang === 'de' ? 'Hinweis' : 'Notice'}
            </h3>
            <p className="text-muted" style={{ margin: '0 0 1.25rem 0', fontSize: '0.95rem', lineHeight: '1.4' }}>
              {state.lang === 'de' 
                ? 'Bitte wähle mindestens ein Genre oder Jahrzehnt aus, bevor du das Spiel startest.' 
                : 'Please select at least one genre or decade before starting the game.'}
            </p>
            <button 
              className="option-button primary w-full"
              style={{ minHeight: '44px', fontSize: '0.95rem' }}
              onClick={() => setShowAlert(false)}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
