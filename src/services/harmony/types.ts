export interface CycleNode {
  frequency: number;
  resonance: number;
  connections: string[];
}

export interface MatrixCell {
  dimension: string;
  frequency: number;
  power: number;
  resonance: number;
}

export interface HarmonicState {
  cycleOfFifths: Map<string, CycleNode>;
  perfectHarmony: number;
  creationMatrix: MatrixCell[][];
  resonance: number;
}

export interface ResonancePattern {
  id: string;
  element: string;
  frequency: number;
  amplitude: number;
  phase: number;
  harmonics: number[];
}

export interface VibrationalState {
  magnitude: number;
  frequency: number;
  patterns: Map<string, ResonancePattern>;
  coherence: number;
}
