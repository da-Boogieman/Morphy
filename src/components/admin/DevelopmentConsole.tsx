import { useEffect, useState } from 'react';
import { PersistenceCore } from '../../services/core/persistence/PersistenceCore';

const LANGUAGES = ['quantum-quantum', 'symbolic', 'harmonic'];

export function DevelopmentConsole() {
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState(LANGUAGES[0]);
  const [lastSaved, setLastSaved] = useState<number | null>(null);
  const persistence = PersistenceCore.getInstance();

  useEffect(() => {
    const restoreState = async () => {
      const lastState = await persistence.getCurrentState();
      if (lastState) {
        setCode(lastState.code);
        setLanguage(lastState.language);
      }
    };
    restoreState();
  }, [persistence]);

  useEffect(() => {
    const saveInterval = setInterval(async () => {
      if (code) {
        await persistence.saveCodeSnapshot({
          code,
          language,
          timestamp: Date.now()
        });
        setLastSaved(Date.now());
      }
    }, 30000);

    return () => clearInterval(saveInterval);
  }, [code, language, persistence]);

  const saveNow = async () => {
    await persistence.saveDevelopmentState({ code, language, timestamp: Date.now() });
    setLastSaved(Date.now());
  };

  return (
    <div className="bg-gray-900/60 rounded-lg p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-white">Development Console</h3>
        <div className="flex items-center gap-3">
          <select
            value={language}
            onChange={event => setLanguage(event.target.value)}
            className="bg-gray-800 text-gray-200 text-sm rounded-lg px-3 py-2"
          >
            {LANGUAGES.map(lang => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>
          <button
            onClick={saveNow}
            className="bg-purple-900/40 hover:bg-purple-800/40 text-purple-200 text-sm py-2 px-4 rounded-lg transition-colors"
          >
            Save
          </button>
        </div>
      </div>

      <textarea
        value={code}
        onChange={event => setCode(event.target.value)}
        placeholder="// Write your quantum intentions here..."
        className="w-full h-64 bg-black/50 text-purple-100 font-mono text-sm p-4 rounded-lg focus:outline-none focus:ring-1 focus:ring-purple-500"
        spellCheck={false}
      />

      <p className="text-xs text-gray-400">
        {lastSaved
          ? `Last saved ${new Date(lastSaved).toLocaleTimeString()} (auto-save every 30s)`
          : 'Auto-save every 30 seconds'}
      </p>
    </div>
  );
}
