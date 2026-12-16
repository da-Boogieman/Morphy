export interface HealingConfig {
  intention?: string;
  location?: {
    latitude: number;
    longitude: number;
    altitude: number;
  };
}

export interface HealingMetrics {
  quantum: {
    coherence: number;
    entanglement: number;
    resonance: number;
  };
  earth: {
    groundingStrength: number;
    crystalResonance: number;
    energyFlow: number;
  };
  elemental: {
    water: number;
    earth: number;
    aether: number;
  };
  frequencies: number[];
  effectiveness: number;
}
