export interface ElementalState {
  type: string;
  frequency: number;
  power: number;
  attributes: Record<string, number>;
}

export interface ElementalForce {
  element: string;
  power: number;
  frequency: number;
  attributes: Record<string, number>;
}
