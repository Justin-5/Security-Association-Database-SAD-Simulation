// src/sa-repository.ts
import { promises as fs } from 'fs';
import * as path from 'path';
import { SecurityAssociation } from './models';

// The path to our JSON database file.
const dbPath = path.join(process.cwd(), 'sad.json');

export class SARepository {
    /**
     * Reads all SAs from the JSON file.
     * If the file doesn't exist, it returns an empty Map.
     * @returns A Map of SAs loaded from the disk.
     */
    async load(): Promise<Map<number, SecurityAssociation>> {
        try {
            const fileContent = await fs.readFile(dbPath, 'utf-8');
            // JSON can't store a Map directly, so we store it as an array of [key, value] pairs.
            const data: [number, SecurityAssociation][] = JSON.parse(fileContent);
            return new Map(data);
        } catch (error: any) {
            // If the file doesn't exist or is empty, we start with a clean slate.
            if (error.code === 'ENOENT') {
                return new Map();
            }
            throw error; // Rethrow other errors.
        }
    }

    /**
     * Writes the entire collection of SAs to the JSON file.
     * @param sads The Map of SAs to save.
     */
    async save(sads: Map<number, SecurityAssociation>): Promise<void> {
        // Convert the Map to an array of [key, value] pairs for JSON serialization.
        const data = Array.from(sads.entries());
        const jsonString = JSON.stringify(data, null, 2); // The '2' adds nice formatting.
        await fs.writeFile(dbPath, jsonString, 'utf-8');
    }
}