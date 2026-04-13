import {test, expect} from '@playwright/test'

test('HerokuApplications', async ({ page }) => {

  await page.goto('https://the-internet.herokuapp.com/');
  await page.getByRole('link', {name:'Multiple Windows'}).click();
  console.log(await page.getByRole('heading', {name:'Opening a new window'}).textContent());
  
  await page.getByRole('link', {name:'Click Here'}).click();
   console.log(await page.getByRole('heading', {name:'New Window'}).textContent());
  await page.pause();
  //https://www.youtube.com/shorts/ukwswV1ZHWg
});