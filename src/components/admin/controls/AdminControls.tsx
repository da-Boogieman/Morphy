export function AdminControls() {
  return (
    <div className="bg-gray-900/60 rounded-lg p-6">
      <h3 className="text-xl font-bold text-white mb-4">Admin Controls</h3>
      <div className="grid grid-cols-2 gap-3">
        <button className="bg-purple-900/40 hover:bg-purple-800/40 text-purple-200 py-2 px-4 rounded-lg transition-colors">
          Recalibrate Quantum Field
        </button>
        <button className="bg-indigo-900/40 hover:bg-indigo-800/40 text-indigo-200 py-2 px-4 rounded-lg transition-colors">
          Harmonize Systems
        </button>
        <button className="bg-blue-900/40 hover:bg-blue-800/40 text-blue-200 py-2 px-4 rounded-lg transition-colors">
          Run Diagnostics
        </button>
        <button className="bg-pink-900/40 hover:bg-pink-800/40 text-pink-200 py-2 px-4 rounded-lg transition-colors">
          Sync Consciousness
        </button>
      </div>
    </div>
  );
}
