import { test, expect } from '@playwright/test';

test('Add to cart',async ({ page })=>{
await page.goto('https://automationexercise.com');

await page.locator("//a[text()= ' Signup / Login']").click();

await page.locator('//input[@name="name"]').fill('shivam vats');

await page.locator('//input[@data-qa="signup-email"]').fill('shivamvats141@gmail.com');
await page.locator('(//button[@class="btn btn-default"])[2]').click();
await expect(page.locator('//b[text()="Enter Account Information"]')).toBeVisible();
});