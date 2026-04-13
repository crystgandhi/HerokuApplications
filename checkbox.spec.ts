import {test, expect} from '@playwright/test'

test('HerokuApplications', async ({ page }) => {

  await page.goto('https://the-internet.herokuapp.com/');

  // Verify page loaded
  await expect(page).toHaveURL('https://the-internet.herokuapp.com/');
  await expect(page).toHaveTitle('The Internet');

  await page.getByRole('link' ,{name:'Checkboxes'}).click();
   await page.locator('#checkboxes input[type="checkbox"]').first().click();
const isChecked = await page.locator('#checkboxes input[type="checkbox"]').first().isChecked();
  console.log('Checkbox 1 checked?', isChecked);

  expect(isChecked).toBe(true);
    await page.pause();
});
