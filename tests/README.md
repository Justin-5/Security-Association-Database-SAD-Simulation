# Tab Navigation Tests

This directory contains automated end-to-end tests for the sidebar navigation functionality of the SAD Simulation application.

## Test Framework

The tests use [Playwright](https://playwright.dev/), a modern end-to-end testing framework that provides:

- Cross-browser testing support
- Fast and reliable test execution
- Built-in waiting and retry mechanisms
- Screenshot and video capture on failures
- Detailed HTML reports

## Prerequisites

Before running the tests, ensure you have:

1. Node.js installed (v14 or higher)
2. All project dependencies installed: `npm install`
3. Playwright browsers installed: `npx playwright install chromium`

## Running Tests

### Run All Tests

```bash
npm test
```

### Run Tests in UI Mode (Interactive)

```bash
npm run test:ui
```

### Run Tests in Headed Mode (See Browser)

```bash
npm run test:headed
```

### Run Specific Test File

```bash
npx playwright test tab-navigation.spec.ts
```

### Run Tests with Specific Browser

```bash
npx playwright test --project=chromium
```

## Test Structure

### tab-navigation.spec.ts

Contains 10 comprehensive test cases covering:

- Default tab display on page load
- Tab switching functionality
- Active tab styling updates
- Content panel visibility management
- State maintenance when clicking active tabs
- Smooth transitions between tabs
- Multiple rapid tab switches
- Content display validation
- Icon rendering verification

## Test Reports

After running tests, you can view detailed reports:

### HTML Report

```bash
npx playwright show-report
```

The HTML report includes:

- Test execution timeline
- Screenshots of failures
- Detailed error messages
- Performance metrics

### Test Results Document

See `TEST_RESULTS.md` for a comprehensive summary of test coverage and results.

## Configuration

Test configuration is defined in `playwright.config.ts` at the project root:

- Base URL: http://localhost:3000
- Test directory: ./tests
- Browser: Chromium (Desktop Chrome)
- Automatic server startup before tests
- Screenshot capture on failures
- Trace recording on first retry

## Writing New Tests

When adding new tests:

1. Create a new `.spec.ts` file in the `tests` directory
2. Import Playwright test utilities:
   ```typescript
   import { test, expect } from "@playwright/test";
   ```
3. Use descriptive test names that explain what is being tested
4. Follow the Arrange-Act-Assert pattern
5. Add appropriate waits for animations and transitions
6. Verify both visual state and functionality

### Example Test Structure

```typescript
test("should do something specific", async ({ page }) => {
  // Arrange: Set up initial state
  await page.goto("/");

  // Act: Perform action
  await page.click(".some-button");

  // Assert: Verify expected outcome
  await expect(page.locator(".result")).toBeVisible();
});
```

## Debugging Tests

### Debug Mode

Run tests in debug mode to step through execution:

```bash
npx playwright test --debug
```

### Headed Mode

See the browser while tests run:

```bash
npm run test:headed
```

### Slow Motion

Run tests in slow motion to observe interactions:

```bash
npx playwright test --slow-mo=1000
```

### Console Logs

View console output from the browser:

```typescript
page.on("console", (msg) => console.log(msg.text()));
```

## Continuous Integration

These tests are designed to run in CI/CD pipelines:

- Tests automatically start the web server
- Retries are configured for flaky tests
- Screenshots and traces are captured on failures
- HTML reports can be uploaded as artifacts

## Troubleshooting

### Server Not Starting

If the web server fails to start:

1. Check if port 3000 is already in use
2. Verify `npm run start:web` works manually
3. Check server logs for errors

### Tests Timing Out

If tests timeout:

1. Increase timeout in `playwright.config.ts`
2. Check network connectivity
3. Verify server is responding

### Flaky Tests

If tests fail intermittently:

1. Add appropriate waits for animations
2. Use `waitForLoadState('networkidle')`
3. Increase retry count in config

## Resources

- [Playwright Documentation](https://playwright.dev/)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)

## Support

For issues or questions about the tests:

1. Check the test output and HTML report
2. Review the TEST_RESULTS.md document
3. Consult the Playwright documentation
4. Contact the development team
