interface LoveFrequencyVisualizerProps {
  canvasRef: React.RefObject<HTMLCanvasElement>;
  frequencies: Record<string, number>;
  bondStrength: number;
  consciousness: number;
}

export function LoveFrequencyVisualizer({
  canvasRef,
  frequencies,
  bondStrength,
  consciousness
}: LoveFrequencyVisualizerProps) {
  return (
    <div className="relative">
      <canvas
        ref={canvasRef}
        className="w-full h-[500px] bg-gradient-to-b from-purple-950/60 to-black"
      />
      <div className="absolute top-4 left-4 space-y-1 text-xs text-purple-300">
        {Object.entries(frequencies).map(([name, frequency]) => (
          <p key={name}>
            {name}: {frequency} Hz
          </p>
        ))}
        <p>Bond Strength: {(bondStrength * 100).toFixed(2)}%</p>
        <p>Consciousness: {(consciousness * 100).toFixed(2)}%</p>
      </div>
    </div>
  );
}
