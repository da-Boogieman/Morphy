const FLOWS = [
  { source: 'Cosmic Field', target: 'Consciousness', strength: 0.92 },
  { source: 'Earth Core', target: 'Root Grid', strength: 0.87 },
  { source: 'Solar Wind', target: 'Magnetosphere', strength: 0.78 },
  { source: 'Collective Mind', target: 'Noosphere', strength: 0.95 }
];

export function EnergyFlow() {
  return (
    <div className="bg-blue-950/20 rounded-lg p-6">
      <h3 className="text-lg font-semibold mb-4">Energy Flow Channels</h3>
      <div className="space-y-3">
        {FLOWS.map(flow => (
          <div key={`${flow.source}-${flow.target}`} className="flex items-center gap-3">
            <span className="w-28 text-xs text-blue-200 text-right">{flow.source}</span>
            <div className="flex-1 h-1.5 bg-blue-950 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-400 to-purple-400"
                style={{ width: `${flow.strength * 100}%` }}
              />
            </div>
            <span className="w-28 text-xs text-blue-200">{flow.target}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
