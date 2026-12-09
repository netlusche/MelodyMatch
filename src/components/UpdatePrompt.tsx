import React from 'react';
import { useRegisterSW } from 'virtual:pwa-register/react';
import { useGame } from '../state/GameContext';
import { translations } from '../i18n/translations';

const CHECK_INTERVAL_MS = 60 * 60 * 1000; // hourly
// Only interrupt the user outside of an active round
const SAFE_PHASES = ['LANDING', 'SETUP', 'FINAL_RESULTS'];

export const UpdatePrompt: React.FC = () => {
  const { state } = useGame();
  const t = translations[state.lang as keyof typeof translations] || translations.en;
  const [dismissed, setDismissed] = React.useState(false);

  const {
    needRefresh: [needRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_swUrl, registration) {
      if (!registration) return;
      const check = () => {
        if (navigator.onLine) registration.update().catch(() => {});
      };
      // iOS standalone apps often resume instead of relaunching — check on resume too
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') check();
      });
      setInterval(check, CHECK_INTERVAL_MS);
    },
  });

  if (!needRefresh || dismissed || !SAFE_PHASES.includes(state.phase)) return null;

  return (
    <div className="update-toast" role="status">
      <span className="update-toast-text">{t.updateAvailable}</span>
      <div className="update-toast-actions">
        <button type="button" className="update-toast-later" onClick={() => setDismissed(true)}>
          {t.updateLater}
        </button>
        <button type="button" className="update-toast-now" onClick={() => updateServiceWorker(true)}>
          {t.updateNow}
        </button>
      </div>
    </div>
  );
};
