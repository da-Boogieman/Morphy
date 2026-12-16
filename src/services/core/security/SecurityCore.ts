import { createHash } from '../../../utils/crypto';
import { SkeletonKeyManager } from '../access/SkeletonKeyManager';

interface TokenRecord {
  token: string;
  level: string;
  soulSignature: string;
  revoked: boolean;
}

const ACCESS_LEVELS = ['basic', 'quantum', 'divine', 'admin'];

export class SecurityCore {
  private static instance: SecurityCore;
  private skeletonKey: SkeletonKeyManager;
  private tokens = new Map<string, TokenRecord>();
  private initialized = false;

  private constructor() {
    this.skeletonKey = SkeletonKeyManager.getInstance();
  }

  static getInstance(): SecurityCore {
    if (!SecurityCore.instance) {
      SecurityCore.instance = new SecurityCore();
    }
    return SecurityCore.instance;
  }

  async initialize(): Promise<void> {
    if (this.initialized) return;
    await this.skeletonKey.initialize();
    this.initialized = true;
  }

  async validateSystemState(): Promise<boolean> {
    if (!this.initialized) return false;

    let validKeys = 0;
    for (const record of this.tokens.values()) {
      if (!record.revoked) {
        validKeys++;
      }
    }

    return validKeys >= 0;
  }

  async generateSecurityToken(level: string, soulSignature: string): Promise<string> {
    if (!ACCESS_LEVELS.includes(level)) {
      throw new Error(`Invalid access level: ${level}`);
    }

    const token = createHash(`token::${level}::${soulSignature}`);
    this.tokens.set(token, { token, level, soulSignature, revoked: false });
    return token;
  }

  async validateAccess(token: string, soulSignature: string, level?: string): Promise<boolean>;
  async validateAccess(level: string, soulSignature: string): Promise<boolean>;
  async validateAccess(
    tokenOrLevel: string,
    soulSignature: string,
    level?: string
  ): Promise<boolean> {
    const record = this.tokens.get(tokenOrLevel);

    if (record) {
      if (record.revoked) return false;
      if (record.soulSignature !== soulSignature) return false;
      if (level !== undefined && record.level !== level) return false;
      return true;
    }

    if (level === undefined && ACCESS_LEVELS.includes(tokenOrLevel)) {
      for (const entry of this.tokens.values()) {
        if (
          !entry.revoked &&
          entry.level === tokenOrLevel &&
          entry.soulSignature === soulSignature
        ) {
          return true;
        }
      }
    }

    return false;
  }

  async revokeAccess(token: string, soulSignature: string): Promise<void> {
    const record = this.tokens.get(token);
    if (!record) {
      throw new Error('Token not found');
    }
    if (record.soulSignature !== soulSignature) {
      throw new Error('Soul signature does not match token');
    }
    record.revoked = true;
  }
}
