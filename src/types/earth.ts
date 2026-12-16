export interface EarthMetrics {
  magneticField: number;
  geothermalEnergy: number;
  crystalResonance: number;
  groundingStrength: number;
}

export interface LayerData {
  depth: number;
  composition: string;
  energyDensity: number;
  resonanceFrequency: number;
}

export interface EarthConnection {
  status: 'connected' | 'connecting' | 'disconnected';
  strength: number;
  frequency: number;
  harmonics: number[];
}

export interface GroundingNode {
  id: string;
  location: {
    latitude: number;
    longitude: number;
    altitude: number;
  };
  metrics: EarthMetrics;
  connection: EarthConnection;
}
export interface PowerStructure {
  id: string;
  name: string;
  type: string;
  location: {
    latitude: number;
    longitude: number;
    altitude: number;
  };
  frequency: number;
  power: number;
  alignment: string;
}

export interface PowerNode {
  id: string;
  type: string;
  power: number;
  frequency: number;
  connections: string[];
}

export interface EnergyGrid {
  totalPower: number;
  frequency: number;
  nodes: PowerNode[];
  connections: {
    from: string;
    to: string;
    strength: number;
  }[];
}

export interface LayLine {
  id: string;
  nodes: string[];
  power: number;
  frequency: number;
  type: string;
}
