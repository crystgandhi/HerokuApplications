import {test, expect} from '@playwright/test'

test('StatusCodes200_HerokuApplications', async ({ page }) => {

  await page.goto('https://the-internet.herokuapp.com/');
  await page.getByRole('link', {name:'Status Codes'}).click();
  await page.getByRole('link',{name:'200'}).click();
  const statusText=await page.locator('div[class="example"] p').textContent();
  //const statusText = page.getByText('This page returned a 200 status code.');
  console.log(statusText);
  const hereLink = page.getByRole('link', { name: 'here' });
  hereLink.click();
  await page.getByRole('link',{name:'301'}).click();
const redirectionMsg=await page.locator('div[class="example"] p').textContent();
console.log(redirectionMsg); 
const hereLink2 = page.getByRole('link', { name: 'here' });
  hereLink2.click();
  await page.getByRole('link',{name:'404'}).click();
  await page.locator('//p[contains(text(), "This page returned a 404 status code.")]');
  const hereLink3 = page.getByRole('link', { name: 'here' });
  hereLink3.click();
  await page.getByRole('link',{name:'500'}).click();
  await page.locator('//p[contains(text(),"This page returned a 500 status code.")]')
  const hereLink4 = page.getByRole('link', { name: 'here' });
  hereLink4.click();
  await page.pause();
});