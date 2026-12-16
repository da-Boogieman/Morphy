export function SystemMonitor() {
  return (
    <div className="bg-gray-900/60 rounded-lg p-6">
      <h3 className="text-xl font-bold text-white mb-4">System Monitor</h3>
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-gray-800/60 p-4 rounded-lg">
          <p className="text-xs text-gray-400 uppercase">Quantum Coherence</p>
          <p className="text-2xl font-bold text-purple-300">98%</p>
        </div>
        <div className="bg-gray-800/60 p-4 rounded-lg">
          <p className="text-xs text-gray-400 uppercase">Energy Level</p>
          <p className="text-2xl font-bold text-green-300">100</p>
        </div>
        <div className="bg-gray-800/60 p-4 rounded-lg">
          <p className="text-xs text-gray-400 uppercase">Status</p>
          <p className="text-2xl font-bold text-blue-300">Online</p>
        </div>
      </div>
    </div>
  );
}
