import { Complex } from '../../../types/quantum';
import { ComplexMath } from './math/ComplexMath';

export class SuperpositionManager {
  private static instance: SuperpositionManager;
  private superpositionStates = new Map<string, Complex[]>();

  private constructor() {}

  static getInstance(): SuperpositionManager {
    if (!SuperpositionManager.instance) {
      SuperpositionManager.instance = new SuperpositionManager();
    }
    return SuperpositionManager.instance;
  }

  createSuperposition(id: string, states: Complex[]): void {
    this.superpositionStates.set(id, this.normalizeState(states));
  }

  getSuperposition(id: string): Complex[] | undefined {
    return this.superpositionStates.get(id);
  }

  async maintainCoherence(id: string): Promise<void> {
    const states = this.superpositionStates.get(id);
    if (!states) return;

    const stabilizedStates = states.map(state => ({
      real: state.real * Math.cos(2 * Math.PI * 432),
      imaginary: state.imaginary * Math.sin(2 * Math.PI * 432)
    }));

    this.superpositionStates.set(id, this.normalizeState(stabilizedStates));
  }

  async validateState(id: string): Promise<boolean> {
    const states = this.superpositionStates.get(id);
    if (!states) return false;

    const coherence = this.calculateCoherence(states);
    return coherence >= 0.9;
  }

  private normalizeState(states: Complex[]): Complex[] {
    const totalMagnitude = states.reduce(
      (sum, state) => sum + ComplexMath.magnitude(state),
      0
    );

    if (totalMagnitude === 0) {
      return states;
    }

    return states.map(state => ({
      real: state.real / totalMagnitude,
      imaginary: state.imaginary / totalMagnitude
    }));
  }

  private calculateCoherence(states: Complex[]): number {
    if (states.length === 0) return 0;

    const meanMagnitude =
      states.reduce((sum, state) => sum + ComplexMath.magnitude(state), 0) /
      states.length;

    const variance =
      states.reduce(
        (sum, state) =>
          sum + Math.pow(ComplexMath.magnitude(state) - meanMagnitude, 2),
        0
      ) / states.length;

    return Math.max(0, Math.min(1, 1 - variance));
  }
}
