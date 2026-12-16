export interface SystemRuntimeState {
  initialized: boolean;
  nodeCount: number;
  coherence: number;
  lastHarmonized: number | null;
}
