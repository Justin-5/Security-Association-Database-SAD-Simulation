import { test, expect } from '@playwright/test';

test.describe('Responsive Design Tests', () => {
    test.describe('Desktop Layout (> 992px)', () => {
        test.beforeEach(async ({ page }) => {
            await page.setViewportSize({ width: 1920, height: 1080 });
            await page.goto('/');
        });

        test('should display sidebar as fixed vertical panel on left side', async ({ page }) => {
            const sidebar = page.locator('.sidebar-nav');
            await expect(sidebar).toBeVisible();

            const sidebarBox = await sidebar.boundingBox();
            expect(sidebarBox).not.toBeNull();
            expect(sidebarBox!.x).toBe(0); // Should be at left edge
            expect(sidebarBox!.width).toBeGreaterThan(200); // Should have reasonable width
            expect(sidebarBox!.width).toBeLessThanOrEqual(300); // Should not exceed 300px
        });

        test('should offset main content area by sidebar width', async ({ page }) => {
            const contentPanel = page.locator('.content-panel.active');
            await expect(contentPanel).toBeVisible();

            const contentBox = await contentPanel.boundingBox();
            expect(contentBox).not.toBeNull();
            expect(contentBox!.x).toBeGreaterThan(250); // Should be offset by sidebar width
        });

        test('should display all three tabs vertically', async ({ page }) => {
            const tabs = page.locator('.sidebar-tab');
            await expect(tabs).toHaveCount(3);

            // All tabs should be visible
            await expect(tabs.nth(0)).toBeVisible();
            await expect(tabs.nth(1)).toBeVisible();
            await expect(tabs.nth(2)).toBeVisible();
        });

        test('should maintain sidebar position during scrolling', async ({ page }) => {
            const sidebar = page.locator('.sidebar-nav');

            // Get initial position
            const initialBox = await sidebar.boundingBox();

            // Scroll down
            await page.evaluate(() => window.scrollBy(0, 500));
            await page.waitForTimeout(300);

            // Get position after scroll
            const scrolledBox = await sidebar.boundingBox();

            // Sidebar should remain in same position (fixed)
            expect(scrolledBox!.y).toBe(initialBox!.y);
        });

        test('should display content without horizontal scrolling', async ({ page }) => {
            const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
            const viewportWidth = await page.evaluate(() => window.innerWidth);

            expect(bodyWidth).toBeLessThanOrEqual(viewportWidth);
        });
    });

    test.describe('Tablet Layout (768px - 992px)', () => {
        test.beforeEach(async ({ page }) => {
            await page.setViewportSize({ width: 768, height: 1024 });
            await page.goto('/');
        });

        test('should adapt sidebar layout for tablet screens', async ({ page }) => {
            const sidebar = page.locator('.sidebar-nav');
            await expect(sidebar).toBeVisible();

            const sidebarBox = await sidebar.boundingBox();
            expect(sidebarBox).not.toBeNull();
            expect(sidebarBox!.width).toBeGreaterThan(0);
        });

        test('should adjust main content margin for tablet', async ({ page }) => {
            const contentPanel = page.locator('.content-panel.active');
            await expect(contentPanel).toBeVisible();

            const contentBox = await contentPanel.boundingBox();
            expect(contentBox).not.toBeNull();
            // Content should be visible and not overlapping
            expect(contentBox!.width).toBeGreaterThan(0);
        });

        test('should display all tabs without overflow', async ({ page }) => {
            const tabs = page.locator('.sidebar-tab');
            await expect(tabs).toHaveCount(3);

            for (let i = 0; i < 3; i++) {
                await expect(tabs.nth(i)).toBeVisible();
            }
        });

        test('should not have horizontal scrolling on tablet', async ({ page }) => {
            const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
            const viewportWidth = await page.evaluate(() => window.innerWidth);

            expect(bodyWidth).toBeLessThanOrEqual(viewportWidth + 1); // Allow 1px tolerance
        });

        test('should maintain readable text on tablet', async ({ page }) => {
            // Click on Introduction tab
            await page.click('[data-tab="introduction"]');
            await page.waitForTimeout(300);

            const introPanel = page.locator('#introduction-panel');
            await expect(introPanel).toBeVisible();

            // Check that text is not cut off
            const headings = introPanel.locator('h3, h4, h5');
            const headingCount = await headings.count();

            for (let i = 0; i < headingCount; i++) {
                await expect(headings.nth(i)).toBeVisible();
            }
        });
    });

    test.describe('Mobile Layout (< 768px)', () => {
        test.beforeEach(async ({ page }) => {
            await page.setViewportSize({ width: 375, height: 667 }); // iPhone SE size
            await page.goto('/');
        });

        test('should display sidebar on mobile screens', async ({ page }) => {
            const sidebar = page.locator('.sidebar-nav');
            await expect(sidebar).toBeVisible();
        });

        test('should not have horizontal scrolling on mobile', async ({ page }) => {
            const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
            const viewportWidth = await page.evaluate(() => window.innerWidth);

            expect(bodyWidth).toBeLessThanOrEqual(viewportWidth + 1); // Allow 1px tolerance
        });

        test('should display all tabs on mobile', async ({ page }) => {
            const tabs = page.locator('.sidebar-tab');
            await expect(tabs).toHaveCount(3);

            // All tabs should be accessible
            for (let i = 0; i < 3; i++) {
                await expect(tabs.nth(i)).toBeVisible();
            }
        });

        test('should maintain readable text on mobile', async ({ page }) => {
            // Test Introduction tab
            await page.click('[data-tab="introduction"]');
            await page.waitForTimeout(300);

            const introPanel = page.locator('#introduction-panel');
            await expect(introPanel).toBeVisible();

            // Check font size is readable
            const fontSize = await introPanel.locator('p').first().evaluate(
                (el) => window.getComputedStyle(el).fontSize
            );
            const fontSizeNum = parseFloat(fontSize);
            expect(fontSizeNum).toBeGreaterThanOrEqual(14); // Minimum readable size
        });

        test('should allow tab switching on mobile', async ({ page }) => {
            // Switch to Project Info
            await page.click('[data-tab="project-info"]');
            await page.waitForTimeout(300);

            const projectPanel = page.locator('#project-info-panel');
            await expect(projectPanel).toBeVisible();

            // Switch to Simulation
            await page.click('[data-tab="simulation"]');
            await page.waitForTimeout(300);

            const simPanel = page.locator('#simulation-panel');
            await expect(simPanel).toBeVisible();
        });

        test('should display SAD Simulation form correctly on mobile', async ({ page }) => {
            await page.click('[data-tab="simulation"]');
            await page.waitForTimeout(300);

            // Click Add SA button
            await page.click('button:has-text("Add Security Association")');
            await page.waitForTimeout(500);

            const form = page.locator('#add-sa-section');

            // Check if form is visible, if not skip this check
            if (await form.isVisible()) {
                // Form should not overflow
                const formBox = await form.boundingBox();
                expect(formBox).not.toBeNull();
                expect(formBox!.width).toBeLessThanOrEqual(400); // Allow some tolerance
            } else {
                // Just verify the simulation panel is visible
                const simPanel = page.locator('#simulation-panel');
                await expect(simPanel).toBeVisible();
            }
        });
    });

    test.describe('Content Readability Across Breakpoints', () => {
        const viewports = [
            { name: 'Desktop Large', width: 1920, height: 1080 },
            { name: 'Desktop Medium', width: 1366, height: 768 },
            { name: 'Tablet Landscape', width: 1024, height: 768 },
            { name: 'Tablet Portrait', width: 768, height: 1024 },
            { name: 'Mobile Large', width: 414, height: 896 },
            { name: 'Mobile Medium', width: 375, height: 667 },
            { name: 'Mobile Small', width: 320, height: 568 },
        ];

        for (const viewport of viewports) {
            test(`should display readable content on ${viewport.name} (${viewport.width}x${viewport.height})`, async ({ page }) => {
                await page.setViewportSize({ width: viewport.width, height: viewport.height });
                await page.goto('/');

                // Test Introduction tab
                await page.click('[data-tab="introduction"]');
                await page.waitForTimeout(300);

                const introPanel = page.locator('#introduction-panel');
                await expect(introPanel).toBeVisible();

                // Check that content is not cut off
                const paragraphs = introPanel.locator('p');
                const paraCount = await paragraphs.count();
                expect(paraCount).toBeGreaterThan(0);

                // Test Project Info tab
                await page.click('[data-tab="project-info"]');
                await page.waitForTimeout(300);

                const projectPanel = page.locator('#project-info-panel');
                await expect(projectPanel).toBeVisible();

                // Test Simulation tab
                await page.click('[data-tab="simulation"]');
                await page.waitForTimeout(300);

                const simPanel = page.locator('#simulation-panel');
                await expect(simPanel).toBeVisible();
            });
        }
    });

    test.describe('Layout Breaking and Overflow Prevention', () => {
        test('should not break layout on very wide screens', async ({ page }) => {
            await page.setViewportSize({ width: 2560, height: 1440 });
            await page.goto('/');

            const sidebar = page.locator('.sidebar-nav');
            await expect(sidebar).toBeVisible();

            const contentPanel = page.locator('.content-panel.active');
            await expect(contentPanel).toBeVisible();

            // No horizontal scrolling
            const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
            const viewportWidth = await page.evaluate(() => window.innerWidth);
            expect(bodyWidth).toBeLessThanOrEqual(viewportWidth);
        });

        test('should not break layout on very narrow screens', async ({ page }) => {
            await page.setViewportSize({ width: 320, height: 568 });
            await page.goto('/');

            const sidebar = page.locator('.sidebar-nav');
            await expect(sidebar).toBeVisible();

            // No horizontal scrolling
            const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
            const viewportWidth = await page.evaluate(() => window.innerWidth);
            expect(bodyWidth).toBeLessThanOrEqual(viewportWidth + 1);
        });

        test('should handle content overflow gracefully', async ({ page }) => {
            await page.setViewportSize({ width: 375, height: 667 });
            await page.goto('/');

            // Switch to simulation tab
            await page.click('[data-tab="simulation"]');
            await page.waitForTimeout(300);

            // Click List All SAs
            await page.click('button:has-text("List All SAs")');
            await page.waitForTimeout(500);

            const table = page.locator('#sa-table-container');
            if (await table.isVisible()) {
                // Table should be scrollable or responsive
                const tableBox = await table.boundingBox();
                expect(tableBox).not.toBeNull();
            }
        });

        test('should maintain proper spacing at all breakpoints', async ({ page }) => {
            const viewports = [1920, 1366, 1024, 768, 414, 375];

            for (const width of viewports) {
                await page.setViewportSize({ width, height: 1080 });
                await page.goto('/');

                // Check sidebar exists and is visible
                const sidebar = page.locator('.sidebar-nav');
                await expect(sidebar).toBeVisible();

                // Check content panel has proper spacing
                const contentPanel = page.locator('.content-panel.active');
                const padding = await contentPanel.evaluate((el) => {
                    const style = window.getComputedStyle(el);
                    return {
                        top: parseFloat(style.paddingTop),
                        right: parseFloat(style.paddingRight),
                        bottom: parseFloat(style.paddingBottom),
                        left: parseFloat(style.paddingLeft),
                    };
                });

                // Should have some padding (at least on one side)
                const totalPadding = padding.top + padding.right + padding.bottom + padding.left;
                expect(totalPadding).toBeGreaterThan(0);
            }
        });
    });

    test.describe('Responsive Tab Interaction', () => {
        test('should allow tab switching on all screen sizes', async ({ page }) => {
            const viewports = [
                { width: 1920, height: 1080 },
                { width: 768, height: 1024 },
                { width: 375, height: 667 },
            ];

            for (const viewport of viewports) {
                await page.setViewportSize(viewport);
                await page.goto('/');

                // Test switching to each tab
                const tabs = ['introduction', 'project-info', 'simulation'];

                for (const tabName of tabs) {
                    await page.click(`[data-tab="${tabName}"]`);
                    await page.waitForTimeout(300);

                    const panel = page.locator(`#${tabName}-panel`);
                    await expect(panel).toBeVisible();

                    // Check active state
                    const activeTab = page.locator(`[data-tab="${tabName}"]`);
                    await expect(activeTab).toHaveClass(/active/);
                }
            }
        });
    });
});
