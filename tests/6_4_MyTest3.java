//Session - 6 - Running the code in java language

import { test, expect } from '@playwright/test';

test.use({
  locale: 'java'
});

test('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
});