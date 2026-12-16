export interface QuantumMemoryCellState {
  id: string;
  qubits: number[];
  entanglementMap: Map<string, number>;
  decoherenceTime: number;
}
