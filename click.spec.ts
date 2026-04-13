import {test,expect} from '@playwright/test';

test ('Click Examples', async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.getByRole('button', {name:'Copy Text'}).dblclick();
})