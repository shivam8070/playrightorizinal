import { test, expect } from '@playwright/test';

test('Add to cart',async ({ page })=>{


    
   await page.goto('https://automationexercise.com');
    await page.waitForLoadState('domcontentloaded');

    await page.locator("//a[text()=' Products']").click();
    
    await page.locator("(//div[@class='single-products']/div[contains(@class, 'productinfo')]/a[@data-product-id=1])[1]").hover();

    await page.locator("//div[@class='product-overlay']/div[@class='overlay-content']/a[@data-product-id=1]").click();

    await page.locator("//button[text()='Continue Shooping']").click();
     await page.waitForTimeout(10000);


  
  })


