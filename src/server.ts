// src/server.ts
import express from 'express';
import path from 'path';
import { SADManager } from './sad-manager';
import { IPSecProtocol } from './models';

// Main async function to set up and start the server
async function startServer() {
    const app = express();
    const port = 3000;

    // Middleware to parse JSON and URL-encoded form data
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));

    // Set EJS as the templating engine
    app.set('view engine', 'ejs');
    app.set('views', path.join(process.cwd(), 'views'));

    // Serve static files from the 'public' directory
    app.use(express.static(path.join(process.cwd(), 'public')));

    // Create the SADManager instance, loading data from sad.json
    const sadManager = await SADManager.create();

    // --- HTML Rendering Route ---
    // Route to render the main dashboard page
    app.get('/', (req, res) => {
        const allSAs = sadManager.listSAs();
        // Render the index.ejs template and pass the list of SAs to it
        res.render('index', { sas: allSAs });
    });

    // --- API Endpoints for Simulation ---
    // GET all SAs (for refreshing the table)
    app.get('/api/sas', (req, res) => {
        res.json(sadManager.listSAs());
    });

    // POST a new SA
    app.post('/api/sas', async (req, res) => {
        try {
            const { spi, destinationIP, protocol } = req.body;
            const spiNum = parseInt(spi, 10);

            if (isNaN(spiNum)) throw new Error('SPI must be a number.');
            if (!destinationIP || typeof destinationIP !== 'string') throw new Error('Destination IP is required.');
            if (protocol !== IPSecProtocol.AH && protocol !== IPSecProtocol.ESP) throw new Error('Protocol must be AH or ESP.');

            await sadManager.createSA({ spi: spiNum, destinationIP, protocol });
            res.status(201).json({ message: 'SA created successfully' });
        } catch (error) {
            res.status(400).json({ message: error instanceof Error ? error.message : 'Unknown error' });
        }
    });

    // DELETE an SA by SPI
    app.delete('/api/sas/:spi', async (req, res) => {
        try {
            const spi = parseInt(req.params.spi, 10);
            const success = await sadManager.deleteSA(spi);

            if (success) {
                res.status(200).json({ message: 'SA deleted successfully' });
            } else {
                res.status(404).json({ message: 'SA not found' });
            }
        } catch (error) {
            res.status(400).json({ message: error instanceof Error ? error.message : 'Unknown error' });
        }
    });

    // Start the server
    app.listen(port, () => {
        console.log(`🚀 Server is running at http://localhost:${port}`);
    });
}

// Run the server setup
startServer().catch(console.error);