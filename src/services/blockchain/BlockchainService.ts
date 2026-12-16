import { Block, BlockchainConfig } from '../../types/blockchain';
import { createHash } from '../../utils/crypto';

export class BlockchainService {
  private chain: Block[] = [];
  private config: BlockchainConfig;
  private mempool: Map<string, any> = new Map();

  constructor(config: BlockchainConfig) {
    this.config = config;
    this.initializeGenesisBlock();
  }

  private async initializeGenesisBlock(): Promise<void> {
    const genesisBlock: Block = {
      id: crypto.randomUUID(),
      timestamp: Date.now(),
      previousHash: '0',
      hash: '',
      data: {
        quantumStates: [],
        measurements: [],
        entanglementMap: {}
      },
      nonce: 0,
      difficulty: this.config.difficulty
    };

    genesisBlock.hash = await this.calculateBlockHash(genesisBlock);
    this.chain.push(genesisBlock);
  }

  async addTransaction(transaction: any): Promise<void> {
    this.mempool.set(transaction.id, transaction);
    
    if (this.mempool.size >= 10) {
      await this.createNewBlock();
    }
  }

  private async calculateBlockHash(block: Block): Promise<string> {
    const data = JSON.stringify({
      id: block.id,
      timestamp: block.timestamp,
      previousHash: block.previousHash,
      data: block.data,
      nonce: block.nonce
    });

    return createHash(data);
  }

  private async createNewBlock(): Promise<void> {
    const previousBlock = this.chain[this.chain.length - 1];
    const transactions = Array.from(this.mempool.values());

    const newBlock: Block = {
      id: crypto.randomUUID(),
      timestamp: Date.now(),
      previousHash: previousBlock.hash,
      hash: '',
      data: {
        quantumStates: transactions.map((t: any) => t.quantumState ?? ''),
        measurements: transactions.map((t: any) => t.value ?? 0),
        entanglementMap: {}
      },
      nonce: 0,
      difficulty: previousBlock.difficulty
    };

    newBlock.hash = await this.calculateBlockHash(newBlock);
    this.chain.push(newBlock);
    this.mempool.clear();
  }
}