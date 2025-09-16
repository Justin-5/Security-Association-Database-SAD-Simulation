// src/index.ts
import { Command } from 'commander';
import { SADManager } from './sad-manager';
import { IPSecProtocol } from './models';

// Use an async main function to allow for 'await'
async function main() {
    const program = new Command();

    // Await the creation of the SADManager instance
    const sadManager = await SADManager.create();

    program
        .name('sad-sim')
        .description('A CLI to simulate a Security Association Database (SAD)')
        .version('1.0.0');

    // Define the 'add' command
    program
        .command('add')
        .description('Add a new Security Association')
        .requiredOption('--spi <number>', 'Security Parameters Index')
        .requiredOption('--dest <ip>', 'Destination IP address')
        .requiredOption('--proto <protocol>', 'Protocol (ESP or AH)')
        .action(async (options) => { // Make the action async
            try {
                const spi = parseInt(options.spi, 10);
                const protocol = options.proto.toUpperCase();

                if (isNaN(spi)) {
                    throw new Error('SPI must be a valid number.');
                }

                if (protocol !== IPSecProtocol.ESP && protocol !== IPSecProtocol.AH) {
                    throw new Error('Protocol must be either ESP or AH.');
                }

                // Await the async operation
                await sadManager.createSA({
                    spi: spi,
                    destinationIP: options.dest,
                    protocol: protocol,
                });
            } catch (error) {
                console.error(error instanceof Error ? error.message : String(error));
            }
        });

    // Define the 'list' command
    program
        .command('list')
        .description('List all active Security Associations')
        .action(() => {
            const allSAs = sadManager.listSAs();
            if (allSAs.length === 0) {
                console.log('No active Security Associations found.');
            } else {
                console.table(allSAs);
            }
        });

    // Define the 'get' command
    program
        .command('get')
        .description('Get a specific SA by its SPI')
        .argument('<spi>', 'SPI of the SA to retrieve')
        .action((spiStr) => {
            const spi = parseInt(spiStr, 10);
            const sa = sadManager.getSA(spi);

            if (sa) {
                console.log('✅ SA Found:');
                console.log(sa);
            } else {
                console.error(`❌ Error: SA with SPI ${spi} not found.`);
            }
        });

    // Define the 'remove' command
    program
        .command('remove')
        .description('Remove an SA by its SPI')
        .argument('<spi>', 'SPI of the SA to remove')
        .action(async (spiStr) => { // Make the action async
            const spi = parseInt(spiStr, 10);
            // Await the async operation
            await sadManager.deleteSA(spi);
        });

    program.parse(process.argv);
}

// Run the main async function
main().catch(console.error);