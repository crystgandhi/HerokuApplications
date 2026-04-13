import {test, expect} from '@playwright/test'

test('StatusCodes200_HerokuApplications', async ({ page }) => {

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  const logo=await page.getByAltText('company-branding');
  await expect(logo).toBeVisible();
  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').fill('admin123');
  await page.getByRole('button', {name:'Login'}).click();
  
  const userName = page.getByText('manda user', { exact: true });
  console.log(userName);
  await page.locator('#app > div.oxd-layout.orangehrm-upgrade-layout > div.oxd-layout-navigation > header > div.oxd-topbar-header > div.oxd-topbar-header-userarea > ul > li > ul').click();
  await page.getByRole('link', {name:'Logout'}).click();
  await page.pause();

});
