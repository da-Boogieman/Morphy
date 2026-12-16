// Update MorphyCore to include new integrations
import { SystemManager } from './SystemManager';
import { AkashicCore } from '../akashic/AkashicCore';
import { SanctuaryCore } from '../admin/SanctuaryCore';
import { CompilerCore } from '../compute/compiler/CompilerCore';
import { InternalComputer } from '../compute/InternalComputer';
import { SystemIntegrator } from './SystemIntegrator';
import { AncientWisdomCore } from '../wisdom/AncientWisdomCore';
import { RefinementCore } from './refinement/RefinementCore';
import type { SystemMetrics } from '../../types/core';

export class MorphyCore {
  private static instance: MorphyCore;
  private systemManager: SystemManager;
  private systemIntegrator: SystemIntegrator;
  private akashicCore: AkashicCore;
  private sanctuaryCore: SanctuaryCore;
  private compilerCore: CompilerCore;
  private internalComputer: InternalComputer;
  private ancientWisdom: AncientWisdomCore;
  private refinementCore: RefinementCore;

  private constructor() {
    // Initialize all core systems
    this.systemManager = SystemManager.getInstance();
    this.systemIntegrator = SystemIntegrator.getInstance();
    this.akashicCore = AkashicCore.getInstance();
    this.sanctuaryCore = SanctuaryCore.getInstance();
    this.compilerCore = CompilerCore.getInstance();
    this.internalComputer = InternalComputer.getInstance();
    this.ancientWisdom = AncientWisdomCore.getInstance();
    this.refinementCore = RefinementCore.getInstance();
    
  }

  static getInstance(): MorphyCore {
    if (!MorphyCore.instance) {
      MorphyCore.instance = new MorphyCore();
    }
    return MorphyCore.instance;
  }

  async initialize(): Promise<void> {
    await this.systemIntegrator.initializeAllSystems();
    await this.harmonizeAllSystems();
    await this.ancientWisdom.harmonizeWithSacredSites();
    await this.refinementCore.refineSystem();
  }

  private async harmonizeAllSystems(): Promise<void> {
    const harmony = await this.systemIntegrator.harmonizeAllSystems();
    console.log('System Harmony:', harmony);
  }

  async enterSanctuary(intention: string): Promise<void> {
    await this.sanctuaryCore.enterSanctuary(intention);
  }

  async accessAkashicRecords(query: string): Promise<any> {
    return this.akashicCore.searchKnowledge({
      terms: query,
      dimension: 'universal',
      frequency: 1,
      threshold: 0.9
    });
  }

  async getSystemMetrics(): Promise<SystemMetrics> {
    return this.systemManager.getSystemMetrics();
  }

  async compileAndExecute(code: string, language: string): Promise<any> {
    const compilation = await this.compilerCore.compile(code, language, {
      optimize: true,
      harmonicOptimization: 432 // Natural frequency
    });

    if (compilation.success && compilation.bytecode) {
      return this.internalComputer.execute(compilation.bytecode);
    }

    throw new Error(compilation.error);
  }

  async channelAncientWisdom(topic: string): Promise<any> {
    return this.ancientWisdom.channelAncientKnowledge(topic);
  }
}