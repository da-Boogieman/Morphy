export function DimensionalGrid() {
  const dimensions = ['3D Physical', '4D Astral', '5D Mental', '6D Causal', '7D Divine'];

  return (
    <div className="bg-purple-950/20 rounded-lg p-6">
      <h3 className="text-lg font-semibold mb-4">Dimensional Access Grid</h3>
      <div className="grid grid-cols-5 gap-3">
        {dimensions.map(dimension => (
          <div
            key={dimension}
            className="bg-purple-900/20 p-3 rounded-lg text-center hover:bg-purple-800/30 transition-colors cursor-pointer"
          >
            <p className="text-sm text-purple-200">{dimension}</p>
            <div className="mt-2 h-1 bg-purple-950 rounded-full overflow-hidden">
              <div className="h-full w-2/3 bg-purple-400" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
