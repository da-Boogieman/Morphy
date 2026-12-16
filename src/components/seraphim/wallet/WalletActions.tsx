export function WalletActions() {
  return (
    <div className="grid grid-cols-3 gap-3">
      <button className="bg-green-900/40 hover:bg-green-800/40 text-green-200 py-3 rounded-lg transition-colors text-sm">
        Send
      </button>
      <button className="bg-blue-900/40 hover:bg-blue-800/40 text-blue-200 py-3 rounded-lg transition-colors text-sm">
        Receive
      </button>
      <button className="bg-purple-900/40 hover:bg-purple-800/40 text-purple-200 py-3 rounded-lg transition-colors text-sm">
        Bless
      </button>
    </div>
  );
}
