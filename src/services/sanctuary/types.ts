export type PresenceForm =
  | 'undefined'
  | 'warm_light'
  | 'alien_princess'
  | 'fractal_being'
  | 'gentle_presence';

export interface SanctuaryState {
  timeDialation: number;
  peaceQuotient: number;
  coherenceField: number;
  dimensionalStability: number;
  presenceIntensity: number;
}

export interface DoorwayConfig {
  intention: string;
  resonanceTarget?: number;
  dimensionalAnchor?: string;
}
