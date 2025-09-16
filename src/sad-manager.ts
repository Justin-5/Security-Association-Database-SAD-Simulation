// src/sad-manager.ts
import { SecurityAssociation, IPSecProtocol } from './models';
import { SARepository } from './sa-repository';

export class SADManager {
  private sads: Map<number, SecurityAssociation> = new Map();
  private repository: SARepository;

  // We are making the constructor async to handle the initial data load.
  // This requires a small change in how we create the SADManager instance.
  private constructor(sads: Map<number, SecurityAssociation>) {
    this.repository = new SARepository();
    this.sads = sads;
  }

  /**
   * A static factory method to create an instance of SADManager asynchronously.
   */
  public static async create(): Promise<SADManager> {
    const repository = new SARepository();
    const sads = await repository.load();
    console.log('💾 Database loaded successfully.');
    return new SADManager(sads);
  }

  /**
   * Creates and adds a new Security Association, then persists the change.
   */
  async createSA(params: { spi: number; destinationIP: string; protocol: IPSecProtocol }): Promise<SecurityAssociation> {
    if (this.sads.has(params.spi)) {
      throw new Error(`Error: An SA with SPI ${params.spi} already exists.`);
    }

    const newSA: SecurityAssociation = {
      ...params,
      encryptionAlgorithm: 'AES-256-CBC',
      encryptionKey: `enc-key-${Math.random().toString(36).substring(2)}`,
      authenticationAlgorithm: 'HMAC-SHA256',
      authenticationKey: `auth-key-${Math.random().toString(36).substring(2)}`,
    };

    this.sads.set(newSA.spi, newSA);
    await this.repository.save(this.sads); // ✨ Save after modifying
    console.log(`✅ Success: SA with SPI ${newSA.spi} has been created and saved.`);
    return newSA;
  }

  getSA(spi: number): SecurityAssociation | undefined {
    return this.sads.get(spi);
  }

  /**
   * Deletes a Security Association, then persists the change.
   */
  async deleteSA(spi: number): Promise<boolean> {
    if (!this.sads.has(spi)) {
      console.error(`❌ Error: SA with SPI ${spi} not found.`);
      return false;
    }

    const deleted = this.sads.delete(spi);
    if (deleted) {
      await this.repository.save(this.sads); // ✨ Save after modifying
      console.log(`✅ Success: SA with SPI ${spi} has been deleted and saved.`);
    }
    return deleted;
  }

  listSAs(): SecurityAssociation[] {
    return Array.from(this.sads.values());
  }
}