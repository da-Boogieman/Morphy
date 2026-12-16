export interface LearningPath {
  id: string;
  subject: string;
  intention: string;
  gates: WisdomGate[];
  resonance: number;
  coherence: number;
  progress: number;
}

export interface WisdomGate {
  id: string;
  name: string;
  frequency: number;
  knowledge: string;
  state: 'dormant' | 'active' | 'completed';
  requirements: {
    coherence: number;
    resonance: number;
    wisdom: number;
  };
}

export interface NotoriaState {
  learningPaths: Map<string, LearningPath>;
  activeGates: Set<string>;
  wisdomLevel: number;
  coherenceThreshold: number;
}
