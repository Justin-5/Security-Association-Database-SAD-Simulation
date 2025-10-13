import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:3000';

test.describe('SAD Simulation Functionality Preservation', () => {
    test.beforeEach(async ({ page }) => {
        // Navigate to the application
        await page.goto(BASE_URL);
        await page.waitForLoadState('networkidle');

        // Switch to SAD Simulation tab
        const simulationTab = page.locator('.sidebar-tab[data-tab="simulation"]');
        await simulationTab.click();
        await page.waitForTimeout(500);

        // Verify we're on the simulation tab
        const simulationPanel = page.locator('#simulation-panel');
        await expect(simulationPanel).toHaveClass(/active/);
    });

    test('should display "Add Security Association" form correctly', async ({ page }) => {
        // The add section should be shown by default when switching to simulation tab
        // Verify the add SA section is visible
        const addSection = page.locator('#add-section');
        await expect(addSection).toHaveClass(/active/);

        // Verify all form fields are present (only 3 fields: spi, destinationIP, protocol)
        await expect(page.locator('#spi')).toBeVisible();
        await expect(page.locator('#destinationIP')).toBeVisible();
        await expect(page.locator('#protocol')).toBeVisible();

        // Verify submit button is present
        const submitButton = page.locator('button[type="submit"]:has-text("Create Security Association")');
        await expect(submitButton).toBeVisible();
    });

    test('should submit "Add Security Association" form successfully', async ({ page }) => {
        // The add section should be shown by default
        await page.waitForTimeout(500);

        // Fill in the form with test data (only 3 fields)
        const uniqueSPI = '12345';
        await page.fill('#spi', uniqueSPI);
        await page.fill('#destinationIP', '192.168.1.100');
        await page.selectOption('#protocol', 'ESP');

        // Submit the form
        const submitButton = page.locator('button[type="submit"]:has-text("Create Security Association")');
        await submitButton.click();

        // Wait for the response
        await page.waitForTimeout(1500);

        // Verify form is still visible
        const addSection = page.locator('#add-section');
        await expect(addSection).toBeVisible();

        // Verify the SA was created by checking if it appears in the list
        const listButton = page.locator('button[onclick="showSection(\'list\')"]');
        await listButton.click();
        await page.waitForTimeout(1000);

        const tableBody = page.locator('#sa-table-body');
        const ourRow = tableBody.locator(`tr:has-text("${uniqueSPI}")`);
        await expect(ourRow).toBeVisible();
    });

    test('should display "List All SAs" table correctly', async ({ page }) => {
        // Click the "List All SAs" button
        const listButton = page.locator('button[onclick="showSection(\'list\')"]');
        await listButton.click();
        await page.waitForTimeout(500);

        // Verify the list SA section is visible
        const listSection = page.locator('#list-section');
        await expect(listSection).toHaveClass(/active/);

        // Verify the table is present
        const table = page.locator('#sa-table-body').locator('..');
        await expect(table).toBeVisible();

        // Verify table headers are present
        await expect(page.locator('th:has-text("SPI")')).toBeVisible();
        await expect(page.locator('th:has-text("Destination IP")')).toBeVisible();
        await expect(page.locator('th:has-text("Protocol")')).toBeVisible();
        await expect(page.locator('th:has-text("Encryption")')).toBeVisible();
        await expect(page.locator('th:has-text("Auth Algorithm")')).toBeVisible();
        await expect(page.locator('th:has-text("Actions")')).toBeVisible();
    });

    test('should refresh "List All SAs" table properly', async ({ page }) => {
        // First, add a new SA
        await page.waitForTimeout(500);

        await page.fill('#spi', '99999');
        await page.fill('#destinationIP', '10.0.0.1');
        await page.selectOption('#protocol', 'ESP');

        const submitButton = page.locator('button[type="submit"]:has-text("Create Security Association")');
        await submitButton.click();
        await page.waitForTimeout(1500);

        // Now list all SAs
        const listButton = page.locator('button[onclick="showSection(\'list\')"]');
        await listButton.click();
        await page.waitForTimeout(1000);

        // Verify the table body has content
        const tableBody = page.locator('#sa-table-body');
        const rows = tableBody.locator('tr');
        const rowCount = await rows.count();

        // Should have at least one row (the one we just added)
        expect(rowCount).toBeGreaterThan(0);

        // Click refresh/list again to verify it updates
        await listButton.click();
        await page.waitForTimeout(1000);

        // Table should still be visible and populated
        await expect(tableBody).toBeVisible();
    });

    test('should display "Search SAs" functionality with filters', async ({ page }) => {
        // Click the "Search SAs" button
        const searchButton = page.locator('button[onclick="showSection(\'search\')"]');
        await searchButton.click();
        await page.waitForTimeout(500);

        // Verify the search SA section is visible
        const searchSection = page.locator('#search-section');
        await expect(searchSection).toHaveClass(/active/);

        // Verify search input field is present
        const searchInput = page.locator('#search-input');
        await expect(searchInput).toBeVisible();

        // Verify results container is present
        const resultsContainer = page.locator('#search-results');
        await expect(resultsContainer).toBeVisible();
    });

    test('should perform search with SPI filter', async ({ page }) => {
        // First, add a test SA
        await page.waitForTimeout(500);

        await page.fill('#spi', '77777');
        await page.fill('#destinationIP', '172.16.0.1');
        await page.selectOption('#protocol', 'AH');

        const submitButton = page.locator('button[type="submit"]:has-text("Create Security Association")');
        await submitButton.click();
        await page.waitForTimeout(1500);

        // Now search for it
        const searchButton = page.locator('button[onclick="showSection(\'search\')"]');
        await searchButton.click();
        await page.waitForTimeout(500);

        // Enter search criteria
        await page.fill('#search-input', '77777');
        await page.waitForTimeout(1500); // Wait for real-time search to trigger

        // Verify results are displayed
        const resultsContainer = page.locator('#search-results');
        await expect(resultsContainer).toBeVisible();

        // Check if the search found the SA
        const resultsText = await resultsContainer.textContent();
        expect(resultsText).toContain('77777');
    });

    test('should display "View Code Functions" correctly', async ({ page }) => {
        // Click the "View Code Functions" button
        const codeButton = page.locator('button[onclick="showSection(\'functions\')"]');
        await codeButton.click();
        await page.waitForTimeout(500);

        // Verify the functions section is visible
        const functionsSection = page.locator('#functions-section');
        await expect(functionsSection).toHaveClass(/active/);

        // Verify code examples are present within the functions section
        const codeSnippets = functionsSection.locator('.code-snippet');
        const snippetCount = await codeSnippets.count();

        // Should have multiple code examples
        expect(snippetCount).toBeGreaterThan(0);

        // Verify at least one code snippet contains actual code
        // Check the text content without requiring visibility since they might be in a scrollable container
        const firstSnippet = codeSnippets.first();
        const snippetText = await firstSnippet.textContent();
        expect(snippetText).toBeTruthy();
        expect(snippetText!.length).toBeGreaterThan(10);
    });

    test('should display remove SA confirmation modal', async ({ page }) => {
        // First, add a test SA to remove
        await page.waitForTimeout(500);

        await page.fill('#spi', '55555');
        await page.fill('#destinationIP', '192.168.100.1');
        await page.selectOption('#protocol', 'ESP');

        const submitButton = page.locator('button[type="submit"]:has-text("Create Security Association")');
        await submitButton.click();
        await page.waitForTimeout(1500);

        // List all SAs
        const listButton = page.locator('button[onclick="showSection(\'list\')"]');
        await listButton.click();
        await page.waitForTimeout(1000);

        // Find and click the remove button for the SA we just added
        const removeButton = page.locator('button.btn-danger').first();
        await removeButton.click();
        await page.waitForTimeout(500);

        // Verify the confirmation modal appears
        const modal = page.locator('.modal.show');
        await expect(modal).toBeVisible();

        // Verify modal content
        await expect(modal).toContainText('Confirm Security Association Removal');

        // Verify modal has cancel and confirm buttons
        const cancelButton = modal.locator('button:has-text("Cancel")');
        const confirmButton = modal.locator('button:has-text("Remove Security Association")');

        await expect(cancelButton).toBeVisible();
        await expect(confirmButton).toBeVisible();
    });

    test('should cancel remove SA operation', async ({ page }) => {
        // Add a test SA with a unique SPI
        await page.waitForTimeout(500);

        const uniqueSPI = '44444';
        await page.fill('#spi', uniqueSPI);
        await page.fill('#destinationIP', '10.10.10.1');
        await page.selectOption('#protocol', 'ESP');

        const submitButton = page.locator('button[type="submit"]:has-text("Create Security Association")');
        await submitButton.click();
        await page.waitForTimeout(1500);

        // List all SAs
        const listButton = page.locator('button[onclick="showSection(\'list\')"]');
        await listButton.click();
        await page.waitForTimeout(1000);

        // Find the specific row with our SPI
        const tableBody = page.locator('#sa-table-body');
        const ourRow = tableBody.locator(`tr:has-text("${uniqueSPI}")`);
        await expect(ourRow).toBeVisible();

        // Click remove button for our specific SA
        const removeButton = ourRow.locator('button.btn-danger');
        await removeButton.click();
        await page.waitForTimeout(500);

        // Click cancel in the modal
        const modal = page.locator('.modal.show');
        const cancelButton = modal.locator('button:has-text("Cancel")');
        await cancelButton.click();
        await page.waitForTimeout(500);

        // Modal should be closed
        await expect(modal).not.toBeVisible();

        // Refresh the list
        await listButton.click();
        await page.waitForTimeout(1000);

        // Our SA should still be in the table (not deleted)
        await expect(ourRow).toBeVisible();
    });

    test('should verify all API calls work properly from simulation tab', async ({ page }) => {
        // Test Add SA API call
        await page.waitForTimeout(500);

        // Listen for API responses
        let addApiCalled = false;
        page.on('response', response => {
            if (response.url().includes('/api/sas') && response.request().method() === 'POST') {
                addApiCalled = true;
            }
        });

        await page.fill('#spi', '88888');
        await page.fill('#destinationIP', '192.168.50.1');
        await page.selectOption('#protocol', 'ESP');

        const submitButton = page.locator('button[type="submit"]:has-text("Create Security Association")');
        await submitButton.click();
        await page.waitForTimeout(1500);

        // Verify API was called
        expect(addApiCalled).toBe(true);

        // Test List SA API call
        let listApiCalled = false;
        page.on('response', response => {
            if (response.url().includes('/api/sas') && response.request().method() === 'GET') {
                listApiCalled = true;
            }
        });

        const listButton = page.locator('button[onclick="showSection(\'list\')"]');
        await listButton.click();
        await page.waitForTimeout(1500);

        // Verify API was called
        expect(listApiCalled).toBe(true);
    });

    test('should maintain form state when switching between operations', async ({ page }) => {
        // Fill in the add form
        await page.waitForTimeout(500);

        await page.fill('#spi', '11111');
        await page.fill('#destinationIP', '192.168.1.1');

        // Switch to list view
        const listButton = page.locator('button[onclick="showSection(\'list\')"]');
        await listButton.click();
        await page.waitForTimeout(500);

        // Switch back to add view
        const addButton = page.locator('button[onclick="showSection(\'add\')"]');
        await addButton.click();
        await page.waitForTimeout(500);

        // Verify form fields retained their values
        const spiValue = await page.locator('#spi').inputValue();
        const destIpValue = await page.locator('#destinationIP').inputValue();

        expect(spiValue).toBe('11111');
        expect(destIpValue).toBe('192.168.1.1');
    });

    test('should handle multiple operations in sequence', async ({ page }) => {
        // 1. Add an SA
        await page.waitForTimeout(500);

        await page.fill('#spi', '33333');
        await page.fill('#destinationIP', '10.20.30.40');
        await page.selectOption('#protocol', 'ESP');

        const submitButton = page.locator('button[type="submit"]:has-text("Create Security Association")');
        await submitButton.click();
        await page.waitForTimeout(1500);

        // 2. List all SAs
        const listButton = page.locator('button[onclick="showSection(\'list\')"]');
        await listButton.click();
        await page.waitForTimeout(1000);

        const tableBody = page.locator('#sa-table-body');
        await expect(tableBody).toBeVisible();

        // 3. Search for the SA
        const searchButton = page.locator('button[onclick="showSection(\'search\')"]');
        await searchButton.click();
        await page.waitForTimeout(500);

        await page.fill('#search-input', '33333');
        await page.waitForTimeout(1500);

        // 4. View code functions
        const codeButton = page.locator('button[onclick="showSection(\'functions\')"]');
        await codeButton.click();
        await page.waitForTimeout(500);

        const functionsSection = page.locator('#functions-section');
        await expect(functionsSection).toHaveClass(/active/);

        // All operations completed successfully
        expect(true).toBe(true);
    });
});
