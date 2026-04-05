# Session - 6 - Running the code in python language  

import { test, expect, devices } from '@playwright/test';

test.use({
  ...devices['iPad Pro 11'],
});

test('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
});