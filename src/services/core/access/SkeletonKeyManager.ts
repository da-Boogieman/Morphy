import { createHash } from '../../../utils/crypto';

interface KeyRecord {
  key: string;
  soulSignature: string;
  universal: boolean;
}

export class SkeletonKeyManager {
  private static instance: SkeletonKeyManager;
  private keys = new Map<string, KeyRecord>();
  private initialized = false;

  private constructor() {}

  static getInstance(): SkeletonKeyManager {
    if (!SkeletonKeyManager.instance) {
      SkeletonKeyManager.instance = new SkeletonKeyManager();
    }
    return SkeletonKeyManager.instance;
  }

  async initialize(): Promise<void> {
    if (this.initialized) return;
    this.initialized = true;
  }

  async generateMasterKey(soulSignature: string): Promise<string> {
    const key = createHash(`master::${soulSignature}`);
    this.keys.set(key, { key, soulSignature, universal: false });
    return key;
  }

  async grantUniversalAccess(masterKey: string, soulSignature: string): Promise<void> {
    const record = this.keys.get(masterKey);
    if (!record) {
      throw new Error('Master key not found');
    }
    if (record.soulSignature !== soulSignature) {
      throw new Error('Soul signature does not match master key');
    }
    record.universal = true;
  }

  async validateAccess(key: string, soulSignature: string): Promise<boolean> {
    const record = this.keys.get(key);
    if (!record) return false;
    return record.soulSignature === soulSignature;
  }

  hasUniversalAccess(key: string): boolean {
    return this.keys.get(key)?.universal ?? false;
  }
}
