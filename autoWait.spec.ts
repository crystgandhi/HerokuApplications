import{test,expect} from '@playwright/test';

test('AutowaitExample', async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html');
const formTitle = await page.locator('div[id="HTML6"] h2[class="title"]').textContent();
console.log(formTitle);
await page.locator('#input1').fill('Tester');
await page.locator('//button[@id="btn1"]').click();


});