import {test, expect} from "@playwright/test";
test ('demo login', async ({page}) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.pause();
  await page.locator('[name="username"]').click();
    await page.locator('[name="username"]').fill('Admin');
    await page.locator('[name="password"]').click();
    await page.locator('[name="password"]').fill('admin123');
    await page.locator('button[type="submit"]').click();
    await expect(page).toHaveURL(/dashboard/);

});
