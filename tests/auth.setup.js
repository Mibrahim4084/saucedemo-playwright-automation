import {test as setup, expect} from '@playwright/test';
const authFile="playwright/auth/auth.json"
setup('Authenticate',async({page})=>{
    await page.goto(process.env.BASEURL);
    await page.locator('#user-name').fill(process.env.SD_USERNAME);
    await page.locator('#password').fill(process.env.SD_PASSWORD);
    await page.locator('#login-button').click();
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

    await page.context().storageState({path:authFile});
});