import { test, expect } from '@playwright/test';

test.describe('AutomationExercise Network Interception', () => {
  test('Block product images and verify page still loads fast', async ({ page }) => {
    // 1. Register page.route() BEFORE page.goto()
    await page.route('**/*.{png,jpg,jpeg,webp}', (route) => route.abort());

    // 2. Load the products page
    await page.goto('https://automationexercise.com/products');

    // 3. Verify the page header and product list still render cleanly
    await expect(page.getByRole('heading', { name: 'All Products' })).toBeVisible();
  });

  test('Mock a 500 Server Error on /api/productsList with route.fulfill()', async ({ page }) => {
    await page.route('**/api/productsList', async (route) => {
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ responseCode: 500, message: 'Mocked Internal Server Error' }),
      });
    });

    await page.goto('https://automationexercise.com/');

    // Trigger the intercepted API call inside the browser context
    const apiResult = await page.evaluate(async () => {
      const res = await fetch('https://automationexercise.com/api/productsList');
      return { status: res.status, body: await res.json() };
    });

    expect(apiResult.status).toBe(500);
    expect(apiResult.body.message).toBe('Mocked Internal Server Error');
  });
});