import { test, expect } from '@playwright/test';

test('Login to Rahul Shetty Academy', async ({ page }) => {
  // Navigate to the login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  
  // Fill in the username and password
  await page.locator('#username').fill('rahulshettyacademy');
  await page.locator('#password').fill('learning');
  
  // Click on the sign in button
  await page.locator('#signInBtn').click();
  
  // Wait for navigation and verify we're logged in
  await page.waitForURL('**/angularpractice/shop');
  
  // Verify we're on the products page
  const heading = page.locator('h1');
  await expect(heading).toContainText('Shop');
});
