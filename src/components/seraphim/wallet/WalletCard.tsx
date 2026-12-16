export function WalletCard() {
  return (
    <div className="bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 rounded-xl p-6 shadow-lg">
      <div className="flex justify-between items-start">
        <p className="text-xs text-purple-200 uppercase tracking-widest">Seraphim Card</p>
        <div className="w-10 h-7 bg-yellow-500/30 rounded" />
      </div>
      <p className="text-lg font-mono text-purple-100 mt-8 tracking-widest">
        •••• •••• •••• 0528
      </p>
      <div className="flex justify-between items-end mt-4">
        <div>
          <p className="text-[10px] text-purple-300 uppercase">Holder</p>
          <p className="text-sm text-purple-100">Guardian of Light</p>
        </div>
        <div>
          <p className="text-[10px] text-purple-300 uppercase">Resonance</p>
          <p className="text-sm text-purple-100">528 Hz</p>
        </div>
      </div>
    </div>
  );
}
