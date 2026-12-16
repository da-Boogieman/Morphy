import { Complex } from '../../../types/quantum';
import { QuantumGates } from './QuantumGates';
import { CircuitOperation } from './types/circuit';

export class QuantumCircuit {
  private operations: CircuitOperation[] = [];
  private maxQubits: number;

  constructor(maxQubits: number = 8) {
    this.maxQubits = maxQubits;
  }

  addGate(gate: string, qubit: number, params?: number): void {
    if (qubit >= this.maxQubits) {
      throw new Error('Qubit index exceeds circuit size');
    }

    this.operations.push({ gate, qubit, params });
  }

  async execute(initialState: Complex[][]): Promise<Complex[][]> {
    let currentState = [...initialState];

    for (const op of this.operations) {
      currentState[op.qubit] = await this.applyGate(
        op.gate,
        currentState[op.qubit],
        op.params
      );
    }

    return currentState;
  }

  private async applyGate(
    gate: string,
    state: Complex[],
    params?: number
  ): Promise<Complex[]> {
    const gateFunction = (QuantumGates as unknown as Record<string, (state: Complex[], params?: number) => Complex[]>)[gate];
    if (params !== undefined) {
      return gateFunction(state, params);
    }
    return gateFunction(state);
  }

  reset(): void {
    this.operations = [];
  }
}