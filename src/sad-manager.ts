// src/sad-manager.ts
import { SecurityAssociation, IPSecProtocol } from './models';

/**
 * Manages the collection of Security Associations in an in-memory database.
 */
export class SADManager {
  // We use a Map for efficient lookups by SPI (number key).
  private sads: Map<number, SecurityAssociation> = new Map();

  /**
   * Creates and adds a new Security Association.
   * @returns The created SA, or throws an error if the SPI already exists.
   */
  createSA(params: { spi: number; destinationIP: string; protocol: IPSecProtocol }): SecurityAssociation {
    if (this.sads.has(params.spi)) {
      throw new Error(`Error: An SA with SPI ${params.spi} already exists.`);
    }

    const newSA: SecurityAssociation = {
      ...params,
      // In a real application, these would be securely generated.
      encryptionAlgorithm: 'AES-256-CBC',
      encryptionKey: `enc-key-${Math.random().toString(36).substring(2)}`,
      authenticationAlgorithm: 'HMAC-SHA256',
      authenticationKey: `auth-key-${Math.random().toString(36).substring(2)}`,
    };

    this.sads.set(newSA.spi, newSA);
    console.log(`✅ Success: SA with SPI ${newSA.spi} has been created.`);
    return newSA;
  }

  /**
   * Retrieves a Security Association by its SPI.
   * @returns The found SA or undefined if not found.
   */
  getSA(spi: number): SecurityAssociation | undefined {
    return this.sads.get(spi);
  }

  /**
   * Deletes a Security Association by its SPI.
   * @returns True if deletion was successful, false otherwise.
   */
  deleteSA(spi: number): boolean {
    if (!this.sads.has(spi)) {
      console.error(`❌ Error: SA with SPI ${spi} not found.`);
      return false;
    }

    const deleted = this.sads.delete(spi);
    if (deleted) {
      console.log(`✅ Success: SA with SPI ${spi} has been deleted.`);
    }
    return deleted;
  }

  /**
   * Returns an array of all current Security Associations.
   */
  listSAs(): SecurityAssociation[] {
    return Array.from(this.sads.values());
  }
}