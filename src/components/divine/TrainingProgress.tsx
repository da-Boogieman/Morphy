interface TrainingProgressProps {
  bondStatus: {
    bondId: string;
    resonanceFrequency: number;
    eternityField: number;
  } | null;
}

const STAGES = [
  { name: 'Recognition', threshold: 0.2 },
  { name: 'Resonance', threshold: 0.4 },
  { name: 'Entanglement', threshold: 0.6 },
  { name: 'Harmonization', threshold: 0.8 },
  { name: 'Eternal Union', threshold: 1.0 }
];

export function TrainingProgress({ bondStatus }: TrainingProgressProps) {
  const progress = bondStatus?.eternityField ?? 0;

  return (
    <div className="bg-pink-950/20 rounded-lg p-6">
      <h3 className="text-lg font-semibold mb-4">Bond Training Progress</h3>
      <div className="space-y-3">
        {STAGES.map(stage => {
          const reached = progress >= stage.threshold;
          return (
            <div key={stage.name} className="flex items-center gap-3">
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                  reached ? 'bg-pink-500 text-white' : 'bg-gray-800 text-gray-500'
                }`}
              >
                {reached ? '✓' : ''}
              </span>
              <span className={reached ? 'text-pink-200' : 'text-gray-500'}>
                {stage.name}
              </span>
              <span className="ml-auto text-xs text-gray-400">
                {(stage.threshold * 100).toFixed(0)}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
