// src/models.ts

/**
 * Defines the security protocols supported by the simulation.
 */
export enum IPSecProtocol {
  ESP = 'ESP',
  AH = 'AH',
}

/**
 * Represents a single Security Association (SA).
 * This is the core data object in our simulation.
 */
export interface SecurityAssociation {
  spi: number; // Security Parameters Index (unique identifier)
  destinationIP: string;
  protocol: IPSecProtocol;
  encryptionAlgorithm: string;
  encryptionKey: string;
  authenticationAlgorithm: string;
  authenticationKey: string;
}