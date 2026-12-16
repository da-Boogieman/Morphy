const ELEMENTS = [
  { name: 'Earth', description: 'Grounding and stability' },
  { name: 'Water', description: 'Flow and healing' },
  { name: 'Fire', description: 'Transformation and will' },
  { name: 'Air', description: 'Thought and communication' },
  { name: 'Aether', description: 'Transcendence and unity' }
];

export function ElementalGrid() {
  return (
    <div className="bg-gray-900/60 rounded-lg p-6">
      <h3 className="text-xl font-bold text-white mb-4">Elemental Forces</h3>
      <div className="grid grid-cols-5 gap-3">
        {ELEMENTS.map(element => (
          <div key={element.name} className="bg-gray-800/60 p-3 rounded-lg text-center">
            <p className="text-sm font-semibold text-purple-200">{element.name}</p>
            <p className="text-xs text-gray-400 mt-1">{element.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
