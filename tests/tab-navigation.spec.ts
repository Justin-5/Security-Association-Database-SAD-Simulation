import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:3000';

test.describe('Tab Navigation Functionality', () => {
    test.beforeEach(async ({ page }) => {
        // Navigate to the application before each test
        await page.goto(BASE_URL);
        // Wait for the page to be fully loaded
        await page.waitForLoadState('networkidle');
    });

    test('should display default tab (Introduction) on page load', async ({ page }) => {
        // Verify Introduction tab is active
        const introTab = page.locator('.sidebar-tab[data-tab="introduction"]');
        await expect(introTab).toHaveClass(/active/);

        // Verify Introduction content panel is visible
        const introPanel = page.locator('#introduction-panel');
        await expect(introPanel).toHaveClass(/active/);
        await expect(introPanel).toBeVisible();

        // Verify other panels are hidden
        const projectInfoPanel = page.locator('#project-info-panel');
        const simulationPanel = page.locator('#simulation-panel');
        await expect(projectInfoPanel).not.toHaveClass(/active/);
        await expect(simulationPanel).not.toHaveClass(/active/);
    });

    test('should switch to Project Info tab when clicked', async ({ page }) => {
        // Click on Project Info tab
        const projectInfoTab = page.locator('.sidebar-tab[data-tab="project-info"]');
        await projectInfoTab.click();

        // Wait for transition
        await page.waitForTimeout(500);

        // Verify Project Info tab is now active
        await expect(projectInfoTab).toHaveClass(/active/);

        // Verify Project Info content panel is visible
        const projectInfoPanel = page.locator('#project-info-panel');
        await expect(projectInfoPanel).toHaveClass(/active/);
        await expect(projectInfoPanel).toBeVisible();

        // Verify other panels are hidden
        const introPanel = page.locator('#introduction-panel');
        const simulationPanel = page.locator('#simulation-panel');
        await expect(introPanel).not.toHaveClass(/active/);
        await expect(simulationPanel).not.toHaveClass(/active/);

        // Verify Introduction tab is no longer active
        const introTab = page.locator('.sidebar-tab[data-tab="introduction"]');
        await expect(introTab).not.toHaveClass(/active/);
    });

    test('should switch to SAD Simulation tab when clicked', async ({ page }) => {
        // Click on SAD Simulation tab
        const simulationTab = page.locator('.sidebar-tab[data-tab="simulation"]');
        await simulationTab.click();

        // Wait for transition
        await page.waitForTimeout(500);

        // Verify SAD Simulation tab is now active
        await expect(simulationTab).toHaveClass(/active/);

        // Verify SAD Simulation content panel is visible
        const simulationPanel = page.locator('#simulation-panel');
        await expect(simulationPanel).toHaveClass(/active/);
        await expect(simulationPanel).toBeVisible();

        // Verify other panels are hidden
        const introPanel = page.locator('#introduction-panel');
        const projectInfoPanel = page.locator('#project-info-panel');
        await expect(introPanel).not.toHaveClass(/active/);
        await expect(projectInfoPanel).not.toHaveClass(/active/);
    });

    test('should update active tab styling correctly', async ({ page }) => {
        // Initially, Introduction tab should be active
        const introTab = page.locator('.sidebar-tab[data-tab="introduction"]');
        const projectInfoTab = page.locator('.sidebar-tab[data-tab="project-info"]');
        const simulationTab = page.locator('.sidebar-tab[data-tab="simulation"]');

        await expect(introTab).toHaveClass(/active/);
        await expect(projectInfoTab).not.toHaveClass(/active/);
        await expect(simulationTab).not.toHaveClass(/active/);

        // Click Project Info tab
        await projectInfoTab.click();
        await page.waitForTimeout(300);

        // Verify only Project Info tab is active
        await expect(introTab).not.toHaveClass(/active/);
        await expect(projectInfoTab).toHaveClass(/active/);
        await expect(simulationTab).not.toHaveClass(/active/);

        // Click Simulation tab
        await simulationTab.click();
        await page.waitForTimeout(300);

        // Verify only Simulation tab is active
        await expect(introTab).not.toHaveClass(/active/);
        await expect(projectInfoTab).not.toHaveClass(/active/);
        await expect(simulationTab).toHaveClass(/active/);
    });

    test('should ensure only one content panel is visible at a time', async ({ page }) => {
        const introPanel = page.locator('#introduction-panel');
        const projectInfoPanel = page.locator('#project-info-panel');
        const simulationPanel = page.locator('#simulation-panel');

        // Initially, only Introduction panel should be visible
        await expect(introPanel).toHaveClass(/active/);
        await expect(projectInfoPanel).not.toHaveClass(/active/);
        await expect(simulationPanel).not.toHaveClass(/active/);

        // Switch to Project Info
        await page.locator('.sidebar-tab[data-tab="project-info"]').click();
        await page.waitForTimeout(300);

        // Only Project Info panel should be visible
        await expect(introPanel).not.toHaveClass(/active/);
        await expect(projectInfoPanel).toHaveClass(/active/);
        await expect(simulationPanel).not.toHaveClass(/active/);

        // Switch to Simulation
        await page.locator('.sidebar-tab[data-tab="simulation"]').click();
        await page.waitForTimeout(300);

        // Only Simulation panel should be visible
        await expect(introPanel).not.toHaveClass(/active/);
        await expect(projectInfoPanel).not.toHaveClass(/active/);
        await expect(simulationPanel).toHaveClass(/active/);

        // Switch back to Introduction
        await page.locator('.sidebar-tab[data-tab="introduction"]').click();
        await page.waitForTimeout(300);

        // Only Introduction panel should be visible
        await expect(introPanel).toHaveClass(/active/);
        await expect(projectInfoPanel).not.toHaveClass(/active/);
        await expect(simulationPanel).not.toHaveClass(/active/);
    });

    test('should maintain current state when clicking active tab', async ({ page }) => {
        // Introduction tab is active by default
        const introTab = page.locator('.sidebar-tab[data-tab="introduction"]');
        const introPanel = page.locator('#introduction-panel');

        // Verify initial state
        await expect(introTab).toHaveClass(/active/);
        await expect(introPanel).toHaveClass(/active/);

        // Click the already active Introduction tab
        await introTab.click();
        await page.waitForTimeout(300);

        // Verify state remains the same
        await expect(introTab).toHaveClass(/active/);
        await expect(introPanel).toHaveClass(/active/);

        // Switch to Project Info
        const projectInfoTab = page.locator('.sidebar-tab[data-tab="project-info"]');
        await projectInfoTab.click();
        await page.waitForTimeout(300);

        // Click the already active Project Info tab
        await projectInfoTab.click();
        await page.waitForTimeout(300);

        // Verify state remains the same
        await expect(projectInfoTab).toHaveClass(/active/);
        const projectInfoPanel = page.locator('#project-info-panel');
        await expect(projectInfoPanel).toHaveClass(/active/);
    });

    test('should have smooth transitions between tabs', async ({ page }) => {
        const introTab = page.locator('.sidebar-tab[data-tab="introduction"]');
        const projectInfoTab = page.locator('.sidebar-tab[data-tab="project-info"]');

        // Get initial state
        await expect(introTab).toHaveClass(/active/);

        // Click Project Info tab and measure transition
        const startTime = Date.now();
        await projectInfoTab.click();

        // Wait for the transition to complete
        await page.waitForTimeout(500);
        const endTime = Date.now();

        // Verify transition happened (should be quick, under 2 seconds for smooth UX)
        const transitionTime = endTime - startTime;
        expect(transitionTime).toBeLessThan(2000);

        // Verify the tab switched successfully
        await expect(projectInfoTab).toHaveClass(/active/);
        await expect(introTab).not.toHaveClass(/active/);
    });

    test('should switch tabs multiple times without errors', async ({ page }) => {
        const introTab = page.locator('.sidebar-tab[data-tab="introduction"]');
        const projectInfoTab = page.locator('.sidebar-tab[data-tab="project-info"]');
        const simulationTab = page.locator('.sidebar-tab[data-tab="simulation"]');

        // Perform multiple tab switches
        for (let i = 0; i < 3; i++) {
            await projectInfoTab.click();
            await page.waitForTimeout(200);
            await expect(projectInfoTab).toHaveClass(/active/);

            await simulationTab.click();
            await page.waitForTimeout(200);
            await expect(simulationTab).toHaveClass(/active/);

            await introTab.click();
            await page.waitForTimeout(200);
            await expect(introTab).toHaveClass(/active/);
        }

        // Verify no console errors occurred
        const errors: string[] = [];
        page.on('console', msg => {
            if (msg.type() === 'error') {
                errors.push(msg.text());
            }
        });

        // One more switch to check for errors
        await projectInfoTab.click();
        await page.waitForTimeout(300);

        // Should have no errors
        expect(errors.length).toBe(0);
    });

    test('should display correct content in each tab', async ({ page }) => {
        // Check Introduction content
        const introPanel = page.locator('#introduction-panel');
        await expect(introPanel).toContainText('What is a SAD?');
        await expect(introPanel).toContainText('Security Association Database');

        // Switch to Project Info and check content
        await page.locator('.sidebar-tab[data-tab="project-info"]').click();
        await page.waitForTimeout(300);
        const projectInfoPanel = page.locator('#project-info-panel');
        await expect(projectInfoPanel).toContainText('Project Description');

        // Switch to Simulation and check content
        await page.locator('.sidebar-tab[data-tab="simulation"]').click();
        await page.waitForTimeout(300);
        const simulationPanel = page.locator('#simulation-panel');
        await expect(simulationPanel).toContainText('Add Security Association');
    });

    test('should have proper tab icons displayed', async ({ page }) => {
        // Check Introduction tab icon
        const introTab = page.locator('.sidebar-tab[data-tab="introduction"]');
        const introIcon = introTab.locator('i.fa-book');
        await expect(introIcon).toBeVisible();

        // Check Project Info tab icon
        const projectInfoTab = page.locator('.sidebar-tab[data-tab="project-info"]');
        const projectInfoIcon = projectInfoTab.locator('i.fa-info-circle');
        await expect(projectInfoIcon).toBeVisible();

        // Check Simulation tab icon
        const simulationTab = page.locator('.sidebar-tab[data-tab="simulation"]');
        const simulationIcon = simulationTab.locator('i.fa-desktop');
        await expect(simulationIcon).toBeVisible();
    });
});
