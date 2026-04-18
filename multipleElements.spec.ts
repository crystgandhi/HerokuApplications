import {test,expect} from '@playwright/test';

test('muliple Elements Examples', async({page})=>{
  await page.goto('https://testautomationpractice.blogspot.com/');
  await page.setViewportSize({ width: 1080, height: 1920 });
  const allButtons= page.locator('button');
  await allButtons.first().click();
  await allButtons.filter({ hasText: 'Point Me' }).click();
  await allButtons.nth(7).click();
  await allButtons.last().click();


  await page.evaluate(()=>{
    window.scrollBy(0, 600);
  })
  await page.pause();
  
  

});