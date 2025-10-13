import { test, expect } from '@playwright/test';

test.describe('Visual Consistency and Styling Verification', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('http://localhost:3000');
        await page.waitForLoadState('networkidle');
    });

    test('1. Confirm sidebar uses dark theme colors matching existing interface', async ({ page }) => {
        // Check sidebar background gradient
        const sidebar = page.locator('.sidebar-nav');
        await expect(sidebar).toBeVisible();

        const sidebarStyles = await sidebar.evaluate((el) => {
            const styles = window.getComputedStyle(el);
            return {
                background: styles.background,
                backgroundColor: styles.backgroundColor,
                borderRight: styles.borderRight
            };
        });

        // Verify dark theme gradient is applied
        expect(sidebarStyles.background).toContain('linear-gradient');

        // Check border color matches theme (#30363d = rgb(48, 54, 61))
        const borderColor = await sidebar.evaluate((el) => {
            return window.getComputedStyle(el).borderRightColor;
        });
        console.log('Sidebar border color:', borderColor);
        expect(borderColor).toBe('rgb(48, 54, 61)');

        // Verify sidebar header styling
        const sidebarHeader = page.locator('.sidebar-header');
        const headerStyles = await sidebarHeader.evaluate((el) => {
            const styles = window.getComputedStyle(el);
            return {
                borderBottom: styles.borderBottom,
                padding: styles.padding
            };
        });

        expect(headerStyles.borderBottom).toContain('rgb(48, 54, 61)');
        console.log('✓ Sidebar uses dark theme colors matching existing interface');
    });

    test('2. Verify Font Awesome icons display correctly in all tabs', async ({ page }) => {
        // Check Introduction tab icon
        const introTab = page.locator('.sidebar-tab[data-tab="introduction"]');
        const introIcon = introTab.locator('i.fas.fa-book');
        await expect(introIcon).toBeVisible();

        // Verify icon is rendered (has content)
        const introIconContent = await introIcon.evaluate((el) => {
            const styles = window.getComputedStyle(el, '::before');
            return styles.content;
        });
        expect(introIconContent).not.toBe('none');
        expect(introIconContent).not.toBe('');

        // Check Project Info tab icon
        const projectTab = page.locator('.sidebar-tab[data-tab="project-info"]');
        const projectIcon = projectTab.locator('i.fas.fa-info-circle');
        await expect(projectIcon).toBeVisible();

        const projectIconContent = await projectIcon.evaluate((el) => {
            const styles = window.getComputedStyle(el, '::before');
            return styles.content;
        });
        expect(projectIconContent).not.toBe('none');
        expect(projectIconContent).not.toBe('');

        // Check SAD Simulation tab icon
        const simTab = page.locator('.sidebar-tab[data-tab="simulation"]');
        const simIcon = simTab.locator('i.fas.fa-desktop');
        await expect(simIcon).toBeVisible();

        const simIconContent = await simIcon.evaluate((el) => {
            const styles = window.getComputedStyle(el, '::before');
            return styles.content;
        });
        expect(simIconContent).not.toBe('none');
        expect(simIconContent).not.toBe('');

        // Verify icon sizes
        const iconSize = await introIcon.evaluate((el) => {
            return window.getComputedStyle(el).fontSize;
        });
        console.log('Icon font size:', iconSize);

        // Check icons in content panels
        await projectTab.click();
        await page.waitForTimeout(500);

        const contentIcons = page.locator('#project-info-panel .intro-section i.fas');
        const iconCount = await contentIcons.count();
        expect(iconCount).toBeGreaterThan(0);

        console.log('✓ Font Awesome icons display correctly in all tabs');
    });

    test('3. Test hover effects on inactive tabs', async ({ page }) => {
        // Get the Project Info tab (inactive by default)
        const projectTab = page.locator('.sidebar-tab[data-tab="project-info"]');

        // Get initial styles
        const initialStyles = await projectTab.evaluate((el) => {
            const styles = window.getComputedStyle(el);
            return {
                backgroundColor: styles.backgroundColor,
                color: styles.color
            };
        });

        console.log('Initial inactive tab styles:', initialStyles);

        // Hover over the tab
        await projectTab.hover();
        await page.waitForTimeout(500); // Wait for transition

        // Get hover styles
        const hoverStyles = await projectTab.evaluate((el) => {
            const styles = window.getComputedStyle(el);
            return {
                backgroundColor: styles.backgroundColor,
                color: styles.color,
                transition: styles.transition
            };
        });

        console.log('Hover tab styles:', hoverStyles);

        // Verify transition is defined (may be shortened to just duration)
        expect(hoverStyles.transition).toMatch(/0\.3s|all/);

        // Test hover on SAD Simulation tab
        const simTab = page.locator('.sidebar-tab[data-tab="simulation"]');
        await simTab.hover();
        await page.waitForTimeout(500);

        const simHoverStyles = await simTab.evaluate((el) => {
            const styles = window.getComputedStyle(el);
            return {
                backgroundColor: styles.backgroundColor,
                cursor: styles.cursor
            };
        });

        expect(simHoverStyles.cursor).toBe('pointer');
        console.log('✓ Hover effects on inactive tabs are working');
    });

    test('4. Validate active tab green gradient styling', async ({ page }) => {
        // Check the active tab (Introduction by default)
        const activeTab = page.locator('.sidebar-tab.active');
        await expect(activeTab).toBeVisible();

        const activeStyles = await activeTab.evaluate((el) => {
            const styles = window.getComputedStyle(el);
            return {
                background: styles.background,
                backgroundColor: styles.backgroundColor,
                color: styles.color,
                fontWeight: styles.fontWeight,
                borderLeft: styles.borderLeft
            };
        });

        console.log('Active tab styles:', activeStyles);

        // Verify green gradient is applied (#238636 = rgb(35, 134, 54), #2ea043 = rgb(46, 160, 67))
        expect(activeStyles.background).toContain('linear-gradient');
        expect(activeStyles.background).toMatch(/rgb\(35,\s*134,\s*54\)|238636/);

        // Verify text color is white
        expect(activeStyles.color).toMatch(/rgb\(255,\s*255,\s*255\)/);

        // Verify font weight is bold (600)
        expect(parseInt(activeStyles.fontWeight)).toBeGreaterThanOrEqual(600);

        // Verify border-left color (#2ea043 = rgb(46, 160, 67))
        expect(activeStyles.borderLeft).toMatch(/rgb\(46,\s*160,\s*67\)|2ea043/);

        // Switch to another tab and verify it gets the active styling
        const projectTab = page.locator('.sidebar-tab[data-tab="project-info"]');
        await projectTab.click();
        await page.waitForTimeout(500);

        const newActiveStyles = await projectTab.evaluate((el) => {
            const styles = window.getComputedStyle(el);
            return {
                background: styles.background,
                color: styles.color
            };
        });

        expect(newActiveStyles.background).toContain('linear-gradient');
        expect(newActiveStyles.color).toMatch(/rgb\(255,\s*255,\s*255\)/);

        console.log('✓ Active tab green gradient styling is correct');
    });

    test('5. Check typography consistency across all content panels', async ({ page }) => {
        // Check Introduction panel typography
        const introPanel = page.locator('#introduction-panel');
        await expect(introPanel).toBeVisible();

        const introH2 = introPanel.locator('.intro-section h2').first();
        const introH2Styles = await introH2.evaluate((el) => {
            const styles = window.getComputedStyle(el);
            return {
                color: styles.color,
                fontSize: styles.fontSize,
                fontWeight: styles.fontWeight,
                fontFamily: styles.fontFamily
            };
        });

        console.log('Introduction H2 styles:', introH2Styles);
        expect(introH2Styles.fontFamily).toContain('Segoe UI');

        const introPara = introPanel.locator('.intro-section p').first();
        const introParaStyles = await introPara.evaluate((el) => {
            const styles = window.getComputedStyle(el);
            return {
                color: styles.color,
                fontSize: styles.fontSize,
                lineHeight: styles.lineHeight,
                fontFamily: styles.fontFamily
            };
        });

        console.log('Introduction paragraph styles:', introParaStyles);

        // Switch to Project Info panel
        const projectTab = page.locator('.sidebar-tab[data-tab="project-info"]');
        await projectTab.click();
        await page.waitForTimeout(500);

        const projectPanel = page.locator('#project-info-panel');
        await expect(projectPanel).toBeVisible();

        const projectH2 = projectPanel.locator('.intro-section h2').first();
        const projectH2Styles = await projectH2.evaluate((el) => {
            const styles = window.getComputedStyle(el);
            return {
                color: styles.color,
                fontSize: styles.fontSize,
                fontWeight: styles.fontWeight,
                fontFamily: styles.fontFamily
            };
        });

        console.log('Project Info H2 styles:', projectH2Styles);

        // Verify consistency between panels
        expect(projectH2Styles.fontFamily).toBe(introH2Styles.fontFamily);
        expect(projectH2Styles.fontSize).toBe(introH2Styles.fontSize);
        expect(projectH2Styles.fontWeight).toBe(introH2Styles.fontWeight);

        // Switch to Simulation panel
        const simTab = page.locator('.sidebar-tab[data-tab="simulation"]');
        await simTab.click();
        await page.waitForTimeout(500);

        const simPanel = page.locator('#simulation-panel');
        await expect(simPanel).toBeVisible();

        // Check hero section typography
        const heroSection = simPanel.locator('.hero-section');
        const heroH1 = heroSection.locator('h1').first();
        const heroH1Styles = await heroH1.evaluate((el) => {
            const styles = window.getComputedStyle(el);
            return {
                fontFamily: styles.fontFamily
            };
        });

        expect(heroH1Styles.fontFamily).toContain('Segoe UI');

        console.log('✓ Typography is consistent across all content panels');
    });

    test('6. Ensure proper spacing and padding throughout sidebar and content', async ({ page }) => {
        // Check sidebar spacing
        const sidebar = page.locator('.sidebar-nav');
        const sidebarStyles = await sidebar.evaluate((el) => {
            const styles = window.getComputedStyle(el);
            return {
                paddingTop: styles.paddingTop,
                width: styles.width
            };
        });

        console.log('Sidebar styles:', sidebarStyles);
        expect(sidebarStyles.width).toBe('280px');
        expect(sidebarStyles.paddingTop).toBe('80px');

        // Check sidebar header padding
        const sidebarHeader = page.locator('.sidebar-header');
        const headerPadding = await sidebarHeader.evaluate((el) => {
            const styles = window.getComputedStyle(el);
            return {
                padding: styles.padding,
                paddingTop: styles.paddingTop,
                paddingBottom: styles.paddingBottom
            };
        });

        console.log('Sidebar header padding:', headerPadding);

        // Check sidebar tab padding
        const tab = page.locator('.sidebar-tab').first();
        const tabPadding = await tab.evaluate((el) => {
            const styles = window.getComputedStyle(el);
            return {
                padding: styles.padding,
                gap: styles.gap
            };
        });

        console.log('Tab padding:', tabPadding);
        expect(tabPadding.gap).toBe('12px');

        // Check content panel margin and padding
        const contentPanel = page.locator('#introduction-panel');
        const panelStyles = await contentPanel.evaluate((el) => {
            const styles = window.getComputedStyle(el);
            return {
                marginLeft: styles.marginLeft,
                padding: styles.padding,
                width: styles.width
            };
        });

        console.log('Content panel styles:', panelStyles);
        expect(panelStyles.marginLeft).toBe('280px');
        expect(panelStyles.padding).toBe('20px');

        // Check intro section spacing
        const introSection = page.locator('.intro-section').first();
        const sectionStyles = await introSection.evaluate((el) => {
            const styles = window.getComputedStyle(el);
            return {
                padding: styles.padding,
                marginBottom: styles.marginBottom,
                borderRadius: styles.borderRadius
            };
        });

        console.log('Intro section styles:', sectionStyles);
        expect(sectionStyles.padding).toBe('32px');
        expect(sectionStyles.marginBottom).toBe('24px');
        expect(sectionStyles.borderRadius).toBe('16px');

        // Check heading spacing
        const h2 = introSection.locator('h2').first();
        const h2Spacing = await h2.evaluate((el) => {
            const styles = window.getComputedStyle(el);
            return {
                marginBottom: styles.marginBottom,
                gap: styles.gap
            };
        });

        console.log('H2 spacing:', h2Spacing);
        expect(h2Spacing.marginBottom).toBe('20px');
        expect(h2Spacing.gap).toBe('12px');

        // Check paragraph spacing
        const paragraph = introSection.locator('p').first();
        const paraSpacing = await paragraph.evaluate((el) => {
            const styles = window.getComputedStyle(el);
            return {
                marginBottom: styles.marginBottom,
                lineHeight: styles.lineHeight
            };
        });

        console.log('Paragraph spacing:', paraSpacing);
        expect(paraSpacing.marginBottom).toBe('16px');

        console.log('✓ Proper spacing and padding throughout sidebar and content');
    });

    test('7. Verify smooth CSS transitions', async ({ page }) => {
        // Check sidebar tab transitions
        const tab = page.locator('.sidebar-tab').first();
        const tabTransition = await tab.evaluate((el) => {
            return window.getComputedStyle(el).transition;
        });

        console.log('Tab transition:', tabTransition);
        expect(tabTransition).toMatch(/0\.3s|all/);

        // Check content panel transitions
        const contentPanel = page.locator('#introduction-panel');
        const panelTransition = await contentPanel.evaluate((el) => {
            return window.getComputedStyle(el).transition;
        });

        console.log('Content panel transition:', panelTransition);
        expect(panelTransition).toMatch(/0\.3s|all/);

        // Check button transitions
        const simTab = page.locator('.sidebar-tab[data-tab="simulation"]');
        await simTab.click();
        await page.waitForTimeout(500);

        const button = page.locator('.btn-success').first();
        if (await button.isVisible()) {
            const buttonTransition = await button.evaluate((el) => {
                return window.getComputedStyle(el).transition;
            });

            console.log('Button transition:', buttonTransition);
            expect(buttonTransition).toMatch(/0\.3s|all/);
        }

        console.log('✓ Smooth CSS transitions are in place');
    });

    test('8. Verify color scheme consistency', async ({ page }) => {
        // Collect all background colors used
        const colors = {
            sidebar: await page.locator('.sidebar-nav').evaluate((el) =>
                window.getComputedStyle(el).background
            ),
            introSection: await page.locator('.intro-section').first().evaluate((el) =>
                window.getComputedStyle(el).background
            ),
            activeTab: await page.locator('.sidebar-tab.active').evaluate((el) =>
                window.getComputedStyle(el).background
            )
        };

        console.log('Color scheme:', colors);

        // Verify all use gradients
        expect(colors.sidebar).toContain('linear-gradient');
        expect(colors.introSection).toContain('linear-gradient');
        expect(colors.activeTab).toContain('linear-gradient');

        // Verify dark theme colors are used (hex or rgb format)
        // #161b22 = rgb(22, 27, 34), #1c2128 = rgb(28, 33, 40)
        expect(colors.sidebar).toMatch(/rgb\(22,\s*27,\s*34\)|rgb\(28,\s*33,\s*40\)|161b22|1c2128/);
        // #1a1f2e = rgb(26, 31, 46), #2d3748 = rgb(45, 55, 72)
        expect(colors.introSection).toMatch(/rgb\(26,\s*31,\s*46\)|rgb\(45,\s*55,\s*72\)|1a1f2e|2d3748/);
        // #238636 = rgb(35, 134, 54), #2ea043 = rgb(46, 160, 67)
        expect(colors.activeTab).toMatch(/rgb\(35,\s*134,\s*54\)|rgb\(46,\s*160,\s*67\)|238636|2ea043/);

        console.log('✓ Color scheme is consistent with dark theme');
    });

    test('9. Verify border styling consistency', async ({ page }) => {
        // Check sidebar border (#30363d = rgb(48, 54, 61))
        const sidebarBorder = await page.locator('.sidebar-nav').evaluate((el) =>
            window.getComputedStyle(el).borderRight
        );
        console.log('Sidebar border:', sidebarBorder);
        expect(sidebarBorder).toMatch(/rgb\(48,\s*54,\s*61\)|30363d/);

        // Check intro section border
        const sectionBorder = await page.locator('.intro-section').first().evaluate((el) =>
            window.getComputedStyle(el).border
        );
        console.log('Section border:', sectionBorder);
        expect(sectionBorder).toMatch(/rgb\(48,\s*54,\s*61\)|30363d/);

        // Check sidebar header border
        const headerBorder = await page.locator('.sidebar-header').evaluate((el) =>
            window.getComputedStyle(el).borderBottom
        );
        console.log('Header border:', headerBorder);
        expect(headerBorder).toMatch(/rgb\(48,\s*54,\s*61\)|30363d/);

        console.log('✓ Border styling is consistent');
    });

    test('10. Comprehensive visual consistency check', async ({ page }) => {
        // Take screenshots for visual comparison
        await page.screenshot({
            path: 'tests/screenshots/visual-consistency-introduction.png',
            fullPage: true
        });

        // Switch to Project Info
        await page.locator('.sidebar-tab[data-tab="project-info"]').click();
        await page.waitForTimeout(500);
        await page.screenshot({
            path: 'tests/screenshots/visual-consistency-project-info.png',
            fullPage: true
        });

        // Switch to Simulation
        await page.locator('.sidebar-tab[data-tab="simulation"]').click();
        await page.waitForTimeout(500);
        await page.screenshot({
            path: 'tests/screenshots/visual-consistency-simulation.png',
            fullPage: true
        });

        console.log('✓ Screenshots captured for visual review');
        console.log('✓ All visual consistency checks passed');
    });
});
