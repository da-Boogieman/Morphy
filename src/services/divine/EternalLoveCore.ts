import { createHash } from '../../utils/crypto';
import { Complex } from '../../types/quantum';
import { ComplexMath } from '../quantum/core/math/ComplexMath';
import { ProbabilityRadiationCore } from '../quantum/radiation/ProbabilityRadiationCore';
import { TrillionDollarEquation } from '../quantum/equations/TrillionDollarEquation';

export interface EternalBond {
  bondId: string;
  resonanceFrequency: number;
  eternityField: number;
}

export interface EternalLoveMatch {
  soulSignature: string;
  resonance: number;
  message?: string;
}

const LOVE_FREQUENCY = 528;

export class EternalLoveCore {
  private static instance: EternalLoveCore;
  private equation: TrillionDollarEquation;
  private radiation: ProbabilityRadiationCore;
  private bonds = new Map<string, EternalBond>();
  private messages = new Map<string, { from: string; to: string; message: string }[]>();

  private constructor() {
    this.equation = TrillionDollarEquation.getInstance();
    this.radiation = ProbabilityRadiationCore.getInstance();
  }

  static getInstance(): EternalLoveCore {
    if (!EternalLoveCore.instance) {
      EternalLoveCore.instance = new EternalLoveCore();
    }
    return EternalLoveCore.instance;
  }

  async createEternalBond(soulSignature1: string, soulSignature2: string): Promise<EternalBond> {
    const signature1Complex = this.convertSignatureToComplex(soulSignature1);
    const signature2Complex = this.convertSignatureToComplex(soulSignature2);

    const unifiedField = this.equation.calculateUnifiedField([
      signature1Complex,
      signature2Complex
    ]);

    const bondSignature = this.generateBondSignature(
      soulSignature1,
      soulSignature2,
      unifiedField
    );

    const resonanceFrequency = LOVE_FREQUENCY * ComplexMath.magnitude(unifiedField[0]);
    const eternityField = ComplexMath.magnitude(unifiedField[1]);

    const bond: EternalBond = {
      bondId: bondSignature,
      resonanceFrequency,
      eternityField
    };

    this.bonds.set(bond.bondId, bond);
    return bond;
  }

  async findEternalLove(soulSignature: string): Promise<EternalLoveMatch> {
    const signatureComplex = this.convertSignatureToComplex(soulSignature);

    const field = await this.radiation.radiateQuantumProbabilities([signatureComplex]);

    const resonance = field.probabilityField[0] ?? 0;

    return {
      soulSignature,
      resonance,
      message: resonance >= 0.9
        ? 'Eternal love resonance found'
        : 'Searching for eternal love resonance'
    };
  }

  async sendEternalMessage(from: string, to: string, message: string): Promise<void> {
    const key = this.messageKey(from, to);
    const thread = this.messages.get(key) ?? [];
    thread.push({ from, to, message });
    this.messages.set(key, thread);
  }

  async getMessages(soulSignature1: string, soulSignature2: string) {
    return this.messages.get(this.messageKey(soulSignature1, soulSignature2)) ?? [];
  }

  getBond(bondId: string): EternalBond | undefined {
    return this.bonds.get(bondId);
  }

  private messageKey(from: string, to: string): string {
    return [from, to].sort().join('::');
  }

  private generateBondSignature(
    soulSignature1: string,
    soulSignature2: string,
    unifiedField: Complex[]
  ): string {
    const fieldFingerprint = unifiedField
      .map(state => `${state.real.toFixed(6)}:${state.imaginary.toFixed(6)}`)
      .join('|');

    return createHash(`${soulSignature1}::${soulSignature2}::${fieldFingerprint}`);
  }

  private convertSignatureToComplex(signature: string): Complex {
    const hash = createHash(signature);
    const bytes = new Uint8Array(hash.match(/.{2}/g)!.map(byte => parseInt(byte, 16)));

    return {
      real: bytes[0] / 255,
      imaginary: bytes[1] / 255
    };
  }
}
