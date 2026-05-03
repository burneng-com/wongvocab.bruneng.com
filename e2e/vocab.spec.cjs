const { test, expect } = require('@playwright/test');

const BASE = 'https://fe09b95d.wongvocab.pages.dev';

test.describe('Buzz Vocab', () => {
  test('homepage loads without errors', async ({ page }) => {
    const errors = [];
    page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
    page.on('pageerror', err => errors.push(err.message));

    await page.goto(BASE);
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveTitle(/Buzz Vocab/);

    // Wait for JS to render content
    await page.waitForTimeout(1000);

    // Check main nav buttons exist (they contain Home, Cards, Quiz, etc.)
    const navButtons = page.locator('.nav-btn');
    await expect(navButtons).toHaveCount(7);

    expect(errors).toHaveLength(0);
  });

  test('no console errors on load', async ({ page }) => {
    const errors = [];
    page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
    page.on('pageerror', err => errors.push(err.message));

    await page.goto(BASE);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);

    expect(errors).toHaveLength(0);
  });
});