import { test, expect } from '@playwright/test';

test('Add to cart',async ({ page })=>{
await page.goto('https://www.saucedemo.com');

await page.locator('//input[@id="user-name"]').fill('standard_user');     // Username
await page.locator('//input[@id="password"]').fill('secret_sauce');       // Password

await page.locator('//input[@id="login-button"]').click(); 
await page.locator('//button[@id="add-to-cart-sauce-labs-backpack"]').click();


await page.locator('//a[@class="shopping_cart_link"]').click();


 let value = await page.locator('//div[@class="inventory_item_name"]').textContent();
await expect(await value).toBe('Sauce Labs Backpack')
console.log(await value);
process.env.MONGODB_URL
});
