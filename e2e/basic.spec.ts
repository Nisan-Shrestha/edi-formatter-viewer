import { test, expect } from '@playwright/test';

test.describe('EDI Formatter UI', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the app
    await page.goto('/');
    // Wait for app to be fully loaded
    await page.waitForTimeout(500);
  });

  test('page loads and sample 835 is pre-populated', async ({ page }) => {
    // Check that input has content (sample 835)
    const inputText = await page.locator('#inputText').inputValue();
    expect(inputText).toContain('ISA');
    expect(inputText).toContain('ST*835');

    // Check that output JSON is populated
    const outputText = page.locator('#outputText');
    const content = await outputText.textContent();
    expect(content).toBeTruthy();
    expect(content).toContain('"ISA');
  });

  test('format button reformats input', async ({ page }) => {
    // Get original input
    const inputBefore = await page.locator('#inputText').inputValue();

    // Count lines before format
    const linesBefore = inputBefore.split('\n').length;

    // Click format button
    await page.locator('#formatBtn').click();

    // Wait for debounce and re-render
    await page.waitForTimeout(300);

    // Get formatted input
    const inputAfter = await page.locator('#inputText').inputValue();
    const linesAfter = inputAfter.split('\n').length;

    // Formatted output should have more lines (one segment per line)
    expect(linesAfter).toBeGreaterThan(linesBefore);

    // Both should contain ISA to verify it's still valid EDI
    expect(inputAfter).toContain('ISA');
  });

  test('view toggle tabs work without errors - JSON', async ({ page }) => {
    let pageError: Error | null = null;
    page.on('pageerror', (error) => {
      pageError = error;
    });

    // JSON tab should be active by default
    const jsonTab = page.locator('[data-view="json"]');
    await expect(jsonTab).toHaveClass(/active/);

    const outputText = page.locator('#outputText');
    const content = await outputText.textContent();
    expect(content).toBeTruthy();

    expect(pageError).toBeNull();
  });

  test('view toggle tabs work without errors - Tree', async ({ page }) => {
    let pageError: Error | null = null;
    page.on('pageerror', (error) => {
      pageError = error;
    });

    // Click Tree tab
    await page.locator('[data-view="tree"]').click();
    await page.waitForTimeout(100);

    // Tree tab should be active
    const treeTab = page.locator('[data-view="tree"]');
    await expect(treeTab).toHaveClass(/active/);

    const outputText = page.locator('#outputText');
    const content = await outputText.textContent();
    expect(content).toBeTruthy();

    expect(pageError).toBeNull();
  });

  test('view toggle tabs work without errors - Validate', async ({ page }) => {
    let pageError: Error | null = null;
    page.on('pageerror', (error) => {
      pageError = error;
    });

    // Click Validate tab
    await page.locator('[data-view="validate"]').click();
    await page.waitForTimeout(100);

    // Validate tab should be active
    const validateTab = page.locator('[data-view="validate"]');
    await expect(validateTab).toHaveClass(/active/);

    const outputText = page.locator('#outputText');
    const content = await outputText.textContent();
    expect(content).toBeTruthy();

    expect(pageError).toBeNull();
  });

  test('view toggle tabs work without errors - Claims', async ({ page }) => {
    let pageError: Error | null = null;
    page.on('pageerror', (error) => {
      pageError = error;
    });

    // Click Claims tab
    await page.locator('[data-view="claims"]').click();
    await page.waitForTimeout(100);

    // Claims tab should be active
    const claimsTab = page.locator('[data-view="claims"]');
    await expect(claimsTab).toHaveClass(/active/);

    const outputText = page.locator('#outputText');
    const content = await outputText.textContent();
    expect(content).toBeTruthy();

    expect(pageError).toBeNull();
  });

  test('copy button works without throwing', async ({ page }) => {
    let pageError: Error | null = null;
    page.on('pageerror', (error) => {
      pageError = error;
    });

    // Grant clipboard permission
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);

    // Click copy button - may fail on clipboard but should not throw
    await page.locator('#copyBtn').click();
    await page.waitForTimeout(100);

    expect(pageError).toBeNull();
  });

  test('download button triggers download', async ({ page }) => {
    let pageError: Error | null = null;
    page.on('pageerror', (error) => {
      pageError = error;
    });

    // Listen for download event
    const downloadPromise = page.waitForEvent('download');

    // Click download button
    await page.locator('#downloadBtn').click();

    // Wait for download to start
    const download = await downloadPromise;

    // Check that we got a download with a reasonable filename
    const filename = download.suggestedFilename();
    expect(filename).toBeTruthy();
    expect(filename).toMatch(/edi-.*\.json/);

    expect(pageError).toBeNull();
  });

  test('localStorage persists seek and wrap preferences', async ({ page }) => {
    // Get initial state
    const seekCheckbox = page.locator('#seekCheckbox');
    const wrapCheckbox = page.locator('#wrapCheckbox');

    const seekCheckedBefore = await seekCheckbox.isChecked();
    const wrapCheckedBefore = await wrapCheckbox.isChecked();

    // Toggle both
    await seekCheckbox.click();
    await wrapCheckbox.click();

    // Verify they're toggled
    const seekCheckedAfter = await seekCheckbox.isChecked();
    const wrapCheckedAfter = await wrapCheckbox.isChecked();
    expect(seekCheckedAfter).toBe(!seekCheckedBefore);
    expect(wrapCheckedAfter).toBe(!wrapCheckedBefore);

    // Reload page
    await page.reload();
    await page.waitForTimeout(500);

    // Verify localStorage persisted the values
    const seekCheckedReload = await seekCheckbox.isChecked();
    const wrapCheckedReload = await wrapCheckbox.isChecked();
    expect(seekCheckedReload).toBe(seekCheckedAfter);
    expect(wrapCheckedReload).toBe(wrapCheckedAfter);
  });
});
