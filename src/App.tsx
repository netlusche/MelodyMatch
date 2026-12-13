import React from 'react';
import { GameProvider, useGame } from './state/GameContext';
import { useWakeLock } from './hooks/useWakeLock';
import { LandingScreen } from './components/LandingScreen';
import { SetupScreen } from './components/SetupScreen';
import { PassDeviceScreen } from './components/PassDeviceScreen';
import { TurnResultScreen } from './components/TurnResultScreen';
import { FinalResultsScreen } from './components/FinalResultsScreen';
import { QuizScreen } from './components/QuizScreen';
import { GenreScreen } from './components/GenreScreen';
import { BackgroundEffects } from './components/BackgroundEffects';
import { UpdatePrompt } from './components/UpdatePrompt';
import { translations } from './i18n/translations';

import { audioManager } from './services/audio';
import { refreshPreviewUrls } from './services/api';

import { X, Gauge } from 'lucide-react';

const MainContent: React.FC = () => {
  const { state } = useGame();

  switch (state.phase) {
    case 'LANDING':
      return <LandingScreen />;
    case 'SETUP':
      return <SetupScreen />;
    case 'GENRE_SELECTION':
      return <GenreScreen />;
    case 'PASS_DEVICE':
      return <PassDeviceScreen />;
    case 'QUIZ':
      return <QuizScreen />;
    case 'TURN_RESULT':
      return <TurnResultScreen />;
    case 'FINAL_RESULTS':
      return <FinalResultsScreen />;
    default:
      return <SetupScreen />;
  }
};

const MainApp: React.FC = () => {
  const { state, dispatch } = useGame();
  const t = translations[state.lang as keyof typeof translations] || translations.en;
  const [showGenresOverlay, setShowGenresOverlay] = React.useState(false);
  const [showStartOverConfirm, setShowStartOverConfirm] = React.useState(false);
  const [showScoreOverlay, setShowScoreOverlay] = React.useState(false);

  const wakeLockActive = ['PASS_DEVICE', 'QUIZ', 'TURN_RESULT'].includes(state.phase);
  useWakeLock(wakeLockActive);

  React.useEffect(() => {
    audioManager.registerUnlockListeners();
  }, []);

  React.useEffect(() => {
    document.body.className = '';
    document.body.classList.add(`theme-${state.theme || 'default'}`);
  }, [state.theme]);

  React.useEffect(() => {
    if (state.phase === 'QUIZ' && state.currentSong?.previewUrl) {
      const song = state.currentSong;
      audioManager.playSong(song.previewUrl).catch(async (err) => {
        if (err.name !== 'NotAllowedError') {
          // Resource/network error — URL may have expired, try refreshing once
          try {
            const refreshed = await refreshPreviewUrls([song]);
            const freshUrl = refreshed[0]?.previewUrl;
            if (freshUrl) audioManager.playSong(freshUrl).catch(() => {});
          } catch {
            // Silent fail
          }
        }
      });
    } else {
      audioManager.stop();
    }
  }, [state.phase, state.currentSong]);

  const getGenreLabel = (id: string): string => {
    const decMap: Record<string, { en: string; de: string }> = {
      '50s': { en: '50s', de: '50er' },
      '60s': { en: '60s', de: '60er' },
      '70s': { en: '70s', de: '70er' },
      '80s': { en: '80s', de: '80er' },
      '90s': { en: '90s', de: '90er' },
      '2000+': { en: '2000+', de: '2000+' },
    };
    if (decMap[id]) {
      return state.lang === 'de' ? decMap[id].de : decMap[id].en;
    }

    const baseMap: Record<string, string> = {
      'pop': 'Pop',
      'rock': 'Rock',
      'indie': 'Indie',
      'new wave': 'New Wave / Post-Punk',
      'goth': 'Goth',
      'k-pop': 'K-Pop',
      'hip-hop': 'Hip-Hop',
      'electronic': 'Electronic',
      'r&b': 'R&B',
      'alternative': 'Alternative',
      'classic rock': 'Classic Rock',
      'heavy metal': 'Heavy Metal',
      'all': 'Charts',
    };
    if (baseMap[id]) return baseMap[id];

    const deMap: Record<string, string> = {
      'schlager': t.genre_schlager,
      'ndw': t.genre_ndw,
      'deutschpop': t.genre_deutschpop,
      'deutschrock': t.genre_deutschrock,
      'deutscher rap': t.genre_deutscher_rap,
      'ballermann': t.genre_ballermann,
      'partyhits': t.genre_partyhits,
      'xmas': t.genre_xmas,
      'für kenner': t.genre_fuer_kenner,
    };
    return deMap[id] || id;
  };
  
  return (
    <div style={{ position: 'relative', width: '100%', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <BackgroundEffects />
      <MainContent />
      <UpdatePrompt />

      {state.phase !== 'SETUP' && state.phase !== 'LANDING' && (
        <button
          onClick={() => setShowStartOverConfirm(true)}
          className="start-over-btn"
        >
          {t.startOver}
        </button>
      )}

      {showStartOverConfirm && (
        <div className="modal-overlay" onClick={() => setShowStartOverConfirm(false)}>
          <div style={{
            background: 'var(--card)',
            border: '1.5px dashed var(--danger)',
            borderRadius: '16px',
            padding: '1.5rem',
            maxWidth: '320px',
            width: '100%',
            textAlign: 'center',
            boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
            animation: 'scaleIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.15) forwards'
          }} onClick={e => e.stopPropagation()}>
            <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--danger)', fontSize: '1.2rem', fontWeight: 800 }}>
              {state.lang === 'de' ? 'Willst du wirklich neu starten?' : 'Do you really want to restart?'}
            </h3>
            <p className="text-muted" style={{ margin: '0 0 1.25rem 0', fontSize: '0.9rem', lineHeight: '1.4' }}>
              {state.lang === 'de' ? 'Dein aktueller Spielstand geht dabei verloren.' : 'Your current progress will be lost.'}
            </p>
            <div style={{ display: 'flex', gap: '0.5rem', width: '100%' }}>
              <button 
                type="button"
                className="option-button outline w-full"
                style={{ minHeight: '40px', fontSize: '0.9rem' }}
                onClick={() => setShowStartOverConfirm(false)}
              >
                {t.cancel}
              </button>
              <button 
                type="button"
                className="option-button danger w-full"
                style={{ minHeight: '40px', fontSize: '0.9rem' }}
                onClick={() => {
                  dispatch({type: 'RESET_GAME'});
                  setShowStartOverConfirm(false);
                }}
              >
                {t.yesStartOver}
              </button>
            </div>
          </div>
        </div>
      )}

      {state.phase !== 'SETUP' && state.phase !== 'GENRE_SELECTION' && state.phase !== 'LANDING' && (
        <button
          onClick={() => setShowGenresOverlay(true)}
          className="selected-genres-link"
        >
          {t.selectedGenresBtn}
        </button>
      )}

      {state.phase !== 'SETUP' && state.phase !== 'GENRE_SELECTION' && state.phase !== 'LANDING' && (
        <button
          onClick={() => setShowScoreOverlay(true)}
          className="score-btn"
        >
          {t.scoreBtn}
        </button>
      )}

      {showScoreOverlay && (
        <div className="modal-overlay" onClick={() => setShowScoreOverlay(false)}>
          <div style={{
            background: 'var(--card)',
            border: '1.5px solid var(--border-hover)',
            borderRadius: '20px',
            padding: '1.5rem',
            maxWidth: '360px',
            width: '100%',
            boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
            animation: 'scaleIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.15) forwards',
          }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800 }}>{t.currentScore}</h3>
              <button
                type="button"
                onClick={() => setShowScoreOverlay(false)}
                style={{ background: 'transparent', border: '1px solid var(--border)', borderRadius: '50%', width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                <X size={16} />
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              {[...state.players]
                .sort((a, b) => b.score - a.score)
                .map((player, idx) => (
                  <div key={player.id} style={{
                    display: 'flex', alignItems: 'center', gap: '0.75rem',
                    padding: '0.6rem 0.9rem',
                    background: 'var(--row-bg)',
                    borderRadius: '10px',
                    border: player.id === state.players[state.currentPlayerIndex]?.id ? '1px solid var(--primary)' : '1px solid transparent',
                  }}>
                    <span style={{ fontWeight: 700, fontSize: '0.85rem', color: idx === 0 ? 'var(--gold, #f59e0b)' : 'var(--text-muted)', minWidth: 16 }}>
                      {idx + 1}
                    </span>
                    <span style={{ flex: 1, fontWeight: 600, fontSize: '0.95rem' }}>{player.name}</span>
                    <span style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--primary)' }}>{player.score}</span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      {showGenresOverlay && (
        <div className="modal-overlay" onClick={() => setShowGenresOverlay(false)}>
          <div className="selected-genres-dialog" onClick={e => e.stopPropagation()}>
            <div className="selected-genres-header">
              <h3>{t.selectedGenresTitle}</h3>
              <button 
                type="button" 
                className="icon-button outline" 
                onClick={() => setShowGenresOverlay(false)}
                style={{ padding: '0.4rem', borderRadius: '50%' }}
              >
                <X size={18} />
              </button>
            </div>
            <div className="selected-genres-body">
              <div className="genres-chips-container">
                {state.genres.map(id => (
                  <span key={id} className="genre-chip">
                    {getGenreLabel(id)}
                  </span>
                ))}
              </div>
              <p className="selected-difficulty">
                <Gauge size={16} aria-hidden="true" />
                {t.difficulty}: <strong>{t[`difficulty_${state.difficulty ?? 'medium'}` as const]}</strong>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <GameProvider>
      <MainApp />
    </GameProvider>
  );
};

export default App;
