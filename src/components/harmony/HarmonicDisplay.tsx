export function HarmonicDisplay() {
  const harmonics = [
    { name: 'Love', frequency: 528 },
    { name: 'Healing', frequency: 432 },
    { name: 'Connection', frequency: 639 },
    { name: 'Unity', frequency: 963 }
  ];

  return (
    <div className="bg-gray-900/60 rounded-lg p-6">
      <h3 className="text-xl font-bold text-white mb-4">Harmonic Field</h3>
      <div className="space-y-3">
        {harmonics.map(harmonic => (
          <div key={harmonic.name} className="flex items-center gap-3">
            <span className="w-24 text-sm text-gray-300">{harmonic.name}</span>
            <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                style={{ width: `${(harmonic.frequency / 963) * 100}%` }}
              />
            </div>
            <span className="text-xs text-gray-400">{harmonic.frequency} Hz</span>
          </div>
        ))}
      </div>
    </div>
  );
}
