import { test, expect, request } from '@playwright/test';

test('API + UI combo: validate API and check UI form', async ({ page }) => {
  // API Call
  const apiContext = await request.newContext();
  const response = await apiContext.get('https://reqres.in/api/users/2');
  expect(response.status()).toBe(200);

  const responseBody = await response.json();
  const firstName = responseBody.data.first_name;
  const lastName = responseBody.data.last_name;
  console.log(`API Response: ${firstName} ${lastName}`);

  // UI Navigation with increased timeout
  await page.goto('https://www.w3schools.com/html/html_forms.asp', {
    timeout: 60000,
    waitUntil: 'domcontentloaded'
  });

  // Use more specific form or first one
  await expect(page.locator('form[action="/action_page.php"]').first()).toBeVisible();

  console.log('Form is visible');
});

